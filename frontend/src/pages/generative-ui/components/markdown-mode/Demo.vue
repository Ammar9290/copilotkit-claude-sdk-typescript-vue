<script setup lang="ts">
/** Markdown mode — "Turn it on", the Vue tab's `src/App.vue`. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/markdown-mode" subtitle="agent: gen-ui-markdown · transport: markdown">
    <!-- [!code highlight:1] -->
    <CopilotKitProvider runtime-url="/api/copilotkit" :generativeUI="{ ui: standardUI, transport: 'markdown' }" :enable-inspector="INSPECTOR_ENABLED">
      <div style="height: 100%">
        <CopilotChat agent-id="gen-ui-markdown" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
