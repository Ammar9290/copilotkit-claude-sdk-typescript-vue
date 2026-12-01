<script setup lang="ts">
/**
 * `src/components/SharedWorkspace.vue` from Shared State — the page's
 * "Reading agent state" and "Writing agent state" halves of the same file
 * merged, verbatim except the agent id and markup styling.
 */
import { computed } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

type WorkspaceState = {
  notes?: string[];
  preferences?: { tone?: string };
};

// [!code highlight:4]
const { agent } = useAgent({
  agentId: "shared-state-read-write",
  updates: [UseAgentUpdate.OnStateChanged],
});

const state = computed(() => (agent.value?.state ?? {}) as WorkspaceState);

// [!code highlight:9]
function setTone(tone: string) {
  const current = agent.value;
  if (!current) return;
  const previous = (current.state ?? {}) as WorkspaceState;
  current.setState({
    ...previous,
    preferences: { ...previous.preferences, tone },
  });
}
</script>

<template>
  <section class="space-y-4 p-6">
    <div>
      <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-500">Notes (agent-written)</h3>
      <ul class="mt-2 space-y-1" data-testid="notes-list">
        <li v-for="note in state.notes ?? []" :key="note" class="rounded-md bg-amber-50 px-3 py-1.5 text-sm dark:bg-amber-950/40" data-testid="note">
          {{ note }}
        </li>
      </ul>
      <p v-if="!(state.notes ?? []).length" class="mt-2 text-xs text-slate-500">No notes yet — ask the agent to remember something.</p>
    </div>
    <div>
      <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-500">Preferences (UI-written)</h3>
      <div class="mt-2 flex flex-wrap gap-2">
        <button class="rounded-md border border-slate-300 px-3 py-1 text-sm dark:border-slate-700" @click="setTone('concise')">Prefer concise answers</button>
        <button class="rounded-md border border-slate-300 px-3 py-1 text-sm dark:border-slate-700" @click="setTone('playful')">Prefer playful answers</button>
      </div>
      <p class="mt-2 text-xs text-slate-500">tone: <code data-testid="tone">{{ state.preferences?.tone ?? "(unset)" }}</code></p>
    </div>
    <details class="text-xs text-slate-500">
      <summary>agent.state</summary>
      <pre class="mt-1 whitespace-pre-wrap">{{ JSON.stringify(state, null, 2) }}</pre>
    </details>
  </section>
</template>
