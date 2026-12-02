<script setup lang="ts">
/**
 * Headless Interrupts — "Provider setup" (`src/App.vue`), verbatim inside the
 * harness frame. The doc's bare `<CopilotChat />` targets the agent `default`;
 * the tree is scoped to this page's agent with CopilotChatConfigurationProvider.
 */
import { CopilotChat, CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import HeadlessApprovalPanel from "./HeadlessApprovalPanel.vue";
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop/headless" subtitle="agent: hitl-headless · useHumanInTheLoop request_approval">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED"><!-- CHANGED: :enable-inspector harness toggle -->
      <CopilotChatConfigurationProvider agent-id="hitl-headless"><!-- ADDED: harness agent id (doc uses the default agent) -->
        <div class="flex h-full flex-col">
          <HeadlessApprovalPanel />
          <div class="min-h-0 flex-1"><CopilotChat /></div>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>
