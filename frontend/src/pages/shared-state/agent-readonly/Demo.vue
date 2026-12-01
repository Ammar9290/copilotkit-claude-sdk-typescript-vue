<script setup lang="ts">
/** The page's `src/App.vue`. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import WorkspaceContext from "./WorkspaceContext.vue";
</script>

<template>
  <DemoFrame parent-path="/shared-state/agent-readonly" subtitle="agent: readonly-context · useAgentContext">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <div class="flex h-full flex-col">
        <WorkspaceContext />
        <div class="min-h-0 flex-1"><CopilotChat agent-id="readonly-context" /></div>
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
