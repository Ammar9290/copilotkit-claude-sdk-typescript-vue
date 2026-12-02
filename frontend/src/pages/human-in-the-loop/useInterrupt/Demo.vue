<script setup lang="ts">
/**
 * Pausing the Agent for Input — "Provider setup" (`src/App.vue`), verbatim
 * inside the harness frame. `MeetingTool.vue` renders the doc's bare
 * `<CopilotChat />`, so the tree is scoped to this page's agent with
 * CopilotChatConfigurationProvider. The page's `ApprovalPanel.vue` (useInterrupt
 * standard flow) is mounted too; ClaudeAgentAdapter emits no runtime interrupts.
 */
import { CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import ApprovalPanel from "./ApprovalPanel.vue";
import MeetingTool from "./MeetingTool.vue";
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop/useInterrupt" subtitle="agent: hitl-use-interrupt · useHumanInTheLoop schedule_meeting">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED"><!-- CHANGED: :enable-inspector harness toggle -->
      <CopilotChatConfigurationProvider agent-id="hitl-use-interrupt"><!-- ADDED: harness agent id (doc uses the default agent) -->
        <div class="flex h-full flex-col">
          <ApprovalPanel /><!-- ADDED: the page's Approve / Cancel example -->
          <div class="min-h-0 flex-1"><MeetingTool /></div>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>
