<script setup lang="ts">
/** HITL Overview — mount the registration component beneath the provider, beside a chat. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import MeetingApproval from "./MeetingApproval.vue";
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop" subtitle="agent: hitl-in-chat · useHumanInTheLoop schedule_meeting">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <div class="flex h-full flex-col">
        <MeetingApproval />
        <div class="min-h-0 flex-1"><CopilotChat agent-id="hitl-in-chat" /></div>
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
