<script setup lang="ts">
/**
 * AgentRunner and persistence: the runner's `connect` re-attaches a thread's
 * history. The chat has an explicit `thread-id` (the lifecycle page's "Server-
 * side replay"), and "Remount" destroys and recreates the provider — so any
 * history that reappears came back from the in-memory runner, not the browser.
 */
import { ref } from "vue";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";

const threadId = ref(crypto.randomUUID());
const mount = ref(0);

function newThread() {
  threadId.value = crypto.randomUUID();
  mount.value++;
}
</script>

<template>
  <DemoFrame parent-path="/backend/agent-runner" subtitle="bounded InMemoryAgentRunner · /api/copilotkit-runner">
    <div class="flex h-full flex-col">
      <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-2 text-xs dark:border-slate-800">
        <span>threadId <code>{{ threadId.slice(0, 8) }}…</code></span>
        <span>mount #<span data-testid="mount-count">{{ mount }}</span></span>
        <button class="rounded-md bg-[var(--accent)] px-2 py-1 text-white" @click="mount++">Remount chat (same threadId)</button>
        <button class="rounded-md border border-slate-300 px-2 py-1 dark:border-slate-700" @click="newThread">New thread</button>
      </div>
      <div class="min-h-0 flex-1">
        <!-- [!code highlight:3] -->
        <CopilotKitProvider :key="mount" runtime-url="/api/copilotkit-runner" :enable-inspector="INSPECTOR_ENABLED">
          <CopilotChat agent-id="agent-runner" :thread-id="threadId" />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
