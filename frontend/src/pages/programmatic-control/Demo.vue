<script setup lang="ts">
/** The page's `src/App.vue`: a provider, `AgentTrigger` and a `CopilotChat` on the same agent. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import AgentTrigger from "./AgentTrigger.vue";
</script>

<template>
  <DemoFrame parent-path="/programmatic-control" subtitle="agent: programmatic-control">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <AgentTrigger />
      <CopilotChat agent-id="programmatic-control" /><!-- CHANGED: doc uses agent-id="sales"; harness agent id -->
    </CopilotKitProvider>
  </DemoFrame>
</template>
