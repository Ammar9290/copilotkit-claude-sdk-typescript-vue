<script setup lang="ts">
/** State Rendering — the page's `src/App.vue`: progress view beside the chat, same agent. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import ResearchProgress from "./ResearchProgress.vue";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/state-rendering" subtitle="agent: researcher · write_document streams into state">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <div class="grid h-full grid-cols-1 md:grid-cols-[1fr_26rem]">
        <!-- [!code highlight:2] -->
        <ResearchProgress />
        <div class="min-h-0 border-l border-slate-200 dark:border-slate-800"><CopilotChat agent-id="researcher" /></div>
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
