<script setup lang="ts">
/**
 * `src/components/Canvas.vue` from "Render agent state in your app", verbatim
 * except: the agent id (the page uses the default agent), the page's
 * `toggleItem` from "Writing back from the main view" wired to a click, and styling.
 */
import { computed, watchEffect } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

type CanvasState = {
  title: string;
  items: { id: string; label: string; done: boolean }[];
};

const initialState: CanvasState = {
  title: "Project launch",
  items: [
    { id: "research", label: "Research user needs", done: true },
    { id: "prototype", label: "Build a prototype", done: false },
  ],
};

const { agent } = useAgent({
  agentId: "shared-state-rendering-in-app",
  updates: [UseAgentUpdate.OnStateChanged],
});

const state = computed(() => (agent.value?.state ?? {}) as Partial<CanvasState>);

watchEffect(() => {
  const currentAgent = agent.value;
  if (!currentAgent) return;
  const current = (currentAgent.state ?? {}) as Partial<CanvasState>;
  const updates: Partial<CanvasState> = {};
  if (current.title === undefined) updates.title = initialState.title;
  if (current.items === undefined) updates.items = initialState.items;
  if (Object.keys(updates).length > 0) {
    currentAgent.setState({ ...current, ...updates });
  }
});

function toggleItem(id: string) {
  const currentAgent = agent.value;
  if (!currentAgent) return;
  const current = (currentAgent.state ?? {}) as Partial<CanvasState>;
  currentAgent.setState({
    ...current,
    items: (current.items ?? []).map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
  });
}
</script>

<template>
  <main class="canvas h-full overflow-y-auto p-8">
    <h1 class="text-2xl font-semibold" data-testid="canvas-title">{{ state.title ?? "Untitled" }}</h1>
    <ul class="mt-4 space-y-2" data-testid="canvas-items">
      <li
        v-for="item in state.items ?? []"
        :key="item.id"
        :data-done="item.done"
        class="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700"
        @click="toggleItem(item.id)"
      >
        <span :class="item.done ? 'text-emerald-600' : 'text-slate-400'">{{ item.done ? "✔" : "○" }}</span>
        <span :class="item.done ? 'line-through text-slate-500' : ''">{{ item.label }}</span>
      </li>
    </ul>
  </main>
</template>
