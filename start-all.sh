#!/usr/bin/env bash
# HARNESS: starts every Claude Agent SDK (TypeScript) + Vue server on its harness ports (QA-RULES §4: never 3000/8000).
#   8551 Claude Agent SDK agent server (backend/src/agent-server.ts; doc: 8000, set with the harness's AGENT_PORT override)
#   8550 Copilot Runtime (backend/src/runtime-server.ts; doc: 8200, set with the doc's own PORT override);
#        reaches the agent server through AGENT_URL
#   5190 Vite (doc: 5173, set with --port); VITE_RUNTIME_ORIGIN / VITE_AGENT_ORIGIN point its proxy at 8550 / 8551
#   8552 Components and surfaces runtime (frontend-genui/server.ts; doc: 8200, changed in the file): BuiltInAgent, OPENAI_API_KEY from backend/.env
#   5191 Vite for frontend-genui/ (Components and surfaces only: the Vue tab's own main.ts / App.vue; vite.config.ts port)
# Keys: backend/.env (ANTHROPIC_API_KEY, OPENAI_API_KEY, CPK_INTELLIGENCE_API_KEY); see .env.example.
# A missing .env starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && AGENT_PORT=8551 npx tsx src/agent-server.ts > ../logs/agent-8551.log 2>&1) &
(cd backend && PORT=8550 AGENT_URL=http://localhost:8551 npx tsx src/runtime-server.ts > ../logs/runtime-8550.log 2>&1) &
(cd frontend && VITE_PORT=5190 VITE_RUNTIME_ORIGIN=http://localhost:8550 VITE_AGENT_ORIGIN=http://localhost:8551 npx vite --port 5190 --strictPort > ../logs/vite-5190.log 2>&1) &
(cd frontend-genui && npx tsx --env-file-if-exists=../backend/.env server.ts > ../logs/runtime-genui-8552.log 2>&1) &  # ADDED: Components and surfaces runtime
(cd frontend-genui && npx vite > ../logs/vite-genui-5191.log 2>&1) &  # ADDED: isolated Components and surfaces app
wait
