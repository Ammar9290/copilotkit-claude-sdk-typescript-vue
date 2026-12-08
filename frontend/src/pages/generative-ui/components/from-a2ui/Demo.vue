<script setup lang="ts">
/**
 * Adopt from A2UI — "Before and after", the Vue "After": `:generativeUI` with
 * the converted catalog, and nothing A2UI-specific on the runtime (the main
 * runtime's `a2ui` option is scoped to the fixed-schema agent only). The "Before" snippets are in
 * before.vue.txt for reference (the migration's starting point, not run).
 * CHANGED: runtime-url "/api/copilotkit" is this repo's own runtime (:8550) and the chat talks to its
 * Claude agent "gen-ui-from-a2ui" — React precedent: its sub-pages use its own runtime /api/copilotkit.
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { appUI } from "./app-ui";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/from-a2ui" subtitle="agent: gen-ui-from-a2ui · acme/flights@1">
    <CopilotKitProvider runtime-url="/api/copilotkit" :generativeUI="{ ui: appUI }">
      <div style="height: 100%">
        <CopilotChat agent-id="gen-ui-from-a2ui" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
