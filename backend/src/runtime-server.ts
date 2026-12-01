/**
 * The Copilot Runtime half of the backend — process 2 of 2.
 *
 * The Vue Quickstart runs Copilot Runtime as its own small Node server
 * (`createCopilotNodeListener`, port 8200, `cors: true`) because Vite serves
 * the app on another origin. That is exactly what this file is, with one
 * difference: several doc pages each prescribe a *different* runtime
 * configuration (Intelligence for threads, `mcpApps`, `openGenerativeUI`,
 * `a2ui`, an auth hook, a BuiltInAgent model router…). Putting all of those on
 * one runtime would make every page carry every middleware, so each page that
 * needs its own config gets its own base path, and one `http.createServer`
 * dispatches by prefix.
 *
 * Every runtime reaches the Claude Agent SDK agents (agent-server.ts, port
 * 8000) with one `HttpAgent` per agent id — the wiring the Quickstart's
 * "Already have an agent?" callout points to.
 */

// #region runtime
import { HttpAgent } from "@ag-ui/client";
import {
  BuiltInAgent,
  CopilotKitIntelligence,
  CopilotRuntime,
  InMemoryAgentRunner,
  convertMessagesToVercelAISDKMessages,
} from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import dotenv from "dotenv";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

import { AGENT_IDS } from "./agents/registry";

dotenv.config();

const AGENT_URL = process.env.AGENT_URL ?? "http://localhost:8000";

/** One HttpAgent per Claude agent id, optionally limited to a subset. */
function claudeAgents(ids: readonly string[] = AGENT_IDS) {
  return Object.fromEntries(ids.map((id) => [id, new HttpAgent({ url: `${AGENT_URL}/${id}` })]));
}
// #endregion runtime

// ── Main runtime: /api/copilotkit ────────────────────────────────────────────
// #region main
// Every Claude agent. A2UI is scoped to the fixed-schema agent with tool
// injection off — what the Fixed Schema A2UI page prescribes. The "Components
// and surfaces" pages need nothing here: per "Adopt from A2UI", a run that
// carries a catalog gets the `render_ui` tool and guide automatically.
const mainRuntime = new CopilotRuntime({
  agents: claudeAgents(),
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
  runner: new InMemoryAgentRunner(),
});
// #endregion main

// ── Threads runtime: /api/copilotkit-threads ─────────────────────────────────
// #region threads
// Headless Threads / Threads Drawer / Thread Lifecycle all require a runtime
// connected to CopilotKit Intelligence. `CopilotRuntimeOptions` is a union, so
// the Intelligence and SSE shapes are built separately rather than spread
// conditionally into one literal. Without a key the runtime falls back to an
// in-memory runner: chat works, nothing persists, and thread lists stay empty.
const THREAD_AGENTS = ["threads-drawer", "headless-threads", "threads-lifecycle"];
const INTELLIGENCE_KEY = process.env.CPK_INTELLIGENCE_API_KEY;
const LICENSE_TOKEN = process.env.COPILOTKIT_LICENSE_TOKEN;

const threadsRuntime = INTELLIGENCE_KEY
  ? new CopilotRuntime({
      agents: claudeAgents(THREAD_AGENTS),
      intelligence: new CopilotKitIntelligence({ apiKey: INTELLIGENCE_KEY }),
      // A static identity is only acceptable for a single-user demo — the
      // Thread Lifecycle page says so. The x-user-id header lets a second
      // browser profile see its own list.
      identifyUser: async (request: Request) => ({
        id: request.headers.get("x-user-id") ?? "harness-local",
        name: request.headers.get("x-user-name") ?? "Harness User",
      }),
      ...(LICENSE_TOKEN ? { licenseToken: LICENSE_TOKEN } : {}),
    })
  : new CopilotRuntime({
      agents: claudeAgents(THREAD_AGENTS),
      runner: new InMemoryAgentRunner(),
      ...(LICENSE_TOKEN ? { licenseToken: LICENSE_TOKEN } : {}),
    });
