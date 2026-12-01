<script setup lang="ts">
/**
 * MCP Apps — "No frontend renderer needed": the page's `src/App.vue`, a plain
 * `CopilotChat`. All wiring is on the runtime (`mcpApps.servers`, see
 * backend/src/runtime-server.ts → /api/copilotkit-mcp-apps).
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/mcp-apps" subtitle="agent: mcp-apps · /api/copilotkit-mcp-apps">
    <!-- [!code highlight:3] -->
    <CopilotKitProvider runtime-url="/api/copilotkit-mcp-apps" :enable-inspector="INSPECTOR_ENABLED">
      <main style="height: 100%"><CopilotChat agent-id="mcp-apps" /></main>
    </CopilotKitProvider>
  </DemoFrame>
</template>
