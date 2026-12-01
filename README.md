# CopilotKit + Claude Agent SDK (TypeScript) + Vue Test Suite

A navigable, working test harness for CopilotKit's **Vue** frontend (`@copilotkit/vue/v2`) on a **Claude Agent SDK (TypeScript)** backend — one route per in-scope doc page, each with a live demo and an honest pass/fail status.

**Doc sync:** 2026-11-12 (Step 0 against the live docs; snapshot in [`doc-snapshot/`](doc-snapshot/)) · **Packages:** `@copilotkit/vue` 1.87.0 · `@copilotkit/runtime` 1.87.0 · `@ag-ui/claude-agent-sdk` 0.0.9 · `@anthropic-ai/claude-agent-sdk` 0.3.306 · `@ag-ui/client` 1.0.2 · Vue 3.5 · Vite 8
**Status:** ✅ 31 Working · ⚠️ 1 Partial · ❌ 6 Broken · 🚫 3 Not available for Vue · 📘 2 Reference — see [§8](#8-testing-checklist--current-status). No CI.

---

## 2. Overview

The Vue integration pairs a Vite + Vue 3 app with a **standalone Copilot Runtime** process (the Vue Quickstart's shape: `createCopilotNodeListener`, its own port, `cors: true`). This repo wires that runtime to Claude Agent SDK agents served over AG-UI, the path the Quickstart's *"Already have an agent? Do not use BuiltInAgent"* callout points to.

Every page in the requested Vue section list was probed under <https://docs.copilotkit.ai/vue/claude-sdk-typescript>. Pages that exist get a route and a demo built from that page's **Vue** samples; pages that 404 or publish no Vue path are listed with the reason. Nothing that broke was patched around — broken stays broken, with the cause written down.

Docs tracked: <https://docs.copilotkit.ai/vue/claude-sdk-typescript>

## 3. Architecture

```
Browser (Vite + Vue, :5173)
  │  every demo mounts its own <CopilotKitProvider runtime-url="/api/copilotkit…">
  │  Vite dev proxy: /api/* and /harness/* → runtime · /agent/* → agent server
  ▼
Copilot Runtime  (backend/src/runtime-server.ts, Node, :8200)
  │  one createCopilotNodeListener per runtime config a doc page prescribes:
  │   /api/copilotkit            all Claude agents (+ a2ui for the fixed-schema agent)
  │   /api/copilotkit-threads    CopilotKit Intelligence + identifyUser
  │   /api/copilotkit-mcp-apps   mcpApps.servers (Excalidraw MCP App)
  │   /api/copilotkit-ogui       openGenerativeUI
  │   /api/copilotkit-a2ui       a2ui.injectA2UITool
  │   /api/copilotkit-runner     bounded InMemoryAgentRunner
  │   /api/copilotkit-model-router  BuiltInAgent (AI SDK → OpenAI)
  │   /api/copilotkit-auth       hooks.onRequest Bearer check
  │   /api/copilotkit-single     single-route mode
  │  HttpAgent per agent id
  ▼
Claude Agent SDK server  (backend/src/agent-server.ts, Node/Express, :8000)
  │  one ClaudeAgentAdapter per agent id at POST /<agent-id>
  ▼
Anthropic API (claude-sonnet-4-6 by default)
```

- **Backend runtime:** Node 20+ TypeScript for both backend processes (run with `tsx`); no Python.
- **Why not one runtime?** Several pages each prescribe a different runtime option (`intelligence`, `mcpApps`, `openGenerativeUI`, `a2ui`, auth hooks). One runtime per base path keeps each demo's config exactly as its page shows.
- **Why no app-wide provider?** Unlike the React sibling, every Vue demo mounts its own `CopilotKitProvider`, mirroring each page's `App.vue` sample — many pages need provider props (`:generativeUI`, `:a2ui`, `:headers`, `:openGenerativeUI`, `agents__unsafe_dev_only`).

## 4. Prerequisites

| Tool | Version used |
|---|---|
| Node.js | 20+ (verified on 24.19.0) |
| npm | 10+ |
| Chromium for the recorder | `npx playwright install chromium` |

Keys:
- **`ANTHROPIC_API_KEY`** — required. Every Claude agent uses it, with enough credit (see §9.7).
- **`CPK_INTELLIGENCE_API_KEY`** — needed for the three Threads routes ([free developer tier](https://copilotkit.ai)).
- **`OPENAI_API_KEY`** — only for *Use any model router*.

## 5. Setup

```bash
git clone <this repo> && cd CPK-Claude-SDK-Ts-Vue

cd backend  && npm install && cd ..
cd frontend && npm install && cd ..

cp .env.example backend/.env          # then fill in the backend block
# optional: create frontend/.env.local from the frontend block
```

| Variable | File | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | backend/.env | Claude Agent SDK credential (required) |
| `CPK_INTELLIGENCE_API_KEY` | backend/.env | puts `/api/copilotkit-threads` in Intelligence mode |
| `OPENAI_API_KEY` / `OPENAI_MODEL` | backend/.env | the model-router BuiltInAgent (default model: the page's `gpt-6-luna`) |
| `CLAUDE_MODEL` | backend/.env | model for every Claude agent (default `claude-sonnet-4-6`) |
| `PORT` / `AGENT_PORT` | backend/.env | runtime port (8200) / agent port (8000) |
| `MCP_APPS_SERVER_URL` | backend/.env | MCP App server (default Excalidraw's public one) |
| `DEMO_AUTH_TOKEN` | backend/.env | Bearer token the /auth hook accepts (default `demo-user-token`) |
| `VITE_RUNTIME_ORIGIN` | frontend/.env.local | where Vite proxies `/api` (default `http://localhost:8200`) |
| `VITE_PORT` | frontend/.env.local | Vite port (default 5173) |
| `VITE_COPILOTKIT_INSPECTOR=off` | frontend/.env.local | hide the Inspector everywhere except /inspector |

**Default ports:** frontend **5173**, Copilot Runtime **8200**, Claude agent server **8000**. If something else owns them (on the build machine another project held 8200 and 5173), set `PORT=8201` in `backend/.env` and `VITE_RUNTIME_ORIGIN=http://localhost:8201` + `VITE_PORT=5181` in `frontend/.env.local`.

## 6. Running the project

Two terminals:

```bash
cd backend && npm run dev     # starts BOTH backend processes via concurrently
cd frontend && npm run dev
```

A good start looks like:

```
[agent]   Claude Agent SDK listening on http://localhost:8000
[agent]     agents: 35 mounted at /<agent-id>
[runtime] Copilot Runtime listening at http://localhost:8200/api/copilotkit
[runtime]   intelligence: on (threads runtime)
  VITE v8  ready   ➜  Local: http://localhost:5173/
```

Open <http://localhost:5173>. The home page and `/quickstart` show a **Connection check** naming any process or key that is missing. Each route's **Open demo ↗** opens its chrome-free `/demo-chat` page.

### What you will see

- **Sidebar** — the requested Vue sections, with a status dot per route.
- **Notes page** (`/<route>`) — title, status badge, “Not in Vue doc sidebar” / “Doc shows React code only” badges, link to the doc page, what to test, notes, and the demo's real source files read from disk.
- **Demo page** (`/<route>/demo-chat`) — full-bleed, recordable.
- **`/status`** — the whole checklist in one table.

## 7. What to expect — walkthrough per section

Mirrors the sidebar. Each entry: route, what it demonstrates, what to try, and how to tell pass from fail.

#### Getting Started

**`/`** — What this harness covers and how its three processes fit together.

**`/quickstart`** → demo `/quickstart/demo-chat`
- Demonstrates: A Vite + Vue app, a standalone Copilot Runtime on its own port with `cors: true`, and `CopilotChat` under `CopilotKitProvider` — wired to a Claude Agent SDK agent instead of the page's BuiltInAgent.
- Try: `Tell me in one sentence what this app can do.` · `Can you tell me a joke?`
- Success: Tokens stream into the chat and the reply renders as markdown.
- Failure: A red error toast or no reply — check the connection panel below; it names which process is down.

#### Basics

**`/prebuilt-components`** → demo `/prebuilt-components/demo-chat`
- Demonstrates: `CopilotChat`, `CopilotSidebar` and `CopilotPopup` side by side in tabs, with starter suggestions from `useConfigureSuggestions`.
- Try: `Write me a haiku about Vue.` · `Click a suggestion pill`
- Success: Each tab mounts its surface; the sidebar docks, the popup floats behind a launcher, and all three stream replies from the same agent.
- Failure: A tab renders empty or unstyled (missing `@copilotkit/vue/styles.css`), or suggestions never appear.

#### Custom Look and Feel

**`/custom-look-and-feel/slots`** → demo `/custom-look-and-feel/slots/demo-chat`
- Demonstrates: Named and scoped Vue slots: a custom `welcome-screen`, a `message-view` → `assistant-message` → `toolbar-items` drill-down, a `disclaimer` slot and `labels`.
- Try: `Click “Show my open tickets” on the welcome card` · `Explain Vue slots in two sentences.`
- Success: The custom welcome card submits through the chat; every assistant reply carries a “Reviewed” badge and a “Copy response” button; the disclaimer reads “Responses may be inaccurate.”
- Failure: The default welcome screen or toolbar appears — the slot was not picked up.
- **Current state: ❌ Broken** — With `@copilotkit/vue` 1.88.0, the assistant reply renders as an empty box inside the overridden message view and the “Reviewed” badge never appears (§9.15).

**`/custom-look-and-feel/headless-ui`** → demo `/custom-look-and-feel/headless-ui/demo-chat`
- Demonstrates: Two headless surfaces: the minimal `useAgent` + `useCopilotKit` text chat, and the complete example that keeps `CopilotChatMessageView` inside custom bubbles.
- Try: `Hello! What are you?`
- Success: The user message appears in the custom list, “Thinking…” shows while running, then the reply appears in both panes (they share one agent).
- Failure: Nothing appears after Send — `runAgent` failed; check the console.

**`/programmatic-control`** → demo `/programmatic-control/demo-chat`
- Demonstrates: A Run/Stop button pair that drives `copilotkit.runAgent({ agent })` with no composer, plus an `agent.subscribe` log of lifecycle events.
- Try: `Press “Run agent”`
- Success: The log shows `started` then `done`, and a summary appears in the transcript; Stop is enabled only while running.
- Failure: The log stays empty — the subscriber never attached, or the run failed (`onRunFailed` logs it).

**`/inspector`** → demo `/inspector/demo-chat`
- Demonstrates: The CopilotKit Inspector overlay in a Vue dev build, with the documented `:enable-inspector` switch.
- Try: `Open the Inspector button in the corner, then send: “Hi!”`
- Success: Agents → Agent lists `inspector`; AG-UI Events shows events streaming while the reply arrives. Toggling the switch off removes the launcher.
- Failure: No Inspector launcher in dev — the overlay never mounted.

#### Threads

**`/prebuilt-components/copilot-threads-drawer`** → demo `/prebuilt-components/copilot-threads-drawer/demo-chat`
- Demonstrates: `CopilotThreadsDrawer` beside `CopilotChat` inside one `CopilotChatConfigurationProvider`, plus the doc's own “New conversation” button.
- Try: `Send “Remember the word pineapple.”` · `Click “New conversation”, then the earlier row`
- Success: With Intelligence + a license: the thread appears in the drawer and selecting it replays the history.
- Failure: The drawer shows its locked “Upgrade” view — `/info` reports `licenseStatus` other than `valid`.

**`/headless-threads`** → demo `/headless-threads/demo-chat`
- Demonstrates: A hand-built thread sidebar over `useThreads`: list, switch (`setActiveThreadId`), rename, archive, delete and paginate.
- Try: `Send “My favourite colour is teal.”` · `Rename the new row, then switch away and back`
- Success: A row appears after the first run; rename/archive/delete update the list in realtime; clicking a row replays its messages.
- Failure: The list never fills — the runtime is not in Intelligence mode (no CPK_INTELLIGENCE_API_KEY).

**`/threads-lifecycle`** → demo `/threads-lifecycle/demo-chat`
- Demonstrates: Minting, explicit `threadId`, `setActiveThreadId(…, { explicit })`, `startNewThread()` and manual hydration with `setMessages`, with the live threadId on screen.
- Try: `Send a message, click “New chat”, then “Open conversation”`
- Success: “New chat” mints a new threadId and clears the view; “Open conversation” restores the previous id and replays its history from Intelligence.
- Failure: The threadId never changes, or replay returns nothing (no server-side store).

#### Generative UI · Declarative

**`/generative-ui/components`** → demo `/generative-ui/components/demo-chat`
- Demonstrates: The Vue tab's setup: `:generativeUI="{ ui: standardUI }"` on the provider, plus the chart and map plugins, so the agent draws standard-catalog UI in the chat.
- Try: `Compare the Starter, Team, and Enterprise plans in a table`
- Success: A rendered table (not markdown) appears in the chat, built from standard-catalog components.
- Failure: A plain-text or markdown table — the agent never called `render_ui`.

**`/generative-ui/components/surfaces`** → demo `/generative-ui/components/surfaces/demo-chat`
- Demonstrates: A page target: `GenerativeUISurface id="featured"` with a description, a component allow-list, and an error-boundary fallback on the provider.
- Try: `Show the featured products on the home page.`
- Success: The Featured Products row on the page (not the chat) is replaced by a ProductGrid of ProductCards.
- Failure: Cards render in the chat instead of the page target.
- **Current state: ❌ Broken** — The agent calls render_ui with target "featured" (seen in the SSE: ACTIVITY_SNAPSHOT, catalog acme/shop@1), but the Vue GenerativeUISurface never swaps in the surface.

**`/generative-ui/components/catalogs`** → demo `/generative-ui/components/catalogs/demo-chat`
- Demonstrates: A custom `createGenerativeUI` catalog (`acme/shop@1`: ProductGrid + ProductCard) extended with `standardUI`, and the exported A2UI catalog JSON.
- Try: `Show me three products as a product grid.`
- Success: Our own Vue ProductCard components render in the chat inside a ProductGrid.
- Failure: Standard-catalog cards or plain text instead of the custom components.

**`/generative-ui/components/standard-catalog`** → demo `/generative-ui/components/standard-catalog/demo-chat`
- Demonstrates: `standardUI` extended with an override (`Card` → our `MyCard`) and with `Map`, `Video` and `HtmlView` dropped via `standardUI.omit`.
- Try: `Show a card summarizing today's weather in Paris with a short list of tips.`
- Success: The card renders with our rounded, shadowed `MyCard` chrome instead of the default Card.
- Failure: The default standard Card styling appears — the override did not apply.

**`/generative-ui/components/state-and-actions`** → demo `/generative-ui/components/state-and-actions/demo-chat`
- Demonstrates: Live app state bound into components (`state` + `bind` + `useGenerativeUIState`) and a click that runs app code (`functions` + `useGenerativeUIFunction`).
- Try: `Show me the keyboard and the mouse as product cards.` · `Click “Add to cart” on a card`
- Success: The page's cart counter increases and the card's “in cart” count updates from bound state.
- Failure: The button is missing (no `onAddToCart`) or the cart never changes.
- **Current state: ❌ Broken** — The page's catalog defines only ProductCard (no standardUI). The agent composes a Row around the cards, which is not in the catalog, so nothing renders and Add to cart is never reachable.

**`/generative-ui/components/theming`** → demo `/generative-ui/components/theming/demo-chat`
- Demonstrates: A `GenerativeUITheme` (accent, font, radius, per-mode colors) passed on the provider.
- Try: `Show a form to sign up for our newsletter with a submit button.`
- Success: The generated surface uses the amber accent (#d97706) and 10px radius.
- Failure: Default blue accent — the theme variables did not apply.

**`/generative-ui/components/transports`** → demo `/generative-ui/components/transports/demo-chat`
- Demonstrates: The tool transport and the markdown transport, switchable live, with the `agentIds` limit.
- Try: `Show a slider to pick a number of seats from 1 to 50.`
- Success: Tool mode: a `render_ui` tool call draws the slider. Markdown mode: the slider arrives as an ```a2ui fence in the reply and renders inline.
- Failure: Raw JSON or a fenced code block shows instead of UI.

**`/generative-ui/components/markdown-mode`** → demo `/generative-ui/components/markdown-mode/demo-chat`
- Demonstrates: `transport: 'markdown'` — the agent writes ```a2ui blocks inside its text reply and they render where they appear.
- Try: `Give me a plan estimator with a seats slider.`
- Success: Prose, then an interactive slider surface inline, then more prose.
- Failure: The ```a2ui fence prints as a code block.

**`/generative-ui/components/from-a2ui`** → demo `/generative-ui/components/from-a2ui/demo-chat`
- Demonstrates: The page's “after” state: a custom A2UI catalog (Airport, Arrow) converted to `createGenerativeUI` extending `standardUI`, no runtime `a2ui` option.
- Try: `Show the route from SFO to JFK with the airports and an arrow.`
- Success: Two Airport components with an Arrow between them render in the chat.
- Failure: Text only — the custom components were not offered to the agent.

**`/generative-ui/a2ui`** — Overview of the two A2UI approaches; the live examples are the Fixed and Dynamic schema pages.

**`/generative-ui/a2ui/fixed-schema`** → demo `/generative-ui/a2ui/fixed-schema/demo-chat`
- Demonstrates: A pre-defined flight-card schema emitted by the backend `display_flight` tool, rendered with a custom Vue A2UI catalog (`createVueComponent`).
- Try: `Show me a United flight from SFO to JFK for $289.`
- Success: A flight card with both airports, an arrow, the airline badge, the price and a Book button.
- Failure: Plain text, or an empty card (catalog component names do not match the schema).
- **Current state: ❌ Broken** — “A2UI render error: Catalog not found: copilotkit://flight-fixed-catalog”. The page builds its catalog with React's createCatalog; @copilotkit/vue 1.87.0 publishes no equivalent.

**`/generative-ui/a2ui/dynamic-schema`** → demo `/generative-ui/a2ui/dynamic-schema/demo-chat`
- Demonstrates: The runtime injects the A2UI tool (`injectA2UITool: true`); the LLM designs the surface and `vueBasicCatalog` renders it.
- Try: `Build a contact form with name, email and a submit button.`
- Success: A form surface with text fields and a button renders in the chat.
- Failure: JSON in the chat, or nothing — the injected tool was not called.

**`/generative-ui/json-render`** — Bring-your-own renderer with `@json-render/react`. _The page's entire frontend is React glue for @json-render/react; it publishes no Vue path._

**`/generative-ui/hashbrown`** — Bring-your-own streaming renderer with `@hashbrownai/react`. _Hashbrown ships no Vue package (`@hashbrownai/vue` does not exist on npm) and the page publishes only React._

#### Generative UI · Open-Ended

**`/generative-ui/mcp-apps`** → demo `/generative-ui/mcp-apps/demo-chat`
- Demonstrates: A runtime with one `mcpApps.servers` entry (Excalidraw's public MCP App, pinned `serverId`) and a plain `CopilotChat` — the built-in renderer draws the sandboxed iframe.
- Try: `Draw a simple flowchart: Idea → Build → Ship on the whiteboard.`
- Success: An Excalidraw whiteboard iframe renders inline in the chat.
- Failure: Text only — the agent never called the MCP App's tool, or the server is unreachable.

**`/generative-ui/open-generative-ui`** → demo `/generative-ui/open-generative-ui/demo-chat`
- Demonstrates: `openGenerativeUI: { agents: [...] }` on the runtime; the agent streams sandboxed HTML/CSS/JS into the chat; one host sandbox function.
- Try: `Build me a simple greeting card.`
- Success: A sandboxed preview builds live in the chat: styles, then HTML, then scripts.
- Failure: Nothing renders and no error appears — the model never saw `generateSandboxedUi`.

#### Generative UI · Controlled

**`/generative-ui/tool-rendering`** → demo `/generative-ui/tool-rendering/demo-chat`
- Demonstrates: A per-tool `useRenderTool` card for the backend `get_weather` tool, plus `useDefaultRenderTool()` as the wildcard.
- Try: `What's the weather in Tokyo?`
- Success: “Checking Tokyo” while the tool runs, then a card with the city and the JSON result.
- Failure: Only the assistant's prose summary — no renderer matched the tool name.
- **Current state: ❌ Broken** — The backend tool reaches the browser as mcp__weather__get_weather, so useRenderTool({ name: "get_weather" }) never matches; the wildcard card renders instead.

**`/generative-ui/tool-based`** → demo `/generative-ui/tool-based/demo-chat`
- Demonstrates: `useComponent({ name: 'show_weather', parameters, render: WeatherCard })` — the component is the tool.
- Try: `Show me the weather in Lisbon.`
- Success: A WeatherCard with city, temperature and condition renders inline in the chat.
- Failure: The agent describes the weather in prose instead.

**`/generative-ui/state-rendering`** → demo `/generative-ui/state-rendering/demo-chat`
- Demonstrates: a `ResearchProgress` panel bound to `agent.state` through `useAgent`, fed by the backend streaming the `write_document` tool's arguments into state as `STATE_SNAPSHOT`s.
- Try: `Write a short report on why Vue's reactivity model is useful.`
- Success: the status moves Researching… → Drafting section N of 3… → Draft complete, the bar fills 0/3 → 3/3, and the draft grows while the tool call streams. The "N state updates" counter should end well above 1 (QA run: 87).
- Failure: the panel stays on “Idle”, or the draft lands all at once (counter at 1), meaning state was only set after the tool finished.

#### App Control

**`/frontend-tools`** → demo `/frontend-tools/demo-chat`
- Demonstrates: `useFrontendTool` `filter_incidents`: the handler runs in the browser and filters the page's incident list.
- Try: `Show me only sev1 incidents.` · `Reset the filter to all.`
- Success: “Current filter” changes and the incident list on the left re-filters; the agent confirms.
- Failure: The agent describes a filter but the list does not change.

#### Shared State

**`/shared-state`** → demo `/shared-state/demo-chat`
- Demonstrates: Two-way state: `useAgent` renders agent-written notes; preference buttons call `agent.setState` and steer the next turn.
- Try: `Remember that I prefer TypeScript.` · `Click “Prefer concise answers”, then ask: What's Vue?`
- Success: A note appears in the notes list; after setting the tone, replies change style.
- Failure: The agent says it saved a note but the list stays empty — the state write-back never fired.
- **Current state: ❌ Broken** — set_notes runs, but its call is named mcp__notes__set_notes and the state write-back only accepts set_notes — no STATE_SNAPSHOT, the notes list stays empty. setState from the UI works.

**`/shared-state/rendering-in-app`** → demo `/shared-state/rendering-in-app/demo-chat`
- Demonstrates: A canvas in the main view reads `agent.state` (title + checklist) and writes back on click; the chat is just another consumer.
- Try: `Rename the project to “Vue launch” and add an item “Write docs”.` · `Click an item to toggle it`
- Success: The canvas title and checklist update from agent state; clicking toggles `done` locally via setState.
- Failure: The canvas never changes after the agent replies.

**`/shared-state/agent-readonly`** → demo `/shared-state/agent-readonly/demo-chat`
- Demonstrates: `useAgentContext({ description: 'Active workspace', value: workspaceId })` — a one-way UI → agent channel.
- Try: `Which workspace am I in?` · `Switch the workspace select, then ask again`
- Success: The agent names the selected workspace each time.
- Failure: The agent says it doesn't know the workspace.

#### Human In The Loop

**`/human-in-the-loop`** → demo `/human-in-the-loop/demo-chat`
- Demonstrates: Pattern 1: `useHumanInTheLoop` `schedule_meeting` renders a time picker and resolves the tool call with `respond`.
- Try: `Schedule a meeting with Alice from Sales about the Q3 roadmap.`
- Success: A time-picker card appears; choosing a slot resolves the tool and the agent confirms that time.
- Failure: The agent invents a time without showing the picker.

**`/human-in-the-loop/governed-actions`** → demo `/human-in-the-loop/governed-actions/demo-chat`
- Demonstrates: Both published paths: the `useInterrupt` approval panel and the `useHumanInTheLoop` `approve_governed_action` card with the allow/deny/require_approval envelope.
- Try: `Send an email to finance@acme.test with the Q3 report. This needs approval first.`
- Success: A governed-action card shows summary, tool, reference and arguments with Approve / Reject; the agent proceeds only on approval.
- Failure: The card never appears, or the agent acts without asking.

#### Built-in Agent

**`/built-in-agent`** — Server Tools, MCP servers, Advanced Configuration, Model Selection (OpenAI / Anthropic / Google). _None of these pages exist under /vue/claude-sdk-typescript (all 404). They belong to the BuiltInAgent backend, not the Claude Agent SDK._

#### Runtime

**`/backend/copilot-runtime`** → demo `/backend/copilot-runtime/demo-chat`
- Demonstrates: The runtime's agent roster and health, and “Connecting to an AG-UI agent directly” via `agents__unsafe_dev_only` with no runtime in between.
- Try: `Hello from a direct AG-UI connection!`
- Success: The chat answers even though its provider has no `runtime-url` — the HttpAgent talks to the agent server itself.
- Failure: An error about a missing runtime — the direct agent was not registered.

**`/backend/runtime-endpoints`** → demo `/backend/runtime-endpoints/demo-chat`
- Demonstrates: Live probes of `/info`, `/threads?agentId=`, and the single-route `{ method: 'info' }` envelope, shown as raw JSON.
- Try: `Press each probe button`
- Success: Each probe shows HTTP status and JSON: `/info` lists agents, threads returns rows (Intelligence) or a 403/empty list, single-route returns the `singleRoute` block.
- Failure: Network errors — the runtime is not on the expected port.

**`/backend/custom-agent`** → demo `/backend/custom-agent/demo-chat`
- Demonstrates: The AI SDK tab verbatim: `BuiltInAgent({ type: 'aisdk', factory: streamText(openai(...)) })` on its own runtime.
- Try: `Which model are you?`
- Success: An OpenAI model answers through the BuiltInAgent factory.
- Failure: An error toast — missing key or an unknown model id.

**`/backend/agent-runner`** → demo `/backend/agent-runner/demo-chat`
- Demonstrates: A bounded `InMemoryAgentRunner` (`maxThreads`, `maxRunsPerThread`, `maxBytes`, `onConcurrentRun: 'supersede'`) and a remount that re-attaches with `connect`.
- Try: `Say: “My code word is falcon.”` · `Press “Remount chat (same threadId)”`
- Success: After the remount, the conversation replays from the runner's in-memory history.
- Failure: The remounted chat is empty — connect returned nothing.

**`/backend/ag-ui`** → demo `/backend/ag-ui/demo-chat`
- Demonstrates: The resolved agent is a plain AG-UI `AbstractAgent`: this page subscribes to its event callbacks and prints every event.
- Try: `Count from one to five.`
- Success: The event log fills with onRunStartedEvent, onTextMessage*Event deltas, onMessagesChanged and onRunFinishedEvent.
- Failure: The log stays empty while the chat answers — the subscriber is attached to a different agent instance.

**`/auth`** → demo `/auth/demo-chat`
- Demonstrates: `headers={{ Authorization: Bearer … }}` + `useSingleEndpoint=false` on the provider, and an `onRequest` hook on the runtime that rejects anything else.
- Try: `Send “hello” with the valid token, then switch to “No token” and send again`
- Success: Valid token: normal reply. No token / wrong token: the runtime answers 401 and the chat reports an error.
- Failure: Both modes reply — the hook is not enforcing.

#### SubAgents

**`/multi-agent/subagents`** → demo `/multi-agent/subagents/demo-chat`
- Demonstrates: A supervisor delegates to research / writing / critique sub-agents as tools; each delegation lands in `state.delegations` and renders as a live log.
- Try: `Write a short paragraph about why Vue's reactivity is nice.`
- Success: The delegation log fills with research → writing → critique entries and the supervisor summarizes.
- Failure: The supervisor answers alone, or the log stays empty while tool calls happen.
- **Current state: ✅ Working** — Verified 2026-11-23. The delegation write-back matches the `mcp__subagents__` prefix (§9.16), so the log fills. Prompt: a research → write → critique request; a short one-line ask is answered by the supervisor without delegating.

## 8. Testing checklist / current status

Last full browser QA: **2026-11-12**, every demo driven by Playwright and judged on its feature (a card rendered, a filter changed, a row appeared), not just on a reply. The same table is live at `/status`; both come from `frontend/src/lib/nav-config.ts`.

| Doc page | Route | Status | Notes |
|---|---|---|---|
| **Getting Started** | | | |
| [Introduction](https://docs.copilotkit.ai/vue/claude-sdk-typescript) | `/` | 📘 Reference |  |
| [Quickstart](https://docs.copilotkit.ai/vue/claude-sdk-typescript/quickstart) | `/quickstart` | ✅ Working |  |
| **Basics** | | | |
| [Prebuilt Components](https://docs.copilotkit.ai/vue/claude-sdk-typescript/prebuilt-components) | `/prebuilt-components` | ✅ Working |  |
| **Custom Look and Feel** | | | |
| [Slots](https://docs.copilotkit.ai/vue/claude-sdk-typescript/custom-look-and-feel/slots) | `/custom-look-and-feel/slots` | ❌ Broken | Regressed with `@copilotkit/vue` 1.88.0 — reply renders as an empty box (§9.15) |
| [Fully Headless UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/custom-look-and-feel/headless-ui) | `/custom-look-and-feel/headless-ui` | ✅ Working |  |
| [Programmatic Control](https://docs.copilotkit.ai/vue/claude-sdk-typescript/programmatic-control) | `/programmatic-control` | ✅ Working |  |
| [Inspector](https://docs.copilotkit.ai/vue/claude-sdk-typescript/inspector) | `/inspector` | ✅ Working | Doc shows React code only — built on the Vue equivalent. |
| **Threads** | | | |
| [Threads Drawer](https://docs.copilotkit.ai/vue/claude-sdk-typescript/prebuilt-components/copilot-threads-drawer) | `/prebuilt-components/copilot-threads-drawer` | ✅ Working | Verified with CPK_INTELLIGENCE_API_KEY: the drawer lists, auto-names and switches threads. It was not locked even without a license key. |
| [Headless Threads](https://docs.copilotkit.ai/vue/claude-sdk-typescript/headless-threads) | `/headless-threads` | ✅ Working | Needs CPK_INTELLIGENCE_API_KEY; verified rows appear after the first run. |
| [Thread & History Lifecycle](https://docs.copilotkit.ai/vue/claude-sdk-typescript/threads-lifecycle) | `/threads-lifecycle` | ✅ Working | Needs CPK_INTELLIGENCE_API_KEY for server-side replay; verified New chat → Open conversation replays. |
| **Generative UI · Declarative** | | | |
| [Components and surfaces](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components) | `/generative-ui/components` | ✅ Working | Not in the Vue sidebar. |
| [Surfaces](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/surfaces) | `/generative-ui/components/surfaces` | ❌ Broken | The agent calls render_ui with target "featured" (seen in the SSE: ACTIVITY_SNAPSHOT, catalog acme/shop@1), but the Vue GenerativeUISurface never swaps in the surface. Not in the Vue sidebar. |
| [Catalogs](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/catalogs) | `/generative-ui/components/catalogs` | ✅ Working | Not in the Vue sidebar. |
| [Standard Catalog](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/standard-catalog) | `/generative-ui/components/standard-catalog` | ✅ Working | Not in the Vue sidebar. |
| [State and actions](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/state-and-actions) | `/generative-ui/components/state-and-actions` | ❌ Broken | The page's catalog defines only ProductCard (no standardUI). The agent composes a Row around the cards, which is not in the catalog, so nothing renders and Add to cart is never reachable. Not in the Vue sidebar. |
| [Theming](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/theming) | `/generative-ui/components/theming` | ✅ Working | Not in the Vue sidebar. |
| [Transports](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/transports) | `/generative-ui/components/transports` | ✅ Working | Not in the Vue sidebar. |
| [Markdown Mode](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/markdown-mode) | `/generative-ui/components/markdown-mode` | ✅ Working | Not in the Vue sidebar. |
| [Adopt from A2UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/from-a2ui) | `/generative-ui/components/from-a2ui` | ✅ Working | Not in the Vue sidebar. |
| [A2UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/a2ui) | `/generative-ui/a2ui` | 📘 Reference | Not in the Vue sidebar. Doc shows React code only — built on the Vue equivalent. |
| [Fixed Schema A2UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/a2ui/fixed-schema) | `/generative-ui/a2ui/fixed-schema` | ❌ Broken | “A2UI render error: Catalog not found: copilotkit://flight-fixed-catalog”. The page builds its catalog with React's createCatalog; @copilotkit/vue 1.87.0 publishes no equivalent. Not in the Vue sidebar. Doc shows React code only — built on the Vue equivalent. |
| [Dynamic Schema A2UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/a2ui/dynamic-schema) | `/generative-ui/a2ui/dynamic-schema` | ✅ Working | Verified: the LLM-designed form renders through vueBasicCatalog. Not in the Vue sidebar. Doc shows React code only — built on the Vue equivalent. |
| [JSON Render](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/json-render) | `/generative-ui/json-render` | 🚫 Not available for Vue | The page's entire frontend is React glue for @json-render/react; it publishes no Vue path. Not in the Vue sidebar. Doc shows React code only — built on the Vue equivalent. |
| [Hashbrown](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/hashbrown) | `/generative-ui/hashbrown` | 🚫 Not available for Vue | Hashbrown ships no Vue package (`@hashbrownai/vue` does not exist on npm) and the page publishes only React. Not in the Vue sidebar. Doc shows React code only — built on the Vue equivalent. |
| **Generative UI · Open-Ended** | | | |
| [MCP Apps](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/mcp-apps) | `/generative-ui/mcp-apps` | ✅ Working | Verified with Excalidraw's public MCP App (needs internet). |
| [Open Generative UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/open-generative-ui) | `/generative-ui/open-generative-ui` | ✅ Working | Verified: a sandboxed iframe streams into the chat. Not in the Vue sidebar. Doc shows React code only — built on the Vue equivalent. |
| **Generative UI · Controlled** | | | |
| [Tool Rendering](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/tool-rendering) | `/generative-ui/tool-rendering` | ❌ Broken | The backend tool reaches the browser as mcp__weather__get_weather, so useRenderTool({ name: "get_weather" }) never matches; the wildcard card renders instead. |
| [Component as tool](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/tool-based) | `/generative-ui/tool-based` | ✅ Working |  |
| [State Rendering](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/state-rendering) | `/generative-ui/state-rendering` | ✅ Working | Added 2026-11-23. Streams `write_document` args into state; see §9.14 |
| **App Control** | | | |
| [Frontend Tools](https://docs.copilotkit.ai/vue/claude-sdk-typescript/frontend-tools) | `/frontend-tools` | ✅ Working |  |
| **Shared State** | | | |
| [Shared State](https://docs.copilotkit.ai/vue/claude-sdk-typescript/shared-state) | `/shared-state` | ❌ Broken | set_notes runs, but its call is named mcp__notes__set_notes and the state write-back only accepts set_notes — no STATE_SNAPSHOT, the notes list stays empty. setState from the UI works. |
| [Render agent state in your app](https://docs.copilotkit.ai/vue/claude-sdk-typescript/shared-state/rendering-in-app) | `/shared-state/rendering-in-app` | ✅ Working | Verified: the agent's ag_ui_update_state rewrites the canvas title and items. |
| [Agent Read-Only Context](https://docs.copilotkit.ai/vue/claude-sdk-typescript/shared-state/agent-readonly) | `/shared-state/agent-readonly` | ✅ Working |  |
| **Human In The Loop** | | | |
| [HITL Overview](https://docs.copilotkit.ai/vue/claude-sdk-typescript/human-in-the-loop) | `/human-in-the-loop` | ✅ Working |  |
| [Governed Action Approval UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/human-in-the-loop/governed-actions) | `/human-in-the-loop/governed-actions` | ⚠️ Partial | The useHumanInTheLoop card works end to end. The page's useInterrupt panel never fires with ClaudeAgentAdapter (no runtime interrupts). |
| **Built-in Agent** | | | |
| [Built-in Agent](https://docs.copilotkit.ai/vue/built-in-agent) | `/built-in-agent` | 🚫 Not available for Vue | None of these pages exist under /vue/claude-sdk-typescript (all 404). They belong to the BuiltInAgent backend, not the Claude Agent SDK. |
| **Runtime** | | | |
| [Copilot Runtime](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/copilot-runtime) | `/backend/copilot-runtime` | ✅ Working |  |
| [Runtime HTTP endpoints](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/runtime-endpoints) | `/backend/runtime-endpoints` | ✅ Working |  |
| [Use any model router](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/custom-agent) | `/backend/custom-agent` | ✅ Working | Verified with OPENAI_API_KEY and the page's model id. |
| [AgentRunner and persistence](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/agent-runner) | `/backend/agent-runner` | ✅ Working |  |
| [Connect AG-UI agents](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/ag-ui) | `/backend/ag-ui` | ✅ Working |  |
| [Authentication](https://docs.copilotkit.ai/vue/claude-sdk-typescript/auth) | `/auth` | ✅ Working | Not in the Vue sidebar. Doc shows React code only — built on the Vue equivalent. |
| **SubAgents** | | | |
| [SubAgents](https://docs.copilotkit.ai/vue/claude-sdk-typescript/multi-agent/subagents) | `/multi-agent/subagents` | ✅ Working | Fixed 2026-11-23: delegation write-back now matches the prefixed tool name (§9.16) |

**Items from the requested list with no route:**

| Requested item | Result |
|---|---|
| Generative UI → *Declarative*, *Open-Ended* | Sidebar group labels, not pages (`/generative-ui/declarative`, `/open-ended` → 404). Their child pages are all covered. |
| Built-in agent → Server Tools, MCP servers, Advanced Configuration, Model Selection, OpenAI / Anthropic / Google | 404 under `/vue/claude-sdk-typescript` — see `/built-in-agent`. |
| "Use any model router" | Lives at `/backend/custom-agent` (the sidebar's label for that URL). |
| "Adopt from A2UI" | Lives at `/generative-ui/components/from-a2ui`. |

## 9. Known issues / doc-vs-implementation discrepancies

1. **`mcp__` prefixes break name-matched tool features** (Tool Rendering, Shared State, SubAgents). `ClaudeAgentAdapter` emits backend MCP tools as `mcp__<server>__<tool>`. The [Tool Call Rendering](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/tool-rendering) page's `useRenderTool({ name: "get_weather" })` therefore never matches, and the repo's state write-backs (carried over from the React sibling, which hit the same three failures) only accept bare names. Left as-is.
2. **Backend tools have no published bridge.** The Tool Rendering and Shared State pages call `buildBackendToolServer(...)`, which depends on `executeTool`, `zodShapeFromJsonSchema` and `normalizeClaudeAgentSdkModel` — none defined on any page. `backend/src/agents/*-mcp-server.ts` are repo-authored bridges built from the Claude Agent SDK's own `createSdkMcpServer` + `tool()`.
3. **Tool Rendering's own schema mismatch.** The renderer declares `{ city }` while the page's `GET_WEATHER_TOOL` takes `{ location }`.
4. **Fixed Schema A2UI has no Vue catalog API.** The [page](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/a2ui/fixed-schema) is React-only (`createCatalog` from `@copilotkit/a2ui-renderer`). `@copilotkit/vue` 1.87.0 publishes only `vueBasicCatalog`; the surface fails with *"Catalog not found: copilotkit://flight-fixed-catalog"*.
5. **Surfaces: the page target never fills.** The agent's `render_ui` targets `featured` correctly (SSE shows the `ACTIVITY_SNAPSHOT`), but Vue's `GenerativeUISurface id="featured"` keeps its default content.
6. **State and actions: the catalog is too small for the model.** The page's catalog has only `ProductCard`; the model wraps cards in a `Row` that the catalog lacks, so nothing renders.
7. **Anthropic credit on the build machine.** During QA, every sub-agent Messages API call (`subagents-mcp-server.ts`) returned *"Your credit balance is too low"* while the main Agent SDK calls kept working. Recheck SubAgents after topping up.
8. **Doc samples that fail `vue-tsc` against 1.87.0** (runtime behaviour unaffected; each call site is widened with `as never` and commented):
   - Slots' inline `:labels="{ … }"` — the prop is typed with the default strings as literal types.
   - Catalogs' `exportA2UICatalog(shopUI)` — the Vue `createGenerativeUI` result isn't assignable to its parameter.
   - Tool Rendering's `WeatherToolCard` and Governed Actions' `GovernedActionCard` as `render:` — the render type expects a component declaring *every* render prop (`name`, `toolCallId`, …).
   - Governed Actions' `slotProps.value?.interrupt?.metadata` — `metadata` isn't on the interrupt type.
9. **Governed Actions depends on an agent named `default`.** The page's `useInterrupt({ renderInChat: false })` throws *"Agent 'default' not found"* when agents are named. Scoping the tree with `CopilotChatConfigurationProvider agent-id` (the Headless UI page's pattern) fixes the lookup; the interrupt path itself never fires with this adapter.
10. **React-only pages served under the Vue URL:** Inspector, A2UI (+ Fixed/Dynamic), JSON Render, Hashbrown, Open Generative UI, Authentication, SubAgents (frontend). Inspector, A2UI Dynamic, Open Gen UI and Auth have direct Vue equivalents and work; JSON Render has only React glue and Hashbrown has no Vue package, so both are *Not available*.
11. **Most requested pages are not in the Vue sidebar.** All Declarative pages, A2UI, JSON Render, Hashbrown, Open Generative UI and Authentication resolve but are absent from the Vue + Claude SDK sidebar (snapshot: `doc-snapshot/sidebar.txt`).
12. **Model ids from the docs.** The Quickstart's BuiltInAgent and the model-router page use `gpt-6-luna`; the model router ran with it during QA.
13. **Harness isolation (not doc code).** Without `settingSources: []` and `strictMcpConfig: true`, the Agent SDK subprocess loads the developer's filesystem settings — including this repo's `CLAUDE.md` into every agent prompt — and the logged-in account's claude.ai MCP connectors. A demo asked to "show my open tickets" was observed trying the developer's real Jira (blocked by `permissionMode: "dontAsk"`). `agent-server.ts` now sets both options. The React sibling repo likely has the same exposure.
14. **State Rendering streams from AG-UI events, not raw Anthropic deltas.** The [State Rendering](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/state-rendering) page's `emitStreamingDocumentState` reads `content_block_start` / `input_json_delta` straight from the Anthropic stream. Here `ClaudeAgentAdapter` owns that stream, so `backend/src/agents/state-rendering-backend.ts` keeps the doc's `WRITE_DOCUMENT_TOOL_SCHEMA` and `partialJsonStringProperty` and runs the same mapping on the adapter's `TOOL_CALL_START` / `TOOL_CALL_ARGS` events (via the registry's `createStateStream` hook in `agent-server.ts`). Two other gaps: the doc's backend writes `document` but its `ResearchProgress.vue` reads `draft` / `status` / `completed` / `total`, so the bridge writes all of them; and the adapter re-sends the previous run's input state right after `RUN_STARTED`, so the bridge resets the panel on that snapshot too.
15. **`@copilotkit/vue` 1.88.0 regressions (2026-11-23 re-record).** The frontend was bumped from 1.87.0 to ^1.88.0 while `@copilotkit/runtime` stays on 1.87.0. (a) [Slots](https://docs.copilotkit.ai/vue/claude-sdk-typescript/custom-look-and-feel/slots): with `message-view` → `assistant-message` overridden, the assistant reply renders as an empty box and the `toolbar-items` badge never appears, though the `chat-slots` agent answers in ~9s when called directly. (b) Components pages: the `render_ui` surface (`.a2ui-surface`) now renders next to an assistant message with no text, so the autorecorder judges these pages on the surface rather than on reply text.
16. **SubAgents' state write-back missed the `mcp__` prefix.** `applyDelegationResult` matched the bare tool name, but the adapter reports `mcp__subagents__research_agent`, so `state.delegations` never filled. Fixed by stripping the prefix (`backend/src/agents/subagents-mcp-server.ts`). Also, a simple request like "write a paragraph" is answered by the supervisor without delegating, so the recording prompt asks for the research → write → critique pipeline.

## 10. Troubleshooting

Adapted from the docs' [Common Copilot Issues](https://docs.copilotkit.ai/vue/claude-sdk-typescript/troubleshooting/common-issues) and the Quickstart's troubleshooting block.

| Symptom | Fix |
|---|---|
| Chat renders unstyled | `@copilotkit/vue/styles.css` must be imported once (it is, in `frontend/src/main.ts`). |
| No reply / network error | Check `/harness/health` or the Connection check. `curl http://localhost:8200/api/copilotkit/info` should list the agents. |
| `EADDRINUSE` on 8200 or `Port 5173 is already in use` | Another app owns the port — set `PORT` and `VITE_RUNTIME_ORIGIN` / `VITE_PORT` (§5). |
| CORS errors on the Quickstart demo | It calls the runtime cross-origin by design; keep `cors: true` in `runtime-server.ts`. |
| `Agent 'X' not found after runtime sync` | The `agent-id` isn't registered on that runtime base path (`backend/src/agents/registry.ts` + `runtime-server.ts`), or a composable defaulted to `default` — scope it with `CopilotChatConfigurationProvider agent-id`. |
| Tools don't show up | Backend tools must be in the agent's `mcpServers` **and** `allowedTools` (`dontAsk` silently denies the rest). Frontend tools reach the model through the adapter's own `ag_ui` server. |
| Threads list empty / 403 on `/threads` | Needs `CPK_INTELLIGENCE_API_KEY`; the main runtime has no `identifyUser`, so its `/threads` correctly returns 403. |
| "credit balance is too low" in the backend log | Anthropic billing on the key in `backend/.env`. |
| A demo misbehaves only after editing | Rerun `cd autorecorder && npm run doctor` — highlight ranges may have drifted. |

## 11. Project structure

```
.
├── CLAUDE.md                      build instructions (verbatim copy, shared across framework repos)
├── .env.example
├── backend/
│   └── src/
│       ├── agent-server.ts        Claude Agent SDK → AG-UI, one adapter per agent id (:8000)
│       ├── runtime-server.ts      Copilot Runtime, one Node listener per base path (:8200)
│       └── agents/
│           ├── registry.ts        agent ids, prompts, backend tool servers
│           └── *-mcp-server.ts    repo-authored backend tool bridges (weather, flights, notes, sub-agents)
├── frontend/
│   ├── vite.config.ts             dev proxy /api → runtime, /agent → agent server
│   └── src/
│       ├── main.ts                styles + chart/map plugins
│       ├── router.ts              notes route + /demo-chat route per nav entry
│       ├── lib/nav-config.ts      single source of truth: nav, statuses, try-it, sources
│       ├── components/            shell (sidebar, headers, panels, source viewer, health)
│       └── pages/<doc-path>/      Demo.vue (+ the doc's components) per route
├── autorecorder/                  Playwright screen-recording suite (see its README / ADAPT.md)
└── doc-snapshot/                  Step 0 output: page markdown, sidebar, probe manifest
```

### Autorecorder

```bash
cd autorecorder && npm install && npx playwright install chromium
npm run doctor            # config sanity (passes)
npm run nav:check         # pages.config ↔ nav (passes)
npm run doctor:online     # + live demo/doc/selector probes (passes)
npm run record -- --quickstart        # one page  (FRONTEND_URL=… if not on :5173)
npm run record:each                   # all 38 pages, one process each
```

`config/pages.config.ts` is generated from the nav and the `[!code highlight:N]` markers in each demo. The Quickstart recording was verified `[PASS]` (`videos/CLAUDESDK-TS-vue-01-Quickstart.webm`). Pages marked Broken above will record `[FAIL]` by design — each handler checks the feature and names the cause.

## 12. References

**Getting Started** — [Quickstart](https://docs.copilotkit.ai/vue/claude-sdk-typescript/quickstart)
**Basics** — [Prebuilt Components](https://docs.copilotkit.ai/vue/claude-sdk-typescript/prebuilt-components)
**Custom Look and Feel** — [Slots](https://docs.copilotkit.ai/vue/claude-sdk-typescript/custom-look-and-feel/slots) · [Fully Headless UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/custom-look-and-feel/headless-ui) · [Programmatic Control](https://docs.copilotkit.ai/vue/claude-sdk-typescript/programmatic-control) · [Inspector](https://docs.copilotkit.ai/vue/claude-sdk-typescript/inspector)
**Threads** — [Threads Drawer](https://docs.copilotkit.ai/vue/claude-sdk-typescript/prebuilt-components/copilot-threads-drawer) · [Headless Threads](https://docs.copilotkit.ai/vue/claude-sdk-typescript/headless-threads) · [Thread & History Lifecycle](https://docs.copilotkit.ai/vue/claude-sdk-typescript/threads-lifecycle)
**Generative UI · Declarative** — [Components and surfaces](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components) · [Surfaces](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/surfaces) · [Catalogs](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/catalogs) · [Standard Catalog](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/standard-catalog) · [State and actions](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/state-and-actions) · [Theming](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/theming) · [Transports](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/transports) · [Markdown Mode](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/markdown-mode) · [Adopt from A2UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/components/from-a2ui) · [A2UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/a2ui) · [Fixed Schema](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/a2ui/fixed-schema) · [Dynamic Schema](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/a2ui/dynamic-schema) · [JSON Render](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/json-render) · [Hashbrown](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/hashbrown)
**Generative UI · Open-Ended** — [MCP Apps](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/mcp-apps) · [Open Generative UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/open-generative-ui)
**Generative UI · Controlled** — [Tool Rendering](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/tool-rendering) · [Component as tool](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/tool-based) · [State Rendering](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/state-rendering)
**App Control** — [Frontend Tools](https://docs.copilotkit.ai/vue/claude-sdk-typescript/frontend-tools)
**Shared State** — [Shared State](https://docs.copilotkit.ai/vue/claude-sdk-typescript/shared-state) · [Render agent state in your app](https://docs.copilotkit.ai/vue/claude-sdk-typescript/shared-state/rendering-in-app) · [Agent Read-Only Context](https://docs.copilotkit.ai/vue/claude-sdk-typescript/shared-state/agent-readonly)
**Human In The Loop** — [HITL Overview](https://docs.copilotkit.ai/vue/claude-sdk-typescript/human-in-the-loop) · [Governed Action Approval UI](https://docs.copilotkit.ai/vue/claude-sdk-typescript/human-in-the-loop/governed-actions)
**Built-in Agent** — [Built-in Agent (Vue)](https://docs.copilotkit.ai/vue/built-in-agent) · sub-pages 404 under this framework
**Runtime** — [Copilot Runtime](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/copilot-runtime) · [Runtime HTTP endpoints](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/runtime-endpoints) · [Use any model router](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/custom-agent) · [AgentRunner and persistence](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/agent-runner) · [Connect AG-UI agents](https://docs.copilotkit.ai/vue/claude-sdk-typescript/backend/ag-ui) · [Authentication](https://docs.copilotkit.ai/vue/claude-sdk-typescript/auth)
**SubAgents** — [Sub-Agents](https://docs.copilotkit.ai/vue/claude-sdk-typescript/multi-agent/subagents)
**Troubleshooting** — [Common Copilot Issues](https://docs.copilotkit.ai/vue/claude-sdk-typescript/troubleshooting/common-issues)