// #endregion threads

// ── MCP Apps runtime: /api/copilotkit-mcp-apps ───────────────────────────────
// #region mcp-apps
// The MCP Apps page: one `mcpApps.servers` entry, pinned `serverId`. The
// default server is the Excalidraw MCP App the page lists as an example.
const mcpAppsRuntime = new CopilotRuntime({
  agents: claudeAgents(["mcp-apps"]),
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_APPS_SERVER_URL ?? "https://mcp.excalidraw.com/mcp",
        serverId: process.env.MCP_APPS_SERVER_ID ?? "excalidraw",
      },
    ],
  },
  runner: new InMemoryAgentRunner(),
});
// #endregion mcp-apps

// ── Open Generative UI runtime: /api/copilotkit-ogui ─────────────────────────
// #region ogui
const oguiRuntime = new CopilotRuntime({
  agents: claudeAgents(["open-gen-ui"]),
  openGenerativeUI: { agents: ["open-gen-ui"] },
  runner: new InMemoryAgentRunner(),
});
// #endregion ogui

// ── Dynamic-schema A2UI runtime: /api/copilotkit-a2ui ────────────────────────
// #region a2ui
// "Enable on the runtime without a catalog": the runtime injects the A2UI
// tool, and the Vue provider's `:a2ui` catalog renders the surfaces.
const a2uiRuntime = new CopilotRuntime({
  agents: claudeAgents(["a2ui-dynamic-schema"]),
  a2ui: { injectA2UITool: true },
  runner: new InMemoryAgentRunner(),
});
// #endregion a2ui

// ── AgentRunner runtime: /api/copilotkit-runner ──────────────────────────────
// #region runner
// "Bounding in-memory history" plus "Handling a second run on a busy thread",
// both from the AgentRunner and persistence page.
const runnerRuntime = new CopilotRuntime({
  agents: claudeAgents(["agent-runner"]),
  runner: new InMemoryAgentRunner({
    maxThreads: 200,
    maxRunsPerThread: 50,
    maxBytes: 128 * 1024 ** 2, // 128 MiB
    onConcurrentRun: "supersede",
  }),
});
// #endregion runner

// ── Model-router runtime: /api/copilotkit-model-router ───────────────────────
// #region model-router
// "Use any model router", AI SDK tab, verbatim apart from the model id being
// overridable. This is a BuiltInAgent — CopilotKit owns this agent loop, not
// the Claude Agent SDK — so it needs OPENAI_API_KEY.
const modelRouterAgent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) =>
    streamText({
      model: openai(process.env.OPENAI_MODEL ?? "gpt-6-luna"),
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      abortSignal,
    }),
});

const modelRouterRuntime = new CopilotRuntime({
  agents: { default: modelRouterAgent },
  runner: new InMemoryAgentRunner(),
});
// #endregion model-router

// ── Auth runtime: /api/copilotkit-auth ───────────────────────────────────────
// #region auth
const DEMO_AUTH_TOKEN = process.env.DEMO_AUTH_TOKEN ?? "demo-user-token";

const authRuntime = new CopilotRuntime({
  agents: claudeAgents(["auth"]),
  runner: new InMemoryAgentRunner(),
});

/** Stand-in for the page's `verifyJwt(token)` — "your validation". */
function verifyJwt(token: string): { id: string } | null {
  return token === DEMO_AUTH_TOKEN ? { id: "demo-user" } : null;
}

const authListener = createCopilotNodeListener({
  runtime: authRuntime,
  basePath: "/api/copilotkit-auth",
  cors: true,
  hooks: {
    onRequest: ({ request }) => {
      const authHeader = request.headers.get("authorization");
      if (!authHeader?.startsWith("Bearer ")) {
        throw new Response(JSON.stringify({ error: "unauthorized" }), {
          status: 401,
          headers: { "content-type": "application/json" },
        });
      }
      const token = authHeader.slice("Bearer ".length);
      const user = verifyJwt(token);
      if (!user) {
        throw new Response(JSON.stringify({ error: "invalid token" }), {
          status: 401,
          headers: { "content-type": "application/json" },
        });
      }
    },
  },
});
// #endregion auth

