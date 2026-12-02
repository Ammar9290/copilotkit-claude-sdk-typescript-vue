/**
 * Every agent the Claude Agent SDK server hosts, and the system prompt it runs on.
 *
 * One entry per doc route that needs its own conversation. The key is both the
 * `agent-id` the Vue page passes and the path the agent server mounts it at, so
 * `tool-rendering` is served at `http://localhost:8000/tool-rendering`.
 *
 * Prompts come from the Vue doc pages wherever a page publishes one. Where a
 * page publishes none, the Quickstart's default is used on purpose: a route
 * that tests a UI surface should not get a prompt that invents behaviour the
 * doc never described.
 *
 * The Model Router page is not here: its agent is a `BuiltInAgent` that runs
 * inside the Copilot Runtime process, not a Claude Agent SDK agent. See
 * `runtime-server.ts`.
 */

import type { McpServerConfig } from "@anthropic-ai/claude-agent-sdk";
import type { BaseEvent } from "@ag-ui/core";

import { A2UI_FIXED_SYSTEM_PROMPT } from "./a2ui-fixed-prompt";
import {
  DISPLAY_FLIGHT_ALLOWED_TOOLS,
  FLIGHTS_MCP_SERVER_NAME,
  displayFlightMcpServer,
} from "./display-flight-mcp-server";
import {
  NOTES_MCP_SERVER_NAME,
  SET_NOTES_ALLOWED_TOOLS,
  applySetNotesResult,
  setNotesMcpServer,
} from "./set-notes-mcp-server";
import { SHARED_STATE_READ_WRITE_BASE_SYSTEM } from "./shared-state-read-write-prompt";
import {
  RESEARCHER_SYSTEM_PROMPT,
  RESEARCH_MCP_SERVER_NAME,
  WRITE_DOCUMENT_ALLOWED_TOOLS,
  createStateRenderingStream,
  writeDocumentMcpServer,
} from "./state-rendering-backend";
import {
  WRITER_ALLOWED_TOOLS,
  WRITER_MCP_SERVERS,
  WRITER_SYSTEM_PROMPT,
  createStateStreamingStream,
} from "./state-streaming-backend";
import {
  SUBAGENTS_ALLOWED_TOOLS,
  SUBAGENTS_MCP_SERVER_NAME,
  applyDelegationResult,
  subagentsMcpServer,
} from "./subagents-mcp-server";
import { SUPERVISOR_SYSTEM_PROMPT } from "./subagents-prompts";
import {
  WEATHER_ALLOWED_TOOLS,
  WEATHER_MCP_SERVER_NAME,
  weatherMcpServer,
} from "./weather-mcp-server";

/** The Quickstart's default prompt for the Vue frontend, verbatim. */
export const DEFAULT_SYSTEM_PROMPT = "You are a helpful assistant for a Vue app.";

/**
 * The system prompt from the "Components and surfaces" page's `server.ts`
 * (Vue tab), verbatim. The catalog guide the runtime sends is appended by the
 * adapter, which forwards the run's context.
 */
const COMPONENTS_SYSTEM_PROMPT =
  "You are a helpful assistant. When a visual answer helps, render it with generative UI.";

const COMPONENTS_NOTE =
  "Draws through the `render_ui` tool the runtime adds to any run whose provider carries a catalog (`:generativeUI` on the Vue provider).";

/**
 * Rendering-in-app has no published backend. Its Vue page shows a canvas whose
 * state shape is `{ title, items: [{ id, label, done }] }` and says the agent
 * mutates it "from a tool call". The adapter's only state-writing tool is its
 * built-in `ag_ui_update_state`, so the prompt names the shape and nothing else.
 */
const RENDERING_IN_APP_PROMPT =
  `${DEFAULT_SYSTEM_PROMPT} The app renders a project checklist from shared state ` +
  "shaped { title: string, items: { id: string, label: string, done: boolean }[] }. " +
  "When the user asks to change the plan, the title, or an item, update the shared " +
  "state with the FULL new object. Keep chat replies to one short sentence.";

export interface AgentDefinition {
  systemPrompt: string;
  /** Why this agent exists — surfaced on /backend/copilot-runtime. */
  note?: string;
  /** Backend tools, as in-process MCP servers passed straight to the SDK. */
  mcpServers?: Record<string, McpServerConfig>;
  /** `mcp__<server>__<tool>` names the agent may call without asking. */
  allowedTools?: string[];
  /**
   * State write-back for backend tools. Called on every `TOOL_CALL_RESULT`
   * with the tool name, the result text, and the run's current state. Return
   * the next state to emit a `STATE_SNAPSHOT`, or `null` to leave state alone.
   */
  stateFromToolResult?: (
    toolName: string,
    resultContent: string,
    state: Record<string, unknown>,
  ) => Record<string, unknown> | null;
  /**
   * Streaming state mapping. Called once per request to build a mapper that
   * sees every event the adapter emits (after it is written) with the run's
   * current state. Returning a state emits it as a `STATE_SNAPSHOT`.
   */
  createStateStream?: () => (
    event: BaseEvent,
    state: Record<string, unknown>,
  ) => Record<string, unknown> | null;
}

