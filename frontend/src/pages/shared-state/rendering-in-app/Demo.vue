<script setup lang="ts">
/** "Put it anywhere in your layout": canvas as primary content, chat beside it. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import Canvas from "./Canvas.vue";
</script>

<template>
  <DemoFrame parent-path="/shared-state/rendering-in-app" subtitle="agent: shared-state-rendering-in-app">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <div class="app-shell grid h-full grid-cols-1 md:grid-cols-[1fr_26rem]">
        <Canvas />
        <div class="min-h-0 border-l border-slate-200 dark:border-slate-800"><CopilotChat agent-id="shared-state-rendering-in-app" /></div>
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
