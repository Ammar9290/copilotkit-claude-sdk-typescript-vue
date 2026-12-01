<script setup lang="ts">
/** A chat and an AG-UI event log on the same runtime-proxied agent. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import EventLog from "./EventLog.vue";
</script>

<template>
  <DemoFrame parent-path="/backend/ag-ui" subtitle="agent: ag-ui-events · agent.subscribe(...)">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <div class="grid h-full grid-cols-1 md:grid-cols-[1fr_24rem]">
        <div class="min-h-0"><CopilotChat agent-id="ag-ui-events" /></div>
        <div class="min-h-0 border-l border-slate-200 dark:border-slate-800"><EventLog /></div>
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
