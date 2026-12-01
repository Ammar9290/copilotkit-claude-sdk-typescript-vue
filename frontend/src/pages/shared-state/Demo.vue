<script setup lang="ts">
/** Shared State — "Rendering shared state in the UI", the page's `src/App.vue`. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import SharedWorkspace from "./SharedWorkspace.vue";
</script>

<template>
  <DemoFrame parent-path="/shared-state" subtitle="agent: shared-state-read-write · backend tool set_notes">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <div class="grid h-full grid-cols-1 md:grid-cols-[22rem_1fr]">
        <div class="min-h-0 overflow-y-auto border-r border-slate-200 dark:border-slate-800"><SharedWorkspace /></div>
        <div class="min-h-0"><CopilotChat agent-id="shared-state-read-write" /></div>
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
