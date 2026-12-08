<script setup lang="ts">
/**
 * Markdown mode (React docs page, Vue tab). "Turn it on": the tab's src/App.vue (App.vue here, its
 * <slot /> filled with the chat). "Build your own prompt": the `sendContext: false` provider, behind a
 * switch (it needs a backend that builds its own prompt from forwardedProps, which the page leaves to you).
 * CHANGED: runtime-url "/api/copilotkit" is this repo's own runtime (:8550) and the chat talks to its
 * Claude agent "gen-ui-markdown" — React precedent: its sub-pages use its own runtime /api/copilotkit.
 */
import { ref } from "vue";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
import DemoFrame from "@/components/DemoFrame.vue";
import App from "./App.vue";

const mode = ref<"turn-it-on" | "send-context-false">("turn-it-on");
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/markdown-mode" subtitle="agent: gen-ui-markdown · transport: markdown">
    <div class="flex h-full flex-col">
      <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-2 text-xs dark:border-slate-800">
        <button
          v-for="m in ['turn-it-on', 'send-context-false'] as const"
          :key="m"
          :class="['rounded-md px-2 py-1 font-mono', mode === m ? 'bg-[var(--accent)] text-white' : 'border border-slate-300 dark:border-slate-700']"
          @click="mode = m"
        >
          {{ m }}
        </button>
      </div>
      <div class="min-h-0 flex-1">
        <App v-if="mode === 'turn-it-on'">
          <CopilotChat agent-id="gen-ui-markdown" />
        </App>
        <CopilotKitProvider
          v-else
          runtime-url="/api/copilotkit"
          :generativeUI="{ ui: standardUI, transport: 'markdown', sendContext: false }"
        >
          <CopilotChat agent-id="gen-ui-markdown" />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
