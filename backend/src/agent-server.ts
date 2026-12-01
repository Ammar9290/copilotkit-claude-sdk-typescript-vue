/**
 * The Claude Agent SDK half of the backend: one ClaudeAgentAdapter per doc
 * route, each served over AG-UI at POST /<agent-id>.
 *
 * Process 1 of 2. The Vue Quickstart has the browser talk to a Copilot Runtime
 * (runtime-server.ts, port 8200); that runtime reaches these agents with an
 * HttpAgent each. The Vue Quickstart itself registers a BuiltInAgent, and its
 * callout says an existing agent should be wired through the framework's own
 * runtime path instead — this is that path for the Claude Agent SDK.
 *
 * The route body is the same AG-UI SSE bridge the claude-sdk-typescript
 * Quickstart publishes, widened from one adapter at "/" to a loop over the
 * registry. Backend tools go through repo-authored in-process MCP servers
 * (agents/*-mcp-server.ts) because the doc's buildBackendToolServer depends on
 * helpers no page defines (executeTool, zodShapeFromJsonSchema,
 * normalizeClaudeAgentSdkModel) — README §9.
 *
 * State write-back: ClaudeAgentAdapter only emits STATE_SNAPSHOT for its own
 * ag_ui_update_state tool, so an entry may supply stateFromToolResult. The
 * route tracks tool names per request and, when that hook returns a new state
 * for a TOOL_CALL_RESULT, emits it as a STATE_SNAPSHOT right after the result.
 *
 * tools: [] is not as limiting as it looks: the adapter reads input.tools and
 * builds its own in-process ag_ui MCP server from the frontend's tools, so
 * useFrontendTool, useHumanInTheLoop, useComponent and runtime-injected tools
 * all reach the model.
 */

// #region server
import { ClaudeAgentAdapter } from "@ag-ui/claude-agent-sdk";
import {
  EventType,
  type RunAgentInput,
  type StateSnapshotEvent,
  type ToolCallResultEvent,
  type ToolCallStartEvent,
} from "@ag-ui/core";
import { EventEncoder } from "@ag-ui/encoder";
import dotenv from "dotenv";
import express from "express";
import { randomUUID } from "node:crypto";

import { AGENT_IDS, REGISTRY } from "./agents/registry";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10mb" }));

const MODEL = process.env.CLAUDE_MODEL ?? "claude-sonnet-4-6";

for (const agentId of AGENT_IDS) {
  const agent = new ClaudeAgentAdapter({
    agentId,
    model: MODEL,
    systemPrompt: REGISTRY[agentId].systemPrompt,
    tools: [],
    permissionMode: "dontAsk",
    maxTurns: 10,
    // Harness isolation — not doc code. Without these the Agent SDK subprocess
    // inherits the developer's machine: every filesystem settings source
    // (including this repo's CLAUDE.md, injected into every demo prompt) and
    // the logged-in account's claude.ai MCP connectors (Gmail, Drive, Jira…).
    // A demo asked to "show my open tickets" was observed reaching for the
    // developer's real Jira. README §9 records this.
    settingSources: [],
    strictMcpConfig: true,
    mcpServers: REGISTRY[agentId].mcpServers,
    allowedTools: REGISTRY[agentId].allowedTools,
  });

  app.post(`/${agentId}`, (req, res) => {
    const input = req.body as RunAgentInput;
    const runId = input.runId ?? randomUUID();
    const threadId = input.threadId ?? randomUUID();
    const encoder = new EventEncoder();

    // Per-request state write-back (see header).
    const stateFromToolResult = REGISTRY[agentId].stateFromToolResult;
    const stateStream = REGISTRY[agentId].createStateStream?.();
    const toolNamesById = new Map<string, string>();
    let currentState: Record<string, unknown> =
      input.state && typeof input.state === "object" && !Array.isArray(input.state)
        ? { ...(input.state as Record<string, unknown>) }
        : {};

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    agent.run({ ...input, runId, threadId }).subscribe({
      next: (event) => {
        res.write(encoder.encodeSSE(event));
        if (!stateFromToolResult && !stateStream) return;
        if (event.type === EventType.STATE_SNAPSHOT) {
          const snap = (event as StateSnapshotEvent).snapshot as unknown;
          if (snap && typeof snap === "object" && !Array.isArray(snap)) {
            currentState = { ...(snap as Record<string, unknown>) };
          }
        }
        // Streaming state mapping (State Rendering): see agents/state-rendering-backend.ts.
        if (stateStream) {
          const next = stateStream(event, currentState);
          if (next) {
            currentState = next;
            res.write(encoder.encodeSSE({ type: EventType.STATE_SNAPSHOT, snapshot: currentState }));
          }
        }
        if (!stateFromToolResult) return;
        if (event.type === EventType.TOOL_CALL_START) {
          const e = event as ToolCallStartEvent;
          toolNamesById.set(e.toolCallId, e.toolCallName);
        } else if (event.type === EventType.TOOL_CALL_RESULT) {
          const e = event as ToolCallResultEvent;
          const toolName = toolNamesById.get(e.toolCallId);
          if (!toolName) return;
          // AG-UI 1.0 allows structured content parts; the bridges return text.
          const content = typeof e.content === "string" ? e.content : JSON.stringify(e.content);
          const next = stateFromToolResult(toolName, content, currentState);
          if (next) {
            currentState = next;
            res.write(
              encoder.encodeSSE({
                type: EventType.STATE_SNAPSHOT,
                snapshot: currentState,
              }),
            );
          }
        }
      },
      error: (error) => {
        const message = error instanceof Error ? error.message : String(error);
        res.write(
          encoder.encodeSSE({
            type: EventType.RUN_ERROR,
            runId,
            threadId,
            message,
          }),
        );
        res.end();
      },
      complete: () => res.end(),
    });
  });
}
// #endregion server

/** Lets the frontend's /backend/copilot-runtime route cross-check the roster. */
app.get("/agents", (_req, res) => {
  res.json({
    agents: AGENT_IDS,
    model: MODEL,
    notes: Object.fromEntries(AGENT_IDS.map((id) => [id, REGISTRY[id].note ?? null])),
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

const port = Number(process.env.AGENT_PORT ?? 8000);
app.listen(port, () => {
  console.log(`Claude Agent SDK listening on http://localhost:${port}`);
  console.log(`  model:  ${MODEL}`);
  console.log(`  agents: ${AGENT_IDS.length} mounted at /<agent-id>`);
});
