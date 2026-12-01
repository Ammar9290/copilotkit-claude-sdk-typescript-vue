<script setup lang="ts">
/**
 * "Provider setup" — the page's `src/App.vue`. The page relies on the agent
 * named `default`; this harness names agents per page, so the tree is scoped
 * with `CopilotChatConfigurationProvider agent-id` (the Headless UI page's
 * pattern). Without it the doc's `useInterrupt({ renderInChat: false })`
 * looks up `default` and throws "Agent 'default' not found".
 */
import { CopilotChat, CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import GovernedActionApproval from "./GovernedActionApproval.vue";
import GovernedActionTool from "./GovernedActionTool.vue";
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop/governed-actions" subtitle="agent: governed-actions">
    <!-- [!code highlight:7] -->
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <CopilotChatConfigurationProvider agent-id="governed-actions">
        <div class="flex h-full flex-col">
          <GovernedActionApproval />
          <GovernedActionTool />
          <div class="min-h-0 flex-1"><CopilotChat /></div>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>
