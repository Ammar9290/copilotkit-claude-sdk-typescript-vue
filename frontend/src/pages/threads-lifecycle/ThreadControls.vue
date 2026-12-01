<script setup lang="ts">
/**
 * `src/components/ThreadControls.vue` from the lifecycle page. The page takes
 * `existingId` as a prop; here it is the id that was active before the last
 * "New chat", so "Open conversation" exercises explicit replay.
 */
import { ref, watch } from "vue";
import { useCopilotChatConfiguration } from "@copilotkit/vue/v2";

const config = useCopilotChatConfiguration();
const history = ref<string[]>([]);
const existingId = ref<string>();

watch(
  () => config.value?.threadId,
  (id, previous) => {
    if (previous && id !== previous) {
      existingId.value = previous;
      history.value = [...history.value, previous];
    }
  },
);
</script>

<template>
  <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-2 text-sm dark:border-slate-800">
    <span class="text-xs text-slate-500">threadId</span>
    <code class="rounded bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800" data-testid="thread-id">{{ config?.threadId }}</code>
    <!-- [!code highlight:6] -->
    <button
      :disabled="!existingId"
      class="rounded-md border border-slate-300 px-2 py-1 text-xs disabled:opacity-40 dark:border-slate-700"
      @click="existingId && config?.setActiveThreadId(existingId, { explicit: true })"
    >
      Open conversation
    </button>
    <button class="rounded-md bg-[var(--accent)] px-2 py-1 text-xs text-white" @click="config?.startNewThread()">New chat</button>
    <span v-if="existingId" class="text-xs text-slate-500">previous: <code>{{ existingId.slice(0, 8) }}…</code></span>
  </div>
</template>
