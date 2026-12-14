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

# HARNESS (owner decision 2026-12-14, was Sonnet 5.5 since 2026-12-09): run every Claude agent on Haiku 5.5 to cut API cost.
# Set through the docs' own model variables (CLAUDE_MODEL / ANTHROPIC_MODEL and the subagent ones);
# no doc code is changed. Unset these lines to go back to each page's default model.
for f in backend/.env; do
  printf 'CLAUDE_MODEL=claude-haiku-5-5\nCLAUDE_SUBAGENT_MODEL=claude-haiku-5-5\nANTHROPIC_MODEL=claude-haiku-5-5\nANTHROPIC_SUBAGENT_MODEL=claude-haiku-5-5\nSUBAGENTS_MODEL=claude-haiku-5-5\n' >> "$f"
done
