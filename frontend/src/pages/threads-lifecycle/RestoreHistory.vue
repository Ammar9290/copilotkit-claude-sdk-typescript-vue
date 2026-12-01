<script setup lang="ts">
/**
 * "Manual hydration" — `src/components/RestoreHistory.vue` from the lifecycle
 * page. The page's `myApi.getMessages(threadId)` is "your store"; this harness
 * has none, so a fixed two-message transcript stands in for it. Shown only
 * when the "Hydrate manually" button is pressed.
 */
import { watch } from "vue";
import { useAgent } from "@copilotkit/vue/v2";

const props = defineProps<{ threadId: string }>();
const { agent } = useAgent({ agentId: "threads-lifecycle" });

const myApi = {
  async getMessages(threadId: string) {
    return [
      { id: `${threadId}-u`, role: "user" as const, content: "(restored) What did we talk about?" },
      { id: `${threadId}-a`, role: "assistant" as const, content: "(restored) This history came from setMessages, not from a server replay." },
    ];
  },
};

watch(
  [() => agent.value, () => props.threadId],
  async ([current, threadId], _previous, onCleanup) => {
    if (!current) return;
    let cancelled = false;
    onCleanup(() => {
      cancelled = true;
    });
    const messages = await myApi.getMessages(threadId);
    if (!cancelled) current.setMessages(messages);
  },
  { immediate: true },
);
</script>

<template />