export const REGISTRY: Record<string, AgentDefinition> = {
  // ── Getting Started ──────────────────────────────────────────────────────
  claude_agent: { systemPrompt: DEFAULT_SYSTEM_PROMPT },

  // ── Basics / Custom Look and Feel ────────────────────────────────────────
  "prebuilt-components": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "chat-slots": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "headless-ui": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "programmatic-control": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  inspector: { systemPrompt: DEFAULT_SYSTEM_PROMPT },

  // ── Threads (served through /api/copilotkit-threads) ────────────────────
  "threads-drawer": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "headless-threads": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "threads-lifecycle": { systemPrompt: DEFAULT_SYSTEM_PROMPT },

  // ── Generative UI · Controlled ───────────────────────────────────────────
  "gen-ui-tool-based": {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "Its tool is a frontend `useComponent`, which the adapter bridges itself.",
  },
  "tool-rendering": {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "`get_weather` is registered through a repo-authored MCP bridge — README §9.",
    mcpServers: { [WEATHER_MCP_SERVER_NAME]: weatherMcpServer },
    allowedTools: WEATHER_ALLOWED_TOOLS,
  },
  researcher: {
    systemPrompt: RESEARCHER_SYSTEM_PROMPT,
    note: "State Rendering: `write_document` args stream into state (`draft`, `status`, `completed`/`total`) as STATE_SNAPSHOTs.",
    mcpServers: { [RESEARCH_MCP_SERVER_NAME]: writeDocumentMcpServer },
    allowedTools: WRITE_DOCUMENT_ALLOWED_TOOLS,
    createStateStream: createStateRenderingStream,
  },

  // ── Generative UI · Declarative (Components and surfaces) ────────────────
  "gen-ui-components": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },
  "gen-ui-surfaces": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },
  "gen-ui-catalogs": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },
  "gen-ui-standard-catalog": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },
  "gen-ui-state-actions": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },
  "gen-ui-theming": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },
  "gen-ui-transports": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },
  "gen-ui-markdown": {
    systemPrompt: COMPONENTS_SYSTEM_PROMPT,
    note: "Markdown transport: the UI arrives as ```a2ui fences in the text reply, no tool call.",
  },
  "gen-ui-from-a2ui": { systemPrompt: COMPONENTS_SYSTEM_PROMPT, note: COMPONENTS_NOTE },

  // ── Generative UI · A2UI ─────────────────────────────────────────────────
  "a2ui-dynamic-schema": {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "Served through /api/copilotkit-a2ui, which injects the A2UI tool (`injectA2UITool: true`).",
  },
  "a2ui-fixed-schema": {
    systemPrompt: A2UI_FIXED_SYSTEM_PROMPT,
    note: "`display_flight` is registered through a repo-authored MCP bridge — README §9.",
    mcpServers: { [FLIGHTS_MCP_SERVER_NAME]: displayFlightMcpServer },
    allowedTools: DISPLAY_FLIGHT_ALLOWED_TOOLS,
  },

  // ── Generative UI · Open-ended ───────────────────────────────────────────
  "mcp-apps": {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "Served through /api/copilotkit-mcp-apps, whose runtime has an `mcpApps.servers` entry.",
  },
  "open-gen-ui": {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "Served through /api/copilotkit-ogui (`openGenerativeUI.agents`).",
  },

  // ── App Control ──────────────────────────────────────────────────────────
  "frontend-tools": { systemPrompt: DEFAULT_SYSTEM_PROMPT },

  // ── Shared State ─────────────────────────────────────────────────────────
  "shared-state-read-write": {
    systemPrompt: SHARED_STATE_READ_WRITE_BASE_SYSTEM,
    note: "`set_notes` is registered through a repo-authored MCP bridge; its result is written back to state by the server — README §9.",
    mcpServers: { [NOTES_MCP_SERVER_NAME]: setNotesMcpServer },
    allowedTools: SET_NOTES_ALLOWED_TOOLS,
    stateFromToolResult: applySetNotesResult,
  },
  "shared-state-rendering-in-app": {
    systemPrompt: RENDERING_IN_APP_PROMPT,
    note: "Writes state through the adapter's built-in `ag_ui_update_state` tool.",
  },
  "readonly-context": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  writer: {
    systemPrompt: WRITER_SYSTEM_PROMPT,
    note: "State Streaming: `write_document`'s `document` arg streams into state.document as STATE_SNAPSHOTs.",
    mcpServers: WRITER_MCP_SERVERS,
    allowedTools: WRITER_ALLOWED_TOOLS,
    createStateStream: createStateStreamingStream,
  },

  // ── Human in the Loop ────────────────────────────────────────────────────
  "hitl-in-chat": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "governed-actions": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "hitl-headless": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "hitl-use-interrupt": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  webmcp: { systemPrompt: DEFAULT_SYSTEM_PROMPT },

  // ── Runtime ──────────────────────────────────────────────────────────────
  "copilot-runtime-direct": {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "Reached by the browser directly (`agents__unsafe_dev_only`), bypassing the runtime.",
  },
  "ag-ui-events": { systemPrompt: DEFAULT_SYSTEM_PROMPT },
  "agent-runner": {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "Served through /api/copilotkit-runner (bounded InMemoryAgentRunner).",
  },
  auth: {
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    note: "Served through /api/copilotkit-auth, whose onRequest hook demands a Bearer token.",
  },

  // ── Sub-Agents ───────────────────────────────────────────────────────────
  subagents: {
    systemPrompt: SUPERVISOR_SYSTEM_PROMPT,
    note: "Delegation tools are registered through a repo-authored MCP bridge; results land in `state.delegations` — README §9.",
    mcpServers: { [SUBAGENTS_MCP_SERVER_NAME]: subagentsMcpServer },
    allowedTools: SUBAGENTS_ALLOWED_TOOLS,
    stateFromToolResult: applyDelegationResult,
  },
};

export const AGENT_IDS = Object.keys(REGISTRY);
