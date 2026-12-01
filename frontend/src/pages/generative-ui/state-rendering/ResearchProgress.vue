<script setup lang="ts">
/**
 * `src/components/ResearchProgress.vue` from "State Rendering", as published,
 * plus test ids, styling, and a counter of distinct draft lengths so a
 * recording can prove the draft streamed rather than landing in one burst.
 */
import { computed, ref, watch } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

type ResearchState = { status?: string; draft?: string; completed?: number; total?: number };

// [!code highlight:6]
const { agent } = useAgent({
  agentId: "researcher",
  updates: [UseAgentUpdate.OnStateChanged, UseAgentUpdate.OnRunStatusChanged],
});

const state = computed(() => (agent.value?.state ?? {}) as ResearchState);

/** Harness-only: how many distinct partial drafts the UI has rendered. */
const draftUpdates = ref(0);
watch(
  () => state.value.draft,
  (next, prev) => {
    if (next && next !== prev) draftUpdates.value += 1;
  },
);
</script>

<template>
  <section aria-live="polite" class="h-full overflow-y-auto p-8" data-testid="research-progress">
    <p class="text-lg font-semibold" data-testid="research-status">{{ state.status ?? "Idle" }}</p>
    <div class="mt-3 flex items-center gap-3 text-sm text-slate-500">
      <progress class="h-2 w-64" :value="state.completed ?? 0" :max="state.total ?? 1" data-testid="research-progress-bar" />
      <span data-testid="research-count">{{ state.completed ?? 0 }} / {{ state.total ?? 1 }}</span>
      <span class="text-xs" data-testid="draft-updates" :data-count="draftUpdates">{{ draftUpdates }} state updates</span>
    </div>
    <article
      v-if="state.draft"
      class="mt-6 whitespace-pre-wrap rounded-lg border border-slate-200 p-5 text-sm leading-relaxed dark:border-slate-700"
      data-testid="research-draft"
    >{{ state.draft }}</article>
  </section>
</template>
