<script setup lang="ts">
/**
 * Copilot Runtime — "Connecting to an AG-UI agent directly": the page's
 * `src/App.vue`, verbatim except the URL and key. The provider has no
 * `runtime-url`; the HttpAgent talks to the Claude Agent SDK server itself
 * (through Vite's `/agent` proxy, so no CORS is needed on the agent server).
 */
import { HttpAgent } from "@ag-ui/client";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";

// [!code highlight:3]
const myAgent = new HttpAgent({
  url: "/agent/copilot-runtime-direct",
});
</script>

<template>
  <DemoFrame parent-path="/backend/copilot-runtime" subtitle="agents__unsafe_dev_only · no runtime in between">
    <!-- [!code highlight:3] -->
    <CopilotKitProvider :agents__unsafe_dev_only="{ 'copilot-runtime-direct': myAgent }" :enable-inspector="INSPECTOR_ENABLED">
      <div style="height: 100%"><CopilotChat agent-id="copilot-runtime-direct" /></div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
