/**
 * Backend half of Shared State → State Streaming (`writer` agent).
 *
 * Lines from `import { EventType }` to the end of `emitStreamingDocumentState`
 * are the doc's `state-streaming-backend.ts`, verbatim. The doc's emitter reads
 * raw Anthropic stream events; here `ClaudeAgentAdapter` owns that stream and
 * re-emits it as AG-UI events, so the ADDED bridge at the bottom converts
 * TOOL_CALL_START / TOOL_CALL_ARGS back into the shapes the doc's function
 * reads (the same approach as state-rendering-backend.ts, README §9).
 */

import { EventType } from "@ag-ui/core";
import type Anthropic from "@anthropic-ai/sdk";

type StreamingState = {
  document?: string;
};

type ToolDeltaEvent = {
  type: string;
  content_block?: { type: string; name?: string };
  delta?: { type: string; partial_json?: string };
};

export const WRITE_DOCUMENT_TOOL_SCHEMA: Anthropic.Tool = {
  name: "write_document",
  description: "Write a document into shared agent state.",
  input_schema: {
    type: "object",
    properties: {
      document: {
        type: "string",
        description: "The full document text to render in shared state.",
      },
    },
    required: ["document"],
  },
};

function partialJsonStringProperty(source: string, key: string): string | null {
  // Hand-rolled partial-JSON string extraction with no external dependency
  // (mirrors the Python sibling snippet). Reads the current value of a string
  // property from a partial buffer, tolerating truncation mid-value.
  const marker = JSON.stringify(key);
  const keyPos = source.indexOf(marker);
  if (keyPos < 0) return null;
  const colonPos = source.indexOf(":", keyPos + marker.length);
  if (colonPos < 0) return null;
  const valueStart = source.indexOf('"', colonPos + 1);
  if (valueStart < 0) return null;

  const rawChars: string[] = [];
  let escaped = false;
  for (const char of source.slice(valueStart + 1)) {
    if (escaped) {
      rawChars.push("\\" + char);
      escaped = false;
    } else if (char === "\\") {
      escaped = true;
    } else if (char === '"') {
      break;
    } else {
      rawChars.push(char);
    }
  }
  // A buffer truncated mid-escape drops the dangling backslash (matching the
  // Python sibling) so the partial value still parses instead of forcing null.

  try {
    return JSON.parse(`"${rawChars.join("")}"`) as string;
  } catch {
    return null;
  }
}

export function emitStreamingDocumentState(
  event: ToolDeltaEvent,
  tracker: { toolName: string | null; argsJson: string; lastDocument: string },
  state: StreamingState,
  emit: (event: object) => void,
) {
  if (
    event.type === "content_block_start" &&
    event.content_block?.type === "tool_use"
  ) {
    tracker.toolName = event.content_block.name ?? null;
    tracker.argsJson = "";
    return;
  }

  if (
    event.type !== "content_block_delta" ||
    event.delta?.type !== "input_json_delta"
  ) {
    return;
  }

  tracker.argsJson += event.delta.partial_json ?? "";
  if (tracker.toolName !== "write_document") {
    return;
  }

  const streamedDocument = partialJsonStringProperty(
    tracker.argsJson,
    "document",
  );
  if (streamedDocument === null || streamedDocument === tracker.lastDocument) {
    return;
  }

  // Mutate `state` in place but emit a fresh copy each delta, so a consumer
  // that retains a snapshot doesn't see earlier snapshots mutate to the final
  // text as streaming continues. (Mirrors the Python sibling snippet.)
  const snapshot: StreamingState = { ...state, document: streamedDocument };
  state.document = streamedDocument;
  tracker.lastDocument = streamedDocument;
  emit({ type: EventType.STATE_SNAPSHOT, snapshot });
}

// ── ADDED: repo bridge (AG-UI events → the doc's ToolDeltaEvent) ─────────────

import type { BaseEvent, ToolCallArgsEvent, ToolCallStartEvent } from "@ag-ui/core";
import { RESEARCH_MCP_SERVER_NAME, WRITE_DOCUMENT_ALLOWED_TOOLS, writeDocumentMcpServer } from "./state-rendering-backend";

export const WRITER_MCP_SERVERS = { [RESEARCH_MCP_SERVER_NAME]: writeDocumentMcpServer };
export const WRITER_ALLOWED_TOOLS = WRITE_DOCUMENT_ALLOWED_TOOLS;

export const WRITER_SYSTEM_PROMPT =
  "You are a helpful assistant for a Vue app. When the user asks for a document, write it by " +
  "calling the write_document tool exactly once with the full text. Do not repeat the document " +
  "in chat; after the tool returns, reply with one short sentence.";

export function createStateStreamingStream() {
  const tracker = { toolName: null as string | null, argsJson: "", lastDocument: "" };
  let toolCallId: string | null = null;
  return (event: BaseEvent, state: Record<string, unknown>): Record<string, unknown> | null => {
    let delta: ToolDeltaEvent | null = null;
    if (event.type === EventType.TOOL_CALL_START) {
      const e = event as ToolCallStartEvent;
      toolCallId = e.toolCallId;
      // The MCP bridge names the tool mcp__research__write_document; strip the prefix.
      const name = e.toolCallName.replace(/^mcp__[^_]+__/, "");
      delta = { type: "content_block_start", content_block: { type: "tool_use", name } };
    } else if (event.type === EventType.TOOL_CALL_ARGS) {
      const e = event as ToolCallArgsEvent;
      if (e.toolCallId !== toolCallId) return null;
      delta = { type: "content_block_delta", delta: { type: "input_json_delta", partial_json: e.delta } };
    }
    if (!delta) return null;
    let next: Record<string, unknown> | null = null;
    emitStreamingDocumentState(delta, tracker, { ...(state as StreamingState) }, (out) => {
      next = (out as { snapshot: Record<string, unknown> }).snapshot;
    });
    return next;
  };
}
