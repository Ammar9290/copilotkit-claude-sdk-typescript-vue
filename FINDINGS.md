# Findings: CopilotKit docs, Claude Agent SDK (TypeScript) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/claude-sdk-typescript (Vue selected, agent built with the Claude Agent SDK in TypeScript), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/vue` 1.92.0, `@copilotkit/runtime` 1.92.0, `@ag-ui/claude-agent-sdk` 0.0.9, `@anthropic-ai/claude-agent-sdk` 0.3.306, `@ag-ui/client` 1.0.5, `vue` 3.5 · Claude agents on the doc's `claude-sonnet-4-6` (`CLAUDE_MODEL`); the model-router BuiltInAgent on `gpt-6-luna` · Node 24.19.0, npm 11.17.0 · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/`. CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `vite` and normal use of the page)

### [Tool Call Rendering](https://docs.copilotkit.ai/vue/claude-sdk-typescript/generative-ui/tool-rendering)
**#1 `useRenderTool("get_weather")` never matches: the Claude adapter emits the tool as `mcp__…get_weather`, so no card renders.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [Shared State](https://docs.copilotkit.ai/vue/claude-sdk-typescript/shared-state)
**#2 `set_notes` never writes state: the write-back expects the bare tool name but the adapter emits it with the `mcp__` prefix.**
- **Result:** CI probe failed 2/2 and the recording failed (2026-12-07; ANTHROPIC key with credit); previously ✅ (new break, confirmed by two probe runs).

### [Components and surfaces](https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components)
**#3 Every run fails in the Vue tab's runtime (`server.ts`): `chat()` is called without a `threadId`, so the agent never replies and no table renders.**
- **Doc:** step 2, Vue tab: the BuiltInAgent factory calls `chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts, tools, abortController })` from `@tanstack/ai`, with no `threadId`. Page reached from the React sidebar (Generative UI); built in `frontend-genui/` from the Vue tab.
- **Error:** runtime log, every run: `Agent execution failed: Error: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.` (`@tanstack/ai` 1.11.0, `@copilotkit/runtime` 1.91.0).
- **Result:** after "Compare the Starter, Team, and Enterprise plans in a table" the chat shows only the user message; nothing on screen says the run failed. Probe failed 2/2 (2026-12-08).

### [Surfaces](https://docs.copilotkit.ai/claude-sdk-typescript/generative-ui/components/surfaces)
**#4 The agent says it shows the shoes, but nothing renders in the page's `featured` target.**
- **Doc:** Vue tab: a `featured` page target the agent fills with a `ProductGrid` of `ProductCard`s; the catalog's `ProductCard` copies its values "from a product of a tool result", but the page gives the agent no product tool or data.
- **Result:** "show me cheap running shoes" gets the reply "Here are the most affordable running shoes from our collection:" and `#featured` never swaps in a `ProductGrid` (waited 150s for `[data-generative-ui-surface]`). CI probe failed 2/2 and the recording failed (2026-12-08); local probes had passed 3 of 4 (new break, confirmed by two probe runs).

## Minor notes
- Quickstart: the page registers `BuiltInAgent`; its own "Already have an agent?" callout sends readers to wire an existing agent instead, so the runtime registers an `HttpAgent` per Claude agent.
- Governed Action Approval UI: the page's `useInterrupt` panel never fires with `ClaudeAgentAdapter` (no runtime interrupts); the `useHumanInTheLoop` approval card works (team QA doc: working).
- Threads pages need a CopilotKit Intelligence key (`CPK_INTELLIGENCE_API_KEY`); the drawer's optional `public-license-key` prop reads `VITE_COPILOTKIT_PUBLIC_LICENSE_KEY`.
- HARNESS: ports remapped (Vite 5190, doc 5173 via `--port`; runtime 8550, doc 8200 via `PORT`; agent server 8551, doc 8000 via `AGENT_PORT` / `AGENT_URL`).
- Doc sync 2026-12-02: 16 Vue pages now 404 (auth, generative-ui/a2ui + dynamic/fixed-schema, generative-ui/components + 8 subpages, hashbrown, json-render, open-generative-ui). None is in assignment.json or the recorder, so nothing to retire. Programmatic Control left the Vue sidebar (reachable: none).