// ── Dispatch ─────────────────────────────────────────────────────────────────
// #region dispatch
type Listener = (req: IncomingMessage, res: ServerResponse) => unknown;

const listen = (runtime: CopilotRuntime, basePath: string, mode?: "single-route"): Listener =>
  createCopilotNodeListener({ runtime, basePath, cors: true, ...(mode ? { mode } : {}) });

// Longest prefix first: "/api/copilotkit" is a prefix of every other path.
const ROUTES: [string, Listener][] = [
  ["/api/copilotkit-threads", listen(threadsRuntime, "/api/copilotkit-threads")],
  ["/api/copilotkit-mcp-apps", listen(mcpAppsRuntime, "/api/copilotkit-mcp-apps")],
  ["/api/copilotkit-ogui", listen(oguiRuntime, "/api/copilotkit-ogui")],
  ["/api/copilotkit-a2ui", listen(a2uiRuntime, "/api/copilotkit-a2ui")],
  ["/api/copilotkit-runner", listen(runnerRuntime, "/api/copilotkit-runner")],
  ["/api/copilotkit-model-router", listen(modelRouterRuntime, "/api/copilotkit-model-router")],
  ["/api/copilotkit-auth", authListener],
  // The Runtime HTTP endpoints page's single-route mode, on the main runtime.
  ["/api/copilotkit-single", listen(mainRuntime, "/api/copilotkit-single", "single-route")],
  ["/api/copilotkit", listen(mainRuntime, "/api/copilotkit")],
];
// #endregion dispatch

function matches(url: string, base: string): boolean {
  return url === base || url.startsWith(`${base}/`) || url.startsWith(`${base}?`);
}

/** The harness's own status probe — not a CopilotKit endpoint. */
async function health(res: ServerResponse) {
  let agent: { ok: boolean; detail: string; agents?: string[]; model?: string; notes?: Record<string, string | null> };
  try {
    const r = await fetch(`${AGENT_URL}/agents`, { signal: AbortSignal.timeout(2500) });
    const body = (await r.json()) as { agents: string[]; model: string; notes: Record<string, string | null> };
    agent = { ok: r.ok, detail: `${AGENT_URL} answered with ${body.agents.length} agents on ${body.model}`, ...body };
  } catch (error) {
    agent = { ok: false, detail: `${AGENT_URL} unreachable: ${error instanceof Error ? error.message : String(error)}` };
  }
  res.writeHead(200, {
    "content-type": "application/json",
    "access-control-allow-origin": "*",
  });
  res.end(
    JSON.stringify({
      runtime: { ok: true, basePaths: ROUTES.map(([p]) => p) },
      agent,
      keys: {
        anthropic: Boolean(process.env.ANTHROPIC_API_KEY),
        openai: Boolean(process.env.OPENAI_API_KEY),
        intelligence: Boolean(INTELLIGENCE_KEY),
        licenseToken: Boolean(LICENSE_TOKEN),
      },
      mcpAppsServer: process.env.MCP_APPS_SERVER_URL ?? "https://mcp.excalidraw.com/mcp",
      demoAuthToken: DEMO_AUTH_TOKEN,
    }),
  );
}

const port = Number(process.env.PORT ?? 8200);

createServer((req, res) => {
  const url = req.url ?? "/";
  if (url.startsWith("/harness/health")) {
    void health(res);
    return;
  }
  const route = ROUTES.find(([base]) => matches(url, base));
  if (!route) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "no runtime at this path", url }));
    return;
  }
  void route[1](req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
  for (const [base] of ROUTES) console.log(`  ${base}`);
  console.log(`  intelligence: ${INTELLIGENCE_KEY ? "on (threads runtime)" : "off — in-memory threads"}`);
});
