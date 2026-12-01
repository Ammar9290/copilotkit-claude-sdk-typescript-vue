<script setup lang="ts">
/**
 * Connect AG-UI agents — "Subscribing to AG-UI events": the resolved agent is
 * an `AbstractAgent`, so every callback in the page's table can be attached
 * with `agent.subscribe`. Each one appends to the on-screen log.
 */
import { ref, watch } from "vue";
import { useAgent } from "@copilotkit/vue/v2";

const { agent } = useAgent({ agentId: "ag-ui-events" });
const events = ref<{ name: string; detail: string }[]>([]);

const push = (name: string, detail = "") => {
  events.value = [...events.value.slice(-199), { name, detail }];
};

watch(
  agent,
  (current, _previous, onCleanup) => {
    if (!current) return;
    // [!code highlight:18]
    const subscription = current.subscribe({
      onRunStartedEvent: ({ event }) => push("onRunStartedEvent", event.runId),
      onRunFinishedEvent: () => push("onRunFinishedEvent"),
      onRunErrorEvent: ({ event }) => push("onRunErrorEvent", event.message),
      onStepStartedEvent: ({ event }) => push("onStepStartedEvent", event.stepName),
      onStepFinishedEvent: ({ event }) => push("onStepFinishedEvent", event.stepName),
      onTextMessageStartEvent: () => push("onTextMessageStartEvent"),
      onTextMessageContentEvent: ({ event }) => push("onTextMessageContentEvent", JSON.stringify(event.delta)),
      onTextMessageEndEvent: () => push("onTextMessageEndEvent"),
      onToolCallStartEvent: ({ event }) => push("onToolCallStartEvent", event.toolCallName),
      onToolCallArgsEvent: ({ event }) => push("onToolCallArgsEvent", event.delta),
      onToolCallEndEvent: () => push("onToolCallEndEvent"),
      onToolCallResultEvent: ({ event }) => push("onToolCallResultEvent", String(event.content).slice(0, 80)),
      onStateSnapshotEvent: () => push("onStateSnapshotEvent"),
      onStateDeltaEvent: () => push("onStateDeltaEvent"),
      onMessagesSnapshotEvent: () => push("onMessagesSnapshotEvent"),
      onCustomEvent: ({ event }) => push("onCustomEvent", event.name),
      onMessagesChanged: () => push("onMessagesChanged"),
      onStateChanged: () => push("onStateChanged"),
    });
    onCleanup(() => subscription.unsubscribe());
  },
  { immediate: true },
);
</script>

<template>
  <section class="flex h-full flex-col">
    <div class="flex items-center justify-between border-b border-slate-200 px-3 py-2 dark:border-slate-800">
      <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">AG-UI events ({{ events.length }})</p>
      <button class="text-xs underline" @click="events = []">clear</button>
    </div>
    <ol class="min-h-0 flex-1 overflow-y-auto p-2 font-mono text-[11px]" data-testid="agui-events">
      <li v-for="(e, i) in events" :key="i" class="truncate border-b border-slate-100 py-0.5 dark:border-slate-800">
        <span class="text-[var(--accent)]">{{ e.name }}</span> <span class="text-slate-500">{{ e.detail }}</span>
      </li>
    </ol>
  </section>
</template>
