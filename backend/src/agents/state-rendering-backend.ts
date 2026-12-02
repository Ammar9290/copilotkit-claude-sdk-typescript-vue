/**
 * Backend half of Generative UI → State Rendering (`researcher` agent).
 *
 * The doc publishes `WRITE_DOCUMENT_TOOL_SCHEMA`, `partialJsonStringProperty`
 * and `emitStreamingDocumentState`, which read raw Anthropic stream events
 * (`content_block_start` / `input_json_delta`). In this repo the
 * `ClaudeAgentAdapter` owns that stream and re-emits it as AG-UI events, so
 * the same mapping runs one layer up, on `TOOL_CALL_START` / `TOOL_CALL_ARGS`:
 *
 *   - the schema and `partialJsonStringProperty` below are the doc's code;
 *   - `writeDocumentMcpServer` registers the tool through the repo's usual
 *     in-process MCP bridge (README §9), so it reaches the browser as
 *     `mcp__research__write_document` and is matched by suffix;
 *   - `createStateRenderingStream` is `emitStreamingDocumentState` rewritten
 *     against AG-UI events, plus the `status` / `completed` / `total` keys the
 *     doc's `ResearchProgress.vue` reads (the doc's backend only streams
 *     `document`; the frontend reads `draft`, so both are written).
 */

import { createSdkMcpServer, tool } from "@anthropic-ai/claude-agent-sdk";
import type Anthropic from "@anthropic-ai/sdk";
import {
  EventType,
  type BaseEvent,
  type ToolCallArgsEvent,
  type ToolCallEndEvent,
  type ToolCallStartEvent,
} from "@ag-ui/core";
import { z } from "zod";

// ── From the doc ────────────────────────────────────────────────────────────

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

export function partialJsonStringProperty(source: string, key: string): string | null {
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

// ── Repo bridge ─────────────────────────────────────────────────────────────

export const RESEARCH_MCP_SERVER_NAME = "research";

export const writeDocumentMcpServer = createSdkMcpServer({
  name: RESEARCH_MCP_SERVER_NAME,
  version: "1.0.0",
  tools: [
    tool(
      WRITE_DOCUMENT_TOOL_SCHEMA.name,
      WRITE_DOCUMENT_TOOL_SCHEMA.description ?? "",
      { document: z.string().describe("The full document text to render in shared state.") },
      async ({ document }) => ({
        content: [{ type: "text", text: JSON.stringify({ status: "ok", length: document.length }) }],
      }),
    ),
  ],
});

export const WRITE_DOCUMENT_ALLOWED_TOOLS = [
  `mcp__${RESEARCH_MCP_SERVER_NAME}__${WRITE_DOCUMENT_TOOL_SCHEMA.name}`,
];

/** The report is always three `## ` sections, so progress is countable. */
export const RESEARCH_SECTIONS = 3;

export const RESEARCHER_SYSTEM_PROMPT =
  "You are a research assistant for a Vue app. When the user asks for a report, " +
  `write it by calling the write_document tool exactly once. The document must have exactly ${RESEARCH_SECTIONS} ` +
  "sections, each starting with a markdown heading line that begins with '## ', and each section " +
  "two or three sentences long. Do not repeat the document in chat; after the tool returns, reply " +
  "with one short sentence.";

/** Shape the doc's `ResearchProgress.vue` reads, plus the backend's `document`. */
export type ResearchState = {
  status?: string;
  draft?: string;
  document?: string;
  completed?: number;
  total?: number;
};

/**
 * Per-request streaming-state mapper. Returns the next state to emit as a
 * `STATE_SNAPSHOT` for an event, or `null` to emit nothing.
 */
export function createStateRenderingStream() {
  const tracker = { toolCallId: null as string | null, argsJson: "", lastDocument: "" };
  // The adapter echoes the run's input state as a STATE_SNAPSHOT right after
  // RUN_STARTED, which would put the previous run's draft back on screen.
  // Until the first non-snapshot event, every snapshot is re-reset.
  let resetPending = false;
  const reset = (s: ResearchState): ResearchState => ({
    ...s,
    status: "Researching…",
    draft: "",
    document: "",
    completed: 0,
    total: RESEARCH_SECTIONS,
  });

  return (event: BaseEvent, state: Record<string, unknown>): Record<string, unknown> | null => {
    const s = state as ResearchState;

    if (event.type === EventType.RUN_STARTED) {
      resetPending = true;
      return reset(s);
    }
    if (event.type === EventType.STATE_SNAPSHOT) {
      return resetPending ? reset(s) : null;
    }
    resetPending = false;

    if (event.type === EventType.TOOL_CALL_START) {
      const e = event as ToolCallStartEvent;
      if (!e.toolCallName.endsWith(WRITE_DOCUMENT_TOOL_SCHEMA.name)) return null;
      tracker.toolCallId = e.toolCallId;
      tracker.argsJson = "";
      tracker.lastDocument = "";
      return { ...s, status: "Drafting…", completed: 0, total: RESEARCH_SECTIONS };
    }

    if (event.type === EventType.TOOL_CALL_ARGS) {
      const e = event as ToolCallArgsEvent;
      if (e.toolCallId !== tracker.toolCallId) return null;
      tracker.argsJson += e.delta;
      const streamed = partialJsonStringProperty(tracker.argsJson, "document");
      if (streamed === null || streamed === tracker.lastDocument) return null;
      tracker.lastDocument = streamed;
      const started = (streamed.match(/^## /gm) ?? []).length;
      // A section counts as complete once the next one has started.
      const completed = Math.max(0, Math.min(RESEARCH_SECTIONS, started - 1));
      return {
        ...s,
        status: `Drafting section ${Math.max(1, Math.min(started, RESEARCH_SECTIONS))} of ${RESEARCH_SECTIONS}…`,
        document: streamed,
        draft: streamed,
        completed,
        total: RESEARCH_SECTIONS,
      };
    }

    if (event.type === EventType.TOOL_CALL_END) {
      const e = event as ToolCallEndEvent;
      if (e.toolCallId !== tracker.toolCallId) return null;
      tracker.toolCallId = null;
      return { ...s, status: "Draft complete", completed: RESEARCH_SECTIONS, total: RESEARCH_SECTIONS };
    }

    return null;
  };
}
