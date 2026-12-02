<script setup lang="ts">
/**
 * WebMCP — "Vue frontend tool": `OrderSearch.vue` mounted inside the provider,
 * beside a chat so the CopilotKit agent can call the same handler.
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import OrderSearch from "./OrderSearch.vue";
</script>

<template>
  <DemoFrame parent-path="/webmcp" subtitle="agent: webmcp · useFrontendTool searchOrders (webmcp)">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED"><!-- ADDED: harness provider -->
      <OrderSearch />
      <div class="h-full"><CopilotChat agent-id="webmcp" /></div><!-- ADDED: harness chat -->
    </CopilotKitProvider>
  </DemoFrame>
</template>
