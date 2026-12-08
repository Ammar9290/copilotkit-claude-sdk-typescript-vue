/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS FILE — 3 of 3
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * One entry per in-scope doc page with a demo, in the live Vue docs sidebar order
 * (doc-snapshot/sidebar.txt). Clip names are CLT-vue-<NN>-<videoName>, NN from this order;
 * they match assignment.json.
 *
 * Not registered (built routes stay in the app):
 *  - Backend sidebar section (Runtime pages, Inspector) and Authentication: out of scope
 *    (QA-RULES §9), `excluded` in assignment.json.
 *  - Thread & History Lifecycle: Intelligence section (QA-RULES §9).
 *  - Generative UI declarative/A2UI/Open Generative UI routes: not in the Vue sidebar.
 *
 * Quickstart's first tab is frontend/package.json: the @copilotkit/vue version every
 * recording was made against.
 */

import { definePages } from '../core/types';

export const PAGES = definePages([
  {
    "id": "quickstart",
    "name": "Quickstart",
    "videoName": "Quickstart",
    "docPath": "",
    "route": "quickstart",
    "ideFile": "frontend/package.json",
    "startLine": 13,
    "endLine": 20,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/quickstart/Demo.vue",
        "startLine": 14,
        "endLine": 15
      }
    ],
    "prompt": "Tell me in one sentence what this app can do.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "prebuilt-components",
    "name": "Prebuilt Components",
    "videoName": "PrebuiltComponents",
    "docPath": "prebuilt-components",
    "route": "prebuilt-components",
    "ideFile": "frontend/src/pages/prebuilt-components/Demo.vue",
    "startLine": 1,
    "endLine": 14,
    "extraTabs": [],
    "prompt": "Write me a haiku about Vue.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "custom-look-and-feel-slots",
    "name": "Slots",
    "videoName": "Slots",
    "docPath": "custom-look-and-feel/slots",
    "route": "custom-look-and-feel/slots",
    "ideFile": "frontend/src/pages/custom-look-and-feel/slots/Demo.vue",
    "startLine": 42,
    "endLine": 50,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/custom-look-and-feel/slots/Demo.vue",
        "startLine": 68,
        "endLine": 79
      }
    ],
    "prompt": "Explain Vue slots in two sentences.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "custom-look-and-feel-headless-ui",
    "name": "Fully Headless UI",
    "videoName": "FullyHeadlessUI",
    "docPath": "custom-look-and-feel/headless-ui",
    "route": "custom-look-and-feel/headless-ui",
    "ideFile": "frontend/src/pages/custom-look-and-feel/headless-ui/Demo.vue",
    "startLine": 18,
    "endLine": 22,
    "extraTabs": [],
    "prompt": "Hello! What are you?",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "programmatic-control",
    "name": "Programmatic Control",
    "videoName": "ProgrammaticControl",
    "docPath": "programmatic-control",
    "route": "programmatic-control",
    "ideFile": "frontend/src/pages/programmatic-control/AgentTrigger.vue",
    "startLine": 65,
    "endLine": 66,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/programmatic-control/Demo.vue",
        "startLine": 11,
        "endLine": 14
      }
    ],
    "prompt": "(button) Run agent",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "prebuilt-components-copilot-threads-drawer",
    "name": "Threads Drawer",
    "videoName": "ThreadsDrawer",
    "docPath": "prebuilt-components/copilot-threads-drawer",
    "route": "prebuilt-components/copilot-threads-drawer",
    "ideFile": "frontend/src/pages/prebuilt-components/copilot-threads-drawer/Demo.vue",
    "startLine": 32,
    "endLine": 38,
    "extraTabs": [],
    "prompt": "Remember the word pineapple.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "headless-threads",
    "name": "Headless Threads",
    "videoName": "HeadlessThreads",
    "docPath": "headless-threads",
    "route": "headless-threads",
    "ideFile": "frontend/src/pages/headless-threads/Demo.vue",
    "startLine": 13,
    "endLine": 18,
    "extraTabs": [],
    "prompt": "Send “My favourite colour is teal.”",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "frontend-tools",
    "name": "Frontend Tools",
    "videoName": "FrontendTools",
    "docPath": "frontend-tools",
    "route": "frontend-tools",
    "ideFile": "frontend/src/pages/frontend-tools/DashboardAgent.vue",
    "startLine": 14,
    "endLine": 28,
    "extraTabs": [],
    "prompt": "Show me only sev1 incidents.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-tool-based",
    "name": "Component as tool",
    "videoName": "ComponentAsTool",
    "docPath": "generative-ui/tool-based",
    "route": "generative-ui/tool-based",
    "ideFile": "frontend/src/pages/generative-ui/tool-based/AgentExperience.vue",
    "startLine": 8,
    "endLine": 17,
    "extraTabs": [],
    "prompt": "Show me the weather in Lisbon.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-tool-rendering",
    "name": "Tool Rendering",
    "videoName": "ToolRendering",
    "docPath": "generative-ui/tool-rendering",
    "route": "generative-ui/tool-rendering",
    "ideFile": "frontend/src/pages/generative-ui/tool-rendering/AgentExperience.vue",
    "startLine": 15,
    "endLine": 20,
    "extraTabs": [],
    "prompt": "What's the weather in Tokyo?",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-state-rendering",
    "name": "State Rendering",
    "videoName": "StateRendering",
    "docPath": "generative-ui/state-rendering",
    "route": "generative-ui/state-rendering",
    "ideFile": "frontend/src/pages/generative-ui/state-rendering/ResearchProgress.vue",
    "startLine": 13,
    "endLine": 18,
    "extraTabs": [
      {
        "filePath": "backend/src/agents/state-rendering-backend.ts",
        "startLine": 166,
        "endLine": 184
      }
    ],
    "prompt": "Write a short report on why Vue's reactivity model is useful.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "generative-ui-mcp-apps",
    "name": "MCP Apps",
    "videoName": "MCPApps",
    "docPath": "generative-ui/mcp-apps",
    "route": "generative-ui/mcp-apps",
    "ideFile": "frontend/src/pages/generative-ui/mcp-apps/Demo.vue",
    "startLine": 15,
    "endLine": 17,
    "extraTabs": [],
    "prompt": "Draw a simple flowchart: Idea → Build → Ship on the whiteboard.",
    "waitAfterPromptMs": 8000
  },
  {
    "id": "shared-state",
    "name": "Shared State",
    "videoName": "SharedState",
    "docPath": "shared-state",
    "route": "shared-state",
    "ideFile": "frontend/src/pages/shared-state/SharedWorkspace.vue",
    "startLine": 16,
    "endLine": 19,
    "extraTabs": [],
    "prompt": "Remember that I prefer TypeScript.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "shared-state-rendering-in-app",
    "name": "Render agent state in your app",
    "videoName": "RenderAgentStateInYourApp",
    "docPath": "shared-state/rendering-in-app",
    "route": "shared-state/rendering-in-app",
    "ideFile": "frontend/src/pages/shared-state/rendering-in-app/Demo.vue",
    "startLine": 1,
    "endLine": 6,
    "extraTabs": [],
    "prompt": "Rename the project to “Vue launch” and add an item “Write docs”.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "shared-state-streaming",
    "name": "State Streaming",
    "videoName": "StateStreaming",
    "docPath": "shared-state/streaming",
    "route": "shared-state/streaming",
    "ideFile": "frontend/src/pages/shared-state/streaming/StreamingDocument.vue",
    "startLine": 7,
    "endLine": 13,
    "extraTabs": [
      {
        "filePath": "backend/src/agents/state-streaming-backend.ts",
        "startLine": 76,
        "endLine": 118
      }
    ],
    "prompt": "Draft a short document about why Vue's reactivity is useful.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "shared-state-agent-readonly",
    "name": "Agent Read-Only Context",
    "videoName": "AgentReadOnlyContext",
    "docPath": "shared-state/agent-readonly",
    "route": "shared-state/agent-readonly",
    "ideFile": "frontend/src/pages/shared-state/agent-readonly/WorkspaceContext.vue",
    "startLine": 12,
    "endLine": 15,
    "extraTabs": [],
    "prompt": "Which workspace am I in?",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop",
    "name": "HITL Overview",
    "videoName": "HITLOverview",
    "docPath": "human-in-the-loop",
    "route": "human-in-the-loop",
    "ideFile": "frontend/src/pages/human-in-the-loop/MeetingApproval.vue",
    "startLine": 8,
    "endLine": 16,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/human-in-the-loop/TimePickerCard.vue",
        "startLine": 13,
        "endLine": 24
      }
    ],
    "prompt": "Schedule a meeting with Alice from Sales about the Q3 roadmap.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop-useinterrupt",
    "name": "Pausing the Agent for Input",
    "videoName": "PausingTheAgentForInput",
    "docPath": "human-in-the-loop/useInterrupt",
    "route": "human-in-the-loop/useInterrupt",
    "ideFile": "frontend/src/pages/human-in-the-loop/useInterrupt/MeetingTool.vue",
    "startLine": 5,
    "endLine": 10,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/human-in-the-loop/useInterrupt/MeetingPicker.vue",
        "startLine": 9,
        "endLine": 20
      }
    ],
    "prompt": "Book a call with me about the Q3 roadmap.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop-headless",
    "name": "Headless Interrupts",
    "videoName": "HeadlessInterrupts",
    "docPath": "human-in-the-loop/headless",
    "route": "human-in-the-loop/headless",
    "ideFile": "frontend/src/pages/human-in-the-loop/headless/HeadlessApprovalPanel.vue",
    "startLine": 7,
    "endLine": 19,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/human-in-the-loop/headless/ApprovalBridge.vue",
        "startLine": 11,
        "endLine": 19
      }
    ],
    "prompt": "Delete the staging database. Ask for my approval with request_approval first.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "human-in-the-loop-governed-actions",
    "name": "Governed Action Approval UI",
    "videoName": "GovernedActionApprovalUI",
    "docPath": "human-in-the-loop/governed-actions",
    "route": "human-in-the-loop/governed-actions",
    "ideFile": "frontend/src/pages/human-in-the-loop/governed-actions/Demo.vue",
    "startLine": 19,
    "endLine": 25,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/human-in-the-loop/governed-actions/GovernedActionTool.vue",
        "startLine": 17,
        "endLine": 22
      },
      {
        "filePath": "frontend/src/pages/human-in-the-loop/governed-actions/GovernedActionCard.vue",
        "startLine": 17,
        "endLine": 35
      }
    ],
    "prompt": "Send an email to finance@acme.test with the Q3 report. Use approve_governed_action with verdict require_approval first.",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "webmcp",
    "name": "WebMCP",
    "videoName": "WebMCP",
    "docPath": "webmcp",
    "route": "webmcp",
    "ideFile": "frontend/src/pages/webmcp/OrderSearch.vue",
    "startLine": 16,
    "endLine": 31,
    "extraTabs": [],
    "prompt": "Which of my orders are still open?",
    "waitAfterPromptMs": 4000
  },
  {
    "id": "multi-agent-subagents",
    "name": "SubAgents",
    "videoName": "SubAgents",
    "docPath": "multi-agent/subagents",
    "route": "multi-agent/subagents",
    "ideFile": "frontend/src/pages/multi-agent/subagents/Demo.vue",
    "startLine": 1,
    "endLine": 6,
    "extraTabs": [],
    "prompt": "Research, draft, then critique a short article on why Vue's reactivity system is useful for building UIs.",
    "waitAfterPromptMs": 8000
  },
  // ADDED (2026-12-08, owner's request): the React docs page's Vue tab, built in its own Vite app,
  // frontend-genui/ (:5191, the page's server.ts on :8552); the demo route forwards there.
  // docStorage opens the docs page on its Vue tab (the site's persisted "frontend_framework" choice).
  {
    "id": "generative-ui-components",
    "name": "Components and surfaces",
    "videoName": "ComponentsAndSurfaces",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components",
    "route": "generative-ui/components",
    "ideFile": "frontend-genui/src/App.vue",
    "startLine": 1,
    "endLine": 16,
    "extraTabs": [
      { "filePath": "frontend-genui/src/main.ts", "startLine": 1, "endLine": 7 },
      { "filePath": "frontend-genui/server.ts", "startLine": 1, "endLine": 38 }
    ],
    "prompt": "Compare the Starter, Team, and Enterprise plans in a table",
    "waitAfterPromptMs": 4000,
    "docStorage": { "frontend_framework": "vue" }
  },
  // ADDED (2026-12-08, owner's request): the React docs page's Components and surfaces sub-pages
  // (React sidebar, Generative UI > Declarative), Vue tab, built as frontend/ routes on this repo's own
  // runtime (/api/copilotkit, :8550) and Claude agents. docStorage opens each docs page on its Vue tab.
  {
    "id": "generative-ui-components-surfaces",
    "name": "Surfaces",
    "videoName": "Surfaces",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/surfaces",
    "route": "generative-ui/components/surfaces",
    "ideFile": "frontend/src/pages/generative-ui/components/_shared/components/FeaturedProducts.vue",
    "startLine": 1,
    "endLine": 19,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/generative-ui/components/_shared/ShopProvider.vue",
        "startLine": 1,
        "endLine": 21
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/_shared/components/ProductRecommendations.vue",
        "startLine": 1,
        "endLine": 16
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/_shared/components/RetryFallback.vue",
        "startLine": 1,
        "endLine": 9
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/surfaces/Demo.vue",
        "startLine": 1,
        "endLine": 68
      }
    ],
    "prompt": "show me cheap running shoes",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "featured ProductGrid in the page target", "selector": "[data-generative-ui-surface] article"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-catalogs",
    "name": "Catalogs",
    "videoName": "Catalogs",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/catalogs",
    "route": "generative-ui/components/catalogs",
    "ideFile": "frontend/src/pages/generative-ui/components/_shared/shop-ui.ts",
    "startLine": 1,
    "endLine": 21,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/generative-ui/components/_shared/components/ProductGrid.vue",
        "startLine": 1,
        "endLine": 12
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/_shared/components/ProductCard.vue",
        "startLine": 1,
        "endLine": 11
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/catalogs/Demo.vue",
        "startLine": 1,
        "endLine": 32
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/catalogs/export-catalog.ts",
        "startLine": 1,
        "endLine": 10
      }
    ],
    "prompt": "Show me the three cheapest products in a product grid.",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "ProductCard", "selector": "article img"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-standard-catalog",
    "name": "Standard catalog",
    "videoName": "StandardCatalog",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/standard-catalog",
    "route": "generative-ui/components/standard-catalog",
    "ideFile": "frontend/src/pages/generative-ui/components/standard-catalog/StandardProvider.vue",
    "startLine": 1,
    "endLine": 11,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/generative-ui/components/standard-catalog/extend-ui.ts",
        "startLine": 1,
        "endLine": 15
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/standard-catalog/omit-ui.ts",
        "startLine": 1,
        "endLine": 8
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/standard-catalog/override-ui.ts",
        "startLine": 1,
        "endLine": 10
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/standard-catalog/MyCard.vue",
        "startLine": 1,
        "endLine": 6
      }
    ],
    "prompt": "Compare the Starter, Team, and Enterprise plans in a table",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "table", "selector": "table"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-state-and-actions",
    "name": "State and actions",
    "videoName": "StateAndActions",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/state-and-actions",
    "route": "generative-ui/components/state-and-actions",
    "ideFile": "frontend/src/pages/generative-ui/components/state-and-actions/shop-ui.ts",
    "startLine": 1,
    "endLine": 54,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/generative-ui/components/state-and-actions/CartState.vue",
        "startLine": 1,
        "endLine": 8
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/state-and-actions/CartActions.vue",
        "startLine": 1,
        "endLine": 11
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/state-and-actions/ProductCard.vue",
        "startLine": 1,
        "endLine": 26
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/state-and-actions/CheckoutForm.vue",
        "startLine": 1,
        "endLine": 7
      }
    ],
    "prompt": "Show a ProductCard for the Road Runner Running Shoe (productId rs-01).",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "ProductCard with bound inCart", "selector": "[data-testid=\"in-cart\"]"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-theming",
    "name": "Theming",
    "videoName": "Theming",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/theming",
    "route": "generative-ui/components/theming",
    "ideFile": "frontend/src/pages/generative-ui/components/theming/ThemedProvider.vue",
    "startLine": 1,
    "endLine": 17,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/generative-ui/components/theming/theme.ts",
        "startLine": 1,
        "endLine": 19
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/theming/Demo.vue",
        "startLine": 1,
        "endLine": 39
      }
    ],
    "prompt": "Show a sign-up form for our newsletter with an email field and a submit button.",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "surface", "selector": ".a2ui-surface"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-transports",
    "name": "Transports",
    "videoName": "Transports",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/transports",
    "route": "generative-ui/components/transports",
    "ideFile": "frontend/src/pages/generative-ui/components/transports/Demo.vue",
    "startLine": 1,
    "endLine": 48,
    "extraTabs": [],
    "prompt": "Compare the Starter, Team, and Enterprise plans in a table",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "table", "selector": "table"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-markdown-mode",
    "name": "Markdown mode",
    "videoName": "MarkdownMode",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/markdown-mode",
    "route": "generative-ui/components/markdown-mode",
    "ideFile": "frontend/src/pages/generative-ui/components/markdown-mode/App.vue",
    "startLine": 1,
    "endLine": 10,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/generative-ui/components/markdown-mode/Demo.vue",
        "startLine": 1,
        "endLine": 45
      }
    ],
    "prompt": "Give me an estimate I can play with: a slider for the number of seats (1-50) and the monthly price at $29 per seat.",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "surface in the reply", "selector": ".a2ui-surface"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  },
  {
    "id": "generative-ui-components-from-a2ui",
    "name": "Adopt from A2UI",
    "videoName": "FromA2UI",
    "docPath": "https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/from-a2ui",
    "route": "generative-ui/components/from-a2ui",
    "ideFile": "frontend/src/pages/generative-ui/components/from-a2ui/app-ui.ts",
    "startLine": 1,
    "endLine": 18,
    "extraTabs": [
      {
        "filePath": "frontend/src/pages/generative-ui/components/from-a2ui/Demo.vue",
        "startLine": 1,
        "endLine": 23
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/from-a2ui/Airport.vue",
        "startLine": 1,
        "endLine": 11
      },
      {
        "filePath": "frontend/src/pages/generative-ui/components/from-a2ui/Arrow.vue",
        "startLine": 1,
        "endLine": 4
      }
    ],
    "prompt": "Show the flight from SFO (San Francisco) to JFK (New York): an Airport, an Arrow and an Airport, in a Row.",
    "waitAfterPromptMs": 4000,
    "docStorage": {
      "frontend_framework": "vue"
    },
    "expectUi": [{"name": "Airport", "selector": "[data-testid=\"airport\"]"}],
    // CHANGED: slow timeouts, as the React repo uses for these pages: a run carries the catalog and its guide.
    "timeouts": {"replyStartMs": 180000, "replyStreamMs": 120000}
  }
]);

/** Pages that are built but not filmed (not ✅ in assignment.json). */
export const SKIP_RECORDING: Record<string, string> = {
  'webmcp': 'N/A in assignment.json (route added 2026-12-02, not filmed yet)',
};
