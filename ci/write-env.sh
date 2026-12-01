#!/usr/bin/env bash
# CI only: writes backend/.env from the job's secrets (never logged). Called by the generated
# .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# Both backend processes load backend/.env. Claude agents use the doc's Claude model (CLAUDE_MODEL
# default); the model-router BuiltInAgent uses gpt-6-luna (OPENAI_MODEL default).
set -eu
: > backend/.env
add() { # name, warning
  local v="${!1:-}"
  if [ -n "$v" ]; then printf '%s=%s\n' "$1" "$v" >> backend/.env
  else echo "::warning::secret $1 is not set; $2"; fi
}
add ANTHROPIC_API_KEY "the servers start, but every Claude agent call fails"
add OPENAI_API_KEY "the model-router page's BuiltInAgent fails"
add CPK_INTELLIGENCE_API_KEY "the Threads pages run on the in-memory runner"
