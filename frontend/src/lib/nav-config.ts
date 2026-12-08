/**
 * The nav, the route headers, the notes pages, the status table and the
 * autorecorder's nav check all read from here, so a doc page and its
 * implementation status are described exactly once.
 *
 * Paths mirror the doc URLs under docs.copilotkit.ai/vue/claude-sdk-typescript.
 * `agentId` is the id in backend/src/agents/registry.ts (also the agent
 * server path); `runtimePath` is the Copilot Runtime base path the demo's
 * provider points at.
 *
 * Plain data, no imports — `autorecorder/config/nav-check.ts` imports this file
 * directly from Node.
 */

export const DOCS_ROOT = "https://docs.copilotkit.ai/vue/claude-sdk-typescript";

export type RouteStatus = "working" | "partial" | "broken" | "reference" | "not-available";

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: "Working",
  partial: "Partial",
  broken: "Broken",
  reference: "Reference",
  "not-available": "Not available for Vue",
};

export const STATUS_EMOJI: Record<RouteStatus, string> = {
  working: "✅",
  partial: "⚠️",
  broken: "❌",
  reference: "📘",
  "not-available": "🚫",
};

export interface TryIt {
  prompts: string[];
  expect: string;
  fail?: string;
}

export interface RouteMeta {
  path: string;
  title: string;
  /** Path under DOCS_ROOT, or an absolute URL. */
  docPath: string;
  summary: string;
  status: RouteStatus;
  statusNote?: string;
  /** Page resolves on the docs site but is not in the Vue sidebar. */
  offNav?: boolean;
  /** The doc page only publishes React (or no frontend) code. */
  reactOnlyDoc?: boolean;
  hasDemo?: boolean;
  agentId?: string;
  runtimePath?: string;
  tryIt?: TryIt;
  /** Repo-relative files shown in the notes page's source panel. */
  sources?: string[];
  /** Extra notes, rendered as trusted HTML (repo-authored only). */
  notes?: { title: string; tone?: "info" | "warn" | "success"; html: string }[];
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

const P = (route: string, ...files: string[]) => [
  `frontend/src/pages${route}/Demo.vue`,
  ...files,
];

export const NAV: NavGroup[] = [
  {
    title: "Getting Started",
    routes: [
      {
        path: "/",
        title: "Introduction",
        docPath: "",
        summary: "What this harness covers and how its three processes fit together.",
        status: "reference",
      },
      {
        path: "/quickstart",
        title: "Quickstart",
        docPath: "quickstart",
        summary:
          "A Vite + Vue app, a standalone Copilot Runtime on its own port with `cors: true`, and `CopilotChat` under `CopilotKitProvider` — wired to a Claude Agent SDK agent instead of the page's BuiltInAgent.",
        status: "working",
        hasDemo: true,
        agentId: "claude_agent",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Tell me in one sentence what this app can do.", "Can you tell me a joke?"],
          expect: "Tokens stream into the chat and the reply renders as markdown.",
          fail: "A red error toast or no reply — check the connection panel below; it names which process is down.",
        },
        sources: P("/quickstart", "frontend/src/main.ts", "backend/src/runtime-server.ts", "backend/src/agent-server.ts"),
        notes: [
          {
            title: "Doc's BuiltInAgent replaced with the Claude Agent SDK",
            tone: "info",
            html: "The Vue Quickstart registers <code>new BuiltInAgent({ model: \"openai:gpt-6-luna\" })</code> as <code>default</code>. Its own callout says an existing agent should be wired through the framework's runtime path instead, so the runtime here registers an <code>HttpAgent</code> per Claude agent (port 8000) and the chat names <code>agent-id=\"claude_agent\"</code>.",
          },
        ],
      },
    ],
  },
  {
    title: "Basics",
    routes: [
      {
        path: "/prebuilt-components",
        title: "Prebuilt Components",
        docPath: "prebuilt-components",
        summary:
          "`CopilotChat`, `CopilotSidebar` and `CopilotPopup` side by side in tabs, with starter suggestions from `useConfigureSuggestions`.",
        status: "working",
        hasDemo: true,
        agentId: "prebuilt-components",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Write me a haiku about Vue.", "Click a suggestion pill"],
          expect: "Each tab mounts its surface; the sidebar docks, the popup floats behind a launcher, and all three stream replies from the same agent.",
          fail: "A tab renders empty or unstyled (missing `@copilotkit/vue/styles.css`), or suggestions never appear.",
        },
        sources: P("/prebuilt-components", "frontend/src/pages/prebuilt-components/Suggestions.vue"),
      },
    ],
  },
  {
    title: "Custom Look and Feel",
    routes: [
      {
        path: "/custom-look-and-feel/slots",
        title: "Slots",
        docPath: "custom-look-and-feel/slots",
        summary:
          "Named and scoped Vue slots: a custom `welcome-screen`, a `message-view` → `assistant-message` → `toolbar-items` drill-down, a `disclaimer` slot and `labels`.",
        status: "broken",
        statusNote: "Since @copilotkit/vue 1.88.0 the overridden message-view renders the assistant reply as an empty box; the agent itself answers in ~9s (README §9.15).",
        hasDemo: true,
        agentId: "chat-slots",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Click “Show my open tickets” on the welcome card", "Explain Vue slots in two sentences."],
          expect: "The custom welcome card submits through the chat; every assistant reply carries a “Reviewed” badge and a “Copy response” button; the disclaimer reads “Responses may be inaccurate.”",
          fail: "The default welcome screen or toolbar appears — the slot was not picked up.",
        },
        sources: P("/custom-look-and-feel/slots"),
      },
      {
        path: "/custom-look-and-feel/headless-ui",
        title: "Fully Headless UI",
        docPath: "custom-look-and-feel/headless-ui",
        summary:
          "Two headless surfaces: the minimal `useAgent` + `useCopilotKit` text chat, and the complete example that keeps `CopilotChatMessageView` inside custom bubbles.",
        status: "working",
        hasDemo: true,
        agentId: "headless-ui",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Hello! What are you?"],
          expect: "The user message appears in the custom list, “Thinking…” shows while running, then the reply appears in both panes (they share one agent).",
          fail: "Nothing appears after Send — `runAgent` failed; check the console.",
        },
        sources: P(
          "/custom-look-and-feel/headless-ui",
          "frontend/src/pages/custom-look-and-feel/headless-ui/HeadlessChat.vue",
          "frontend/src/pages/custom-look-and-feel/headless-ui/RenderedMessages.vue",
        ),
      },
      {
        path: "/programmatic-control",
        title: "Programmatic Control",
        docPath: "programmatic-control",
        summary:
          "A Run/Stop button pair that drives `copilotkit.runAgent({ agent })` with no composer, plus an `agent.subscribe` log of lifecycle events.",
        status: "working",
        hasDemo: true,
        agentId: "programmatic-control",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Press “Run agent”"],
          expect: "The log shows `started` then `done`, and a summary appears in the transcript; Stop is enabled only while running.",
          fail: "The log stays empty — the subscriber never attached, or the run failed (`onRunFailed` logs it).",
        },
        sources: P("/programmatic-control", "frontend/src/pages/programmatic-control/AgentTrigger.vue"),
      },
      {
        path: "/inspector",
        title: "Inspector",
        docPath: "inspector",
        summary:
          "The CopilotKit Inspector overlay in a Vue dev build, with the documented `:enable-inspector` switch.",
        status: "working",
        reactOnlyDoc: true,
        hasDemo: true,
        agentId: "inspector",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Open the Inspector button in the corner, then send: “Hi!”"],
          expect: "Agents → Agent lists `inspector`; AG-UI Events shows events streaming while the reply arrives. Toggling the switch off removes the launcher.",
          fail: "No Inspector launcher in dev — the overlay never mounted.",
        },
        sources: P("/inspector"),
        notes: [
          {
            title: "Doc code is React; the Vue prop is named in prose",
            tone: "info",
            html: "The page's only code sample is a React <code>&lt;CopilotKit enableInspector={false}&gt;</code>. Its prose says “Vue uses the template prop <code>:enable-inspector=\"false\"</code>”, which is what this demo toggles.",
          },
        ],
      },
    ],
  },
  {
    title: "Threads",
    routes: [
      {
        path: "/prebuilt-components/copilot-threads-drawer",
        title: "Threads Drawer",
        docPath: "prebuilt-components/copilot-threads-drawer",
        summary:
          "`CopilotThreadsDrawer` beside `CopilotChat` inside one `CopilotChatConfigurationProvider`, plus the doc's own “New conversation” button.",
        status: "working",
        statusNote: "Verified with CPK_INTELLIGENCE_API_KEY: the drawer lists, auto-names and switches threads. It was not locked even without a license key.",
        hasDemo: true,
        agentId: "threads-drawer",
        runtimePath: "/api/copilotkit-threads",
        tryIt: {
          prompts: ["Send “Remember the word pineapple.”", "Click “New conversation”, then the earlier row"],
          expect: "With Intelligence + a license: the thread appears in the drawer and selecting it replays the history.",
          fail: "The drawer shows its locked “Upgrade” view — `/info` reports `licenseStatus` other than `valid`.",
        },
        sources: P(
          "/prebuilt-components/copilot-threads-drawer",
          "frontend/src/pages/prebuilt-components/copilot-threads-drawer/NewConversationButton.vue",
        ),
      },
      {
        path: "/headless-threads",
        title: "Headless Threads",
        docPath: "headless-threads",
        summary:
          "A hand-built thread sidebar over `useThreads`: list, switch (`setActiveThreadId`), rename, archive, delete and paginate.",
        status: "working",
        statusNote: "Needs CPK_INTELLIGENCE_API_KEY; verified rows appear after the first run.",
        hasDemo: true,
        agentId: "headless-threads",
        runtimePath: "/api/copilotkit-threads",
        tryIt: {
          prompts: ["Send “My favourite colour is teal.”", "Rename the new row, then switch away and back"],
          expect: "A row appears after the first run; rename/archive/delete update the list in realtime; clicking a row replays its messages.",
          fail: "The list never fills — the runtime is not in Intelligence mode (no CPK_INTELLIGENCE_API_KEY).",
        },
        sources: P("/headless-threads", "frontend/src/pages/headless-threads/ThreadSidebar.vue"),
      },
      {
        path: "/threads-lifecycle",
        title: "Thread & History Lifecycle",
        docPath: "threads-lifecycle",
        summary:
          "Minting, explicit `threadId`, `setActiveThreadId(…, { explicit })`, `startNewThread()` and manual hydration with `setMessages`, with the live threadId on screen.",
        status: "working",
        statusNote: "Needs CPK_INTELLIGENCE_API_KEY for server-side replay; verified New chat → Open conversation replays.",
        hasDemo: true,
        agentId: "threads-lifecycle",
        runtimePath: "/api/copilotkit-threads",
        tryIt: {
          prompts: ["Send a message, click “New chat”, then “Open conversation”"],
          expect: "“New chat” mints a new threadId and clears the view; “Open conversation” restores the previous id and replays its history from Intelligence.",
          fail: "The threadId never changes, or replay returns nothing (no server-side store).",
        },
        sources: P(
          "/threads-lifecycle",
          "frontend/src/pages/threads-lifecycle/ThreadControls.vue",
          "frontend/src/pages/threads-lifecycle/RestoreHistory.vue",
        ),
      },
    ],
  },
  {
    title: "Generative UI · Declarative",
    routes: [
      {
        // CHANGED (2026-12-08, owner's request): the React docs page (React sidebar) carries the Vue tab;
        // rebuilt from that tab as its own Vite app, frontend-genui/ (:5191), with the page's own
        // server.ts runtime (BuiltInAgent + TanStack AI, :8552). The demo route forwards there.
        path: "/generative-ui/components",
        offNav: true,
        title: "Components and surfaces",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components",
        summary:
          "The Vue tab's setup, verbatim in its own app: `:generativeUI=\"{ ui: standardUI }\"` on the provider, the chart and map plugins, and the page's BuiltInAgent runtime (TanStack AI, gpt-6-luna).",
        status: "broken",
        statusNote: "Every run fails in the page's server.ts: chat() is called without a threadId (\"chat() needs a threadId\", @tanstack/ai 1.11.0), so no reply and no table (FINDINGS.md #3).",
        hasDemo: true,
        tryIt: {
          prompts: ["Compare the Starter, Team, and Enterprise plans in a table"],
          expect: "A rendered table (not markdown) appears in the chat, built from standard-catalog components.",
          fail: "A plain-text or markdown table — the agent never called `render_ui`.",
        },
        sources: P(
          "/generative-ui/components",
          "frontend-genui/src/main.ts",
          "frontend-genui/src/App.vue",
          "frontend-genui/server.ts",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/surfaces",
        offNav: true,
        title: "Surfaces",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/surfaces",
        summary:
          "A page target: `GenerativeUISurface id=\"featured\"` with a description, a component allow-list, and an error-boundary fallback on the provider.",
        status: "broken",
        statusNote: "The agent calls render_ui with target \"featured\" (seen in the SSE: ACTIVITY_SNAPSHOT, catalog acme/shop@1), but the Vue GenerativeUISurface never swaps in the surface.",
        hasDemo: true,
        agentId: "gen-ui-surfaces",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show the featured products on the home page."],
          expect: "The Featured Products row on the page (not the chat) is replaced by a ProductGrid of ProductCards.",
          fail: "Cards render in the chat instead of the page target.",
        },
        sources: P(
          "/generative-ui/components/surfaces",
          "frontend/src/pages/generative-ui/components/_shared/components/FeaturedProducts.vue",
          "frontend/src/pages/generative-ui/components/_shared/components/ProductRecommendations.vue",
          "frontend/src/pages/generative-ui/components/_shared/ShopProvider.vue",
          "frontend/src/pages/generative-ui/components/_shared/components/RetryFallback.vue",
          "frontend/src/pages/generative-ui/components/_shared/components/ProductRow.vue",
          "frontend/src/pages/generative-ui/components/_shared/product.ts",
          "frontend/src/pages/generative-ui/components/_shared/ProductsContext.vue",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/catalogs",
        offNav: true,
        title: "Catalogs",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/catalogs",
        summary:
          "A custom `createGenerativeUI` catalog (`acme/shop@1`: ProductGrid + ProductCard) extended with `standardUI`, and the exported A2UI catalog JSON.",
        status: "working",
        hasDemo: true,
        agentId: "gen-ui-catalogs",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show me three products as a product grid."],
          expect: "Our own Vue ProductCard components render in the chat inside a ProductGrid.",
          fail: "Standard-catalog cards or plain text instead of the custom components.",
        },
        sources: P(
          "/generative-ui/components/catalogs",
          "frontend/src/pages/generative-ui/components/_shared/shop-ui.ts",
          "frontend/src/pages/generative-ui/components/_shared/components/ProductGrid.vue",
          "frontend/src/pages/generative-ui/components/_shared/components/ProductCard.vue",
          "frontend/src/pages/generative-ui/components/catalogs/app-ui.ts",
          "frontend/src/pages/generative-ui/components/catalogs/export-catalog.ts",
          "frontend/src/pages/generative-ui/components/catalogs/panel-ui.ts",
          "frontend/src/pages/generative-ui/components/catalogs/typed-component.ts",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/standard-catalog",
        offNav: true,
        title: "Standard Catalog",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/standard-catalog",
        summary:
          "`standardUI` extended with an override (`Card` → our `MyCard`) and with `Map`, `Video` and `HtmlView` dropped via `standardUI.omit`.",
        status: "working",
        hasDemo: true,
        agentId: "gen-ui-standard-catalog",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show a card summarizing today's weather in Paris with a short list of tips."],
          expect: "The card renders with our rounded, shadowed `MyCard` chrome instead of the default Card.",
          fail: "The default standard Card styling appears — the override did not apply.",
        },
        sources: P(
          "/generative-ui/components/standard-catalog",
          "frontend/src/pages/generative-ui/components/standard-catalog/StandardProvider.vue",
          "frontend/src/pages/generative-ui/components/standard-catalog/extend-ui.ts",
          "frontend/src/pages/generative-ui/components/standard-catalog/omit-ui.ts",
          "frontend/src/pages/generative-ui/components/standard-catalog/override-ui.ts",
          "frontend/src/pages/generative-ui/components/standard-catalog/MyCard.vue",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/state-and-actions",
        offNav: true,
        title: "State and actions",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/state-and-actions",
        summary:
          "Live app state bound into components (`state` + `bind` + `useGenerativeUIState`) and a click that runs app code (`functions` + `useGenerativeUIFunction`).",
        status: "broken",
        statusNote: "The page's catalog defines only ProductCard (no standardUI). The agent composes a Row around the cards, which is not in the catalog, so nothing renders and Add to cart is never reachable.",
        hasDemo: true,
        agentId: "gen-ui-state-actions",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show me the keyboard and the mouse as product cards.", "Click “Add to cart” on a card"],
          expect: "The page's cart counter increases and the card's “in cart” count updates from bound state.",
          fail: "The button is missing (no `onAddToCart`) or the cart never changes.",
        },
        sources: P(
          "/generative-ui/components/state-and-actions",
          "frontend/src/pages/generative-ui/components/state-and-actions/shop-ui.ts",
          "frontend/src/pages/generative-ui/components/state-and-actions/CartState.vue",
          "frontend/src/pages/generative-ui/components/state-and-actions/CartActions.vue",
          "frontend/src/pages/generative-ui/components/state-and-actions/ProductCard.vue",
          "frontend/src/pages/generative-ui/components/state-and-actions/CheckoutForm.vue",
          "frontend/src/pages/generative-ui/components/state-and-actions/cart-store.ts",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/theming",
        offNav: true,
        title: "Theming",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/theming",
        summary: "A `GenerativeUITheme` (accent, font, radius, per-mode colors) passed on the provider.",
        status: "working",
        hasDemo: true,
        agentId: "gen-ui-theming",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show a form to sign up for our newsletter with a submit button."],
          expect: "The generated surface uses the amber accent (#d97706) and 10px radius.",
          fail: "Default blue accent — the theme variables did not apply.",
        },
        sources: P(
          "/generative-ui/components/theming",
          "frontend/src/pages/generative-ui/components/theming/ThemedProvider.vue",
          "frontend/src/pages/generative-ui/components/theming/theme.ts",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/transports",
        offNav: true,
        title: "Transports",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/transports",
        summary: "The tool transport and the markdown transport, switchable live, with the `agentIds` limit.",
        status: "working",
        hasDemo: true,
        agentId: "gen-ui-transports",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show a slider to pick a number of seats from 1 to 50."],
          expect: "Tool mode: a `render_ui` tool call draws the slider. Markdown mode: the slider arrives as an ```a2ui fence in the reply and renders inline.",
          fail: "Raw JSON or a fenced code block shows instead of UI.",
        },
        sources: P(
          "/generative-ui/components/transports",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/markdown-mode",
        offNav: true,
        title: "Markdown Mode",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/markdown-mode",
        summary: "`transport: 'markdown'` — the agent writes ```a2ui blocks inside its text reply and they render where they appear.",
        status: "working",
        hasDemo: true,
        agentId: "gen-ui-markdown",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Give me a plan estimator with a seats slider."],
          expect: "Prose, then an interactive slider surface inline, then more prose.",
          fail: "The ```a2ui fence prints as a code block.",
        },
        sources: P(
          "/generative-ui/components/markdown-mode",
          "frontend/src/pages/generative-ui/components/markdown-mode/App.vue",
        ),
      },
      {
        // CHANGED (2026-12-08, owner's request): rebuilt from the React docs page's Vue tab (React sidebar).
        path: "/generative-ui/components/from-a2ui",
        offNav: true,
        title: "Adopt from A2UI",
        docPath: "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/from-a2ui",
        summary:
          "The page's “after” state: a custom A2UI catalog (Airport, Arrow) converted to `createGenerativeUI` extending `standardUI`, no runtime `a2ui` option.",
        status: "working",
        hasDemo: true,
        agentId: "gen-ui-from-a2ui",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show the route from SFO to JFK with the airports and an arrow."],
          expect: "Two Airport components with an Arrow between them render in the chat.",
          fail: "Text only — the custom components were not offered to the agent.",
        },
        sources: P(
          "/generative-ui/components/from-a2ui",
          "frontend/src/pages/generative-ui/components/from-a2ui/app-ui.ts",
          "frontend/src/pages/generative-ui/components/from-a2ui/Airport.vue",
          "frontend/src/pages/generative-ui/components/from-a2ui/Arrow.vue",
        ),
      },
      {
        path: "/generative-ui/a2ui",
        offNav: true,
        title: "A2UI",
        docPath: "generative-ui/a2ui",
        summary: "Overview of the two A2UI approaches; the live examples are the Fixed and Dynamic schema pages.",
        status: "reference",
        reactOnlyDoc: true,
        notes: [
          {
            title: "React-only page",
            tone: "warn",
            html: "This page publishes only React (<code>&lt;CopilotKit a2ui={{ catalog }}&gt;</code>) and Python code. The Vue equivalent is the provider's <code>:a2ui=\"{ catalog: vueBasicCatalog }\"</code> prop, which the two A2UI demos below use.",
          },
        ],
      },
      {
        path: "/generative-ui/a2ui/fixed-schema",
        offNav: true,
        title: "Fixed Schema A2UI",
        docPath: "generative-ui/a2ui/fixed-schema",
        summary:
          "A pre-defined flight-card schema emitted by the backend `display_flight` tool, rendered with a custom Vue A2UI catalog (`createVueComponent`).",
        status: "broken",
        statusNote: "“A2UI render error: Catalog not found: copilotkit://flight-fixed-catalog”. The page builds its catalog with React's createCatalog; @copilotkit/vue 1.87.0 publishes no equivalent.",
        reactOnlyDoc: true,
        hasDemo: true,
        agentId: "a2ui-fixed-schema",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show me a United flight from SFO to JFK for $289."],
          expect: "A flight card with both airports, an arrow, the airline badge, the price and a Book button.",
          fail: "Plain text, or an empty card (catalog component names do not match the schema).",
        },
        sources: P(
          "/generative-ui/a2ui/fixed-schema",
          "backend/src/agents/display-flight-mcp-server.ts",
        ),
      },
      {
        path: "/generative-ui/a2ui/dynamic-schema",
        offNav: true,
        title: "Dynamic Schema A2UI",
        docPath: "generative-ui/a2ui/dynamic-schema",
        summary: "The runtime injects the A2UI tool (`injectA2UITool: true`); the LLM designs the surface and `vueBasicCatalog` renders it.",
        status: "working",
        statusNote: "Verified: the LLM-designed form renders through vueBasicCatalog.",
        reactOnlyDoc: true,
        hasDemo: true,
        agentId: "a2ui-dynamic-schema",
        runtimePath: "/api/copilotkit-a2ui",
        tryIt: {
          prompts: ["Build a contact form with name, email and a submit button."],
          expect: "A form surface with text fields and a button renders in the chat.",
          fail: "JSON in the chat, or nothing — the injected tool was not called.",
        },
        sources: P("/generative-ui/a2ui/dynamic-schema"),
      },
      {
        path: "/generative-ui/json-render",
        title: "JSON Render",
        docPath: "generative-ui/json-render",
        summary: "Bring-your-own renderer with `@json-render/react`.",
        status: "not-available",
        reactOnlyDoc: true,
        offNav: true,
        statusNote: "The page's entire frontend is React glue for @json-render/react; it publishes no Vue path.",
      },
      {
        path: "/generative-ui/hashbrown",
        title: "Hashbrown",
        docPath: "generative-ui/hashbrown",
        summary: "Bring-your-own streaming renderer with `@hashbrownai/react`.",
        status: "not-available",
        reactOnlyDoc: true,
        offNav: true,
        statusNote: "Hashbrown ships no Vue package (`@hashbrownai/vue` does not exist on npm) and the page publishes only React.",
      },
    ],
  },
  {
    title: "Generative UI · Open-Ended",
    routes: [
      {
        path: "/generative-ui/mcp-apps",
        title: "MCP Apps",
        docPath: "generative-ui/mcp-apps",
        summary:
          "A runtime with one `mcpApps.servers` entry (Excalidraw's public MCP App, pinned `serverId`) and a plain `CopilotChat` — the built-in renderer draws the sandboxed iframe.",
        status: "working",
        statusNote: "Verified with Excalidraw's public MCP App (needs internet).",
        hasDemo: true,
        agentId: "mcp-apps",
        runtimePath: "/api/copilotkit-mcp-apps",
        tryIt: {
          prompts: ["Draw a simple flowchart: Idea → Build → Ship on the whiteboard."],
          expect: "An Excalidraw whiteboard iframe renders inline in the chat.",
          fail: "Text only — the agent never called the MCP App's tool, or the server is unreachable.",
        },
        sources: P("/generative-ui/mcp-apps", "backend/src/runtime-server.ts"),
      },
      {
        path: "/generative-ui/open-generative-ui",
        title: "Open Generative UI",
        docPath: "generative-ui/open-generative-ui",
        summary:
          "`openGenerativeUI: { agents: [...] }` on the runtime; the agent streams sandboxed HTML/CSS/JS into the chat; one host sandbox function.",
        status: "working",
        statusNote: "Verified: a sandboxed iframe streams into the chat.",
        reactOnlyDoc: true,
        offNav: true,
        hasDemo: true,
        agentId: "open-gen-ui",
        runtimePath: "/api/copilotkit-ogui",
        tryIt: {
          prompts: ["Build me a simple greeting card."],
          expect: "A sandboxed preview builds live in the chat: styles, then HTML, then scripts.",
          fail: "Nothing renders and no error appears — the model never saw `generateSandboxedUi`.",
        },
        sources: P("/generative-ui/open-generative-ui"),
      },
    ],
  },
  {
    title: "Generative UI · Controlled",
    routes: [
      {
        path: "/generative-ui/tool-rendering",
        title: "Tool Rendering",
        docPath: "generative-ui/tool-rendering",
        summary: "A per-tool `useRenderTool` card for the backend `get_weather` tool, plus `useDefaultRenderTool()` as the wildcard.",
        status: "broken",
        statusNote: "The backend tool reaches the browser as mcp__weather__get_weather, so useRenderTool({ name: \"get_weather\" }) never matches; the wildcard card renders instead.",
        hasDemo: true,
        agentId: "tool-rendering",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["What's the weather in Tokyo?"],
          expect: "“Checking Tokyo” while the tool runs, then a card with the city and the JSON result.",
          fail: "Only the assistant's prose summary — no renderer matched the tool name.",
        },
        sources: P(
          "/generative-ui/tool-rendering", "frontend/src/pages/generative-ui/tool-rendering/AgentExperience.vue",
          "frontend/src/pages/generative-ui/tool-rendering/WeatherToolCard.vue",
          "backend/src/agents/weather-mcp-server.ts",
        ),
      },
      {
        path: "/generative-ui/tool-based",
        title: "Component as tool",
        docPath: "generative-ui/tool-based",
        summary: "`useComponent({ name: 'show_weather', parameters, render: WeatherCard })` — the component is the tool.",
        status: "working",
        hasDemo: true,
        agentId: "gen-ui-tool-based",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show me the weather in Lisbon."],
          expect: "A WeatherCard with city, temperature and condition renders inline in the chat.",
          fail: "The agent describes the weather in prose instead.",
        },
        sources: P("/generative-ui/tool-based", "frontend/src/pages/generative-ui/tool-based/AgentExperience.vue", "frontend/src/pages/generative-ui/tool-based/WeatherCard.vue"),
      },
      {
        path: "/generative-ui/state-rendering",
        title: "State Rendering",
        docPath: "generative-ui/state-rendering",
        summary: "`ResearchProgress` reads `agent.state` (status, progress, draft) via `useAgent`; the backend streams `write_document` arguments into state as `STATE_SNAPSHOT`s.",
        status: "working",
        statusNote: "Verified 2026-11-23: one report streamed in 87 state updates and ended at Draft complete, 3/3. The doc's emitter reads raw Anthropic deltas; here the same mapping runs on the adapter's TOOL_CALL_ARGS events (README §9).",
        hasDemo: true,
        agentId: "researcher",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Write a short report on why Vue's reactivity model is useful."],
          expect: "The status line moves Researching… → Drafting section N of 3… → Draft complete, the bar fills 0/3 → 3/3, and the draft text grows while the tool call streams.",
          fail: "The draft appears all at once after the run (no streaming), or the panel stays on “Idle”.",
        },
        sources: P(
          "/generative-ui/state-rendering",
          "frontend/src/pages/generative-ui/state-rendering/ResearchProgress.vue",
          "backend/src/agents/state-rendering-backend.ts",
        ),
      },
    ],
  },
  {
    title: "App Control",
    routes: [
      {
        path: "/frontend-tools",
        title: "Frontend Tools",
        docPath: "frontend-tools",
        summary: "`useFrontendTool` `filter_incidents`: the handler runs in the browser and filters the page's incident list.",
        status: "working",
        hasDemo: true,
        agentId: "frontend-tools",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Show me only sev1 incidents.", "Reset the filter to all."],
          expect: "“Current filter” changes and the incident list on the left re-filters; the agent confirms.",
          fail: "The agent describes a filter but the list does not change.",
        },
        sources: P("/frontend-tools", "frontend/src/pages/frontend-tools/DashboardAgent.vue"),
      },
    ],
  },
  {
    title: "Shared State",
    routes: [
      {
        path: "/shared-state",
        title: "Shared State",
        docPath: "shared-state",
        summary: "Two-way state: `useAgent` renders agent-written notes; preference buttons call `agent.setState` and steer the next turn.",
        status: "broken",
        statusNote: "set_notes runs, but its call is named mcp__notes__set_notes and the state write-back only accepts set_notes — no STATE_SNAPSHOT, the notes list stays empty. setState from the UI works.",
        hasDemo: true,
        agentId: "shared-state-read-write",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Remember that I prefer TypeScript.", "Click “Prefer concise answers”, then ask: What's Vue?"],
          expect: "A note appears in the notes list; after setting the tone, replies change style.",
          fail: "The agent says it saved a note but the list stays empty — the state write-back never fired.",
        },
        sources: P("/shared-state", "frontend/src/pages/shared-state/SharedWorkspace.vue", "backend/src/agents/set-notes-mcp-server.ts"),
      },
      {
        path: "/shared-state/rendering-in-app",
        title: "Render agent state in your app",
        docPath: "shared-state/rendering-in-app",
        summary: "A canvas in the main view reads `agent.state` (title + checklist) and writes back on click; the chat is just another consumer.",
        status: "working",
        statusNote: "Verified: the agent's ag_ui_update_state rewrites the canvas title and items.",
        hasDemo: true,
        agentId: "shared-state-rendering-in-app",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Rename the project to “Vue launch” and add an item “Write docs”.", "Click an item to toggle it"],
          expect: "The canvas title and checklist update from agent state; clicking toggles `done` locally via setState.",
          fail: "The canvas never changes after the agent replies.",
        },
        sources: P("/shared-state/rendering-in-app", "frontend/src/pages/shared-state/rendering-in-app/Canvas.vue"),
      },
      {
        path: "/shared-state/agent-readonly",
        title: "Agent Read-Only Context",
        docPath: "shared-state/agent-readonly",
        summary: "`useAgentContext({ description: 'Active workspace', value: workspaceId })` — a one-way UI → agent channel.",
        status: "working",
        hasDemo: true,
        agentId: "readonly-context",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Which workspace am I in?", "Switch the workspace select, then ask again"],
          expect: "The agent names the selected workspace each time.",
          fail: "The agent says it doesn't know the workspace.",
        },
        sources: P("/shared-state/agent-readonly", "frontend/src/pages/shared-state/agent-readonly/WorkspaceContext.vue"),
      },
      {
        path: "/shared-state/streaming",
        title: "State Streaming",
        docPath: "shared-state/streaming",
        summary: "`useAgent` (OnStateChanged + OnRunStatusChanged) renders `state.document` while the backend streams `write_document` args as STATE_SNAPSHOTs.",
        status: "working",
        statusNote: "Team doc: working. Not yet filmed from this harness (assignment.json: N/A).",
        hasDemo: true,
        agentId: "writer",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Draft a short document about why Vue's reactivity is useful."],
          expect: "A LIVE badge shows and the document text grows while the agent writes.",
          fail: "The text appears all at once after the run, or stays on “Waiting for a draft…”.",
        },
        sources: P("/shared-state/streaming", "frontend/src/pages/shared-state/streaming/StreamingDocument.vue", "backend/src/agents/state-streaming-backend.ts"),
      },
    ],
  },
  {
    title: "Human In The Loop",
    routes: [
      {
        path: "/human-in-the-loop",
        title: "HITL Overview",
        docPath: "human-in-the-loop",
        summary: "Pattern 1: `useHumanInTheLoop` `schedule_meeting` renders a time picker and resolves the tool call with `respond`.",
        status: "working",
        hasDemo: true,
        agentId: "hitl-in-chat",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Schedule a meeting with Alice from Sales about the Q3 roadmap."],
          expect: "A time-picker card appears; choosing a slot resolves the tool and the agent confirms that time.",
          fail: "The agent invents a time without showing the picker.",
        },
        sources: P(
          "/human-in-the-loop",
          "frontend/src/pages/human-in-the-loop/MeetingApproval.vue",
          "frontend/src/pages/human-in-the-loop/TimePickerCard.vue",
        ),
      },
      {
        path: "/human-in-the-loop/governed-actions",
        title: "Governed Action Approval UI",
        docPath: "human-in-the-loop/governed-actions",
        summary: "Both published paths: the `useInterrupt` approval panel and the `useHumanInTheLoop` `approve_governed_action` card with the allow/deny/require_approval envelope.",
        status: "partial",
        statusNote: "The useHumanInTheLoop card works end to end. The page's useInterrupt panel never fires with ClaudeAgentAdapter (no runtime interrupts).",
        hasDemo: true,
        agentId: "governed-actions",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Send an email to finance@acme.test with the Q3 report. This needs approval first."],
          expect: "A governed-action card shows summary, tool, reference and arguments with Approve / Reject; the agent proceeds only on approval.",
          fail: "The card never appears, or the agent acts without asking.",
        },
        sources: P(
          "/human-in-the-loop/governed-actions",
          "frontend/src/pages/human-in-the-loop/governed-actions/GovernedActionApproval.vue",
          "frontend/src/pages/human-in-the-loop/governed-actions/GovernedActionTool.vue",
          "frontend/src/pages/human-in-the-loop/governed-actions/GovernedActionCard.vue",
        ),
        notes: [
          {
            title: "The useInterrupt path cannot fire here",
            tone: "warn",
            html: "<code>useInterrupt</code> only receives payloads from agents that emit runtime interrupts (the HITL overview describes it as graph-paused, e.g. LangGraph's <code>interrupt()</code>). <code>ClaudeAgentAdapter</code> emits none, so <code>GovernedActionApproval.vue</code> is mounted exactly as published but stays empty. The <code>useHumanInTheLoop</code> path is the one under test.",
          },
        ],
      },
      {
        path: "/human-in-the-loop/useInterrupt",
        title: "Pausing the Agent for Input",
        docPath: "human-in-the-loop/useInterrupt",
        summary: "`useHumanInTheLoop` `schedule_meeting` renders `MeetingPicker` in the chat; `respond` resolves the tool. The page's `useInterrupt` ApprovalPanel is mounted too.",
        status: "working",
        statusNote: "Team doc: working. Not yet filmed from this harness (assignment.json: N/A). ClaudeAgentAdapter emits no runtime interrupts, so ApprovalPanel stays empty.",
        hasDemo: true,
        agentId: "hitl-use-interrupt",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Book a call with me about the Q3 roadmap."],
          expect: "A picker “Pick a time for …” appears; Tomorrow at 09:00 resolves the tool and the agent confirms.",
          fail: "The agent picks a time itself without showing the picker.",
        },
        sources: P("/human-in-the-loop/useInterrupt", "frontend/src/pages/human-in-the-loop/useInterrupt/MeetingTool.vue", "frontend/src/pages/human-in-the-loop/useInterrupt/MeetingPicker.vue", "frontend/src/pages/human-in-the-loop/useInterrupt/ApprovalPanel.vue"),
      },
      {
        path: "/human-in-the-loop/headless",
        title: "Headless Interrupts",
        docPath: "human-in-the-loop/headless",
        summary: "`useHumanInTheLoop` `request_approval` with a render-nothing bridge; the pending request lives in a shared ref and the panel above the chat answers it.",
        status: "partial",
        statusNote: "Not in the team doc; built, not assessed (assignment.json: N/A).",
        hasDemo: true,
        agentId: "hitl-headless",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Delete the staging database. Ask for my approval with request_approval first."],
          expect: "The panel above the chat shows the reason with Approve / Reject; Approve resolves the tool with { approved: true }.",
          fail: "No panel appears, or the agent acts without asking.",
        },
        sources: P("/human-in-the-loop/headless", "frontend/src/pages/human-in-the-loop/headless/HeadlessApprovalPanel.vue", "frontend/src/pages/human-in-the-loop/headless/ApprovalBridge.vue", "frontend/src/pages/human-in-the-loop/headless/approval-store.ts"),
      },
      {
        path: "/webmcp",
        title: "WebMCP",
        docPath: "webmcp",
        summary: "`useFrontendTool` `searchOrders` with `webmcp: { annotations: { readOnlyHint: true } }`; the CopilotKit agent calls the same handler.",
        status: "partial",
        statusNote: "Not in the team doc; built, not assessed (assignment.json: N/A). document.modelContext needs Chrome 149+ with the WebMCP flag.",
        hasDemo: true,
        agentId: "webmcp",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Which of my orders are still open?"],
          expect: "The agent calls searchOrders and lists A-1001 and A-1004.",
          fail: "The agent says it cannot see any orders.",
        },
        sources: P("/webmcp", "frontend/src/pages/webmcp/OrderSearch.vue"),
      },
    ],
  },
  {
    title: "Built-in Agent",
    routes: [
      {
        path: "/built-in-agent",
        title: "Built-in Agent",
        docPath: "https://docs.copilotkit.ai/vue/built-in-agent",
        summary: "Server Tools, MCP servers, Advanced Configuration, Model Selection (OpenAI / Anthropic / Google).",
        status: "not-available",
        statusNote: "None of these pages exist under /vue/claude-sdk-typescript (all 404). They belong to the BuiltInAgent backend, not the Claude Agent SDK.",
      },
    ],
  },
  {
    title: "Runtime",
    routes: [
      {
        path: "/backend/copilot-runtime",
        title: "Copilot Runtime",
        docPath: "backend/copilot-runtime",
        summary: "The runtime's agent roster and health, and “Connecting to an AG-UI agent directly” via `agents__unsafe_dev_only` with no runtime in between.",
        status: "working",
        hasDemo: true,
        agentId: "copilot-runtime-direct",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Hello from a direct AG-UI connection!"],
          expect: "The chat answers even though its provider has no `runtime-url` — the HttpAgent talks to the agent server itself.",
          fail: "An error about a missing runtime — the direct agent was not registered.",
        },
        sources: P("/backend/copilot-runtime", "backend/src/runtime-server.ts"),
      },
      {
        path: "/backend/runtime-endpoints",
        title: "Runtime HTTP endpoints",
        docPath: "backend/runtime-endpoints",
        summary: "Live probes of `/info`, `/threads?agentId=`, and the single-route `{ method: 'info' }` envelope, shown as raw JSON.",
        status: "working",
        hasDemo: true,
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Press each probe button"],
          expect: "Each probe shows HTTP status and JSON: `/info` lists agents, threads returns rows (Intelligence) or a 403/empty list, single-route returns the `singleRoute` block.",
          fail: "Network errors — the runtime is not on the expected port.",
        },
        sources: P("/backend/runtime-endpoints"),
      },
      {
        path: "/backend/custom-agent",
        title: "Use any model router",
        docPath: "backend/custom-agent",
        summary: "The AI SDK tab verbatim: `BuiltInAgent({ type: 'aisdk', factory: streamText(openai(...)) })` on its own runtime.",
        status: "working",
        statusNote: "Verified with OPENAI_API_KEY and the page's model id.",
        hasDemo: true,
        agentId: "default",
        runtimePath: "/api/copilotkit-model-router",
        tryIt: {
          prompts: ["Which model are you?"],
          expect: "An OpenAI model answers through the BuiltInAgent factory.",
          fail: "An error toast — missing key or an unknown model id.",
        },
        sources: P("/backend/custom-agent", "backend/src/runtime-server.ts"),
      },
      {
        path: "/backend/agent-runner",
        title: "AgentRunner and persistence",
        docPath: "backend/agent-runner",
        summary: "A bounded `InMemoryAgentRunner` (`maxThreads`, `maxRunsPerThread`, `maxBytes`, `onConcurrentRun: 'supersede'`) and a remount that re-attaches with `connect`.",
        status: "working",
        hasDemo: true,
        agentId: "agent-runner",
        runtimePath: "/api/copilotkit-runner",
        tryIt: {
          prompts: ["Say: “My code word is falcon.”", "Press “Remount chat (same threadId)”"],
          expect: "After the remount, the conversation replays from the runner's in-memory history.",
          fail: "The remounted chat is empty — connect returned nothing.",
        },
        sources: P("/backend/agent-runner", "backend/src/runtime-server.ts"),
      },
      {
        path: "/backend/ag-ui",
        title: "Connect AG-UI agents",
        docPath: "backend/ag-ui",
        summary: "The resolved agent is a plain AG-UI `AbstractAgent`: this page subscribes to its event callbacks and prints every event.",
        status: "working",
        hasDemo: true,
        agentId: "ag-ui-events",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Count from one to five."],
          expect: "The event log fills with onRunStartedEvent, onTextMessage*Event deltas, onMessagesChanged and onRunFinishedEvent.",
          fail: "The log stays empty while the chat answers — the subscriber is attached to a different agent instance.",
        },
        sources: P("/backend/ag-ui", "frontend/src/pages/backend/ag-ui/EventLog.vue"),
      },
      {
        path: "/auth",
        title: "Authentication",
        docPath: "auth",
        summary: "`headers={{ Authorization: Bearer … }}` + `useSingleEndpoint=false` on the provider, and an `onRequest` hook on the runtime that rejects anything else.",
        status: "working",
        reactOnlyDoc: true,
        offNav: true,
        hasDemo: true,
        agentId: "auth",
        runtimePath: "/api/copilotkit-auth",
        tryIt: {
          prompts: ["Send “hello” with the valid token, then switch to “No token” and send again"],
          expect: "Valid token: normal reply. No token / wrong token: the runtime answers 401 and the chat reports an error.",
          fail: "Both modes reply — the hook is not enforcing.",
        },
        sources: P("/auth", "backend/src/runtime-server.ts"),
      },
    ],
  },
  {
    title: "SubAgents",
    routes: [
      {
        path: "/multi-agent/subagents",
        title: "SubAgents",
        docPath: "multi-agent/subagents",
        summary: "A supervisor delegates to research / writing / critique sub-agents as tools; each delegation lands in `state.delegations` and renders as a live log.",
        status: "working",
        statusNote: "Verified 2026-11-23: the write-back now matches the mcp__subagents__ prefix, so the delegation log fills. The earlier credit-balance failure was an expired key in backend/.env, fixed by restarting the backend with the new key.",
        reactOnlyDoc: true,
        hasDemo: true,
        agentId: "subagents",
        runtimePath: "/api/copilotkit",
        tryIt: {
          prompts: ["Research, draft, then critique a short article on why Vue's reactivity system is useful for building UIs."],
          expect: "The delegation log fills with research → writing → critique entries and the supervisor summarizes.",
          fail: "The supervisor answers alone, or the log stays empty while tool calls happen.",
        },
        sources: P("/multi-agent/subagents", "frontend/src/pages/multi-agent/subagents/DelegationLog.vue", "backend/src/agents/subagents-mcp-server.ts"),
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  if (/^https?:\/\//.test(route.docPath)) return route.docPath;
  return route.docPath ? `${DOCS_ROOT}/${route.docPath}` : DOCS_ROOT;
}

export function demoPath(route: RouteMeta): string | undefined {
  return route.hasDemo ? `${route.path}/demo-chat` : undefined;
}
