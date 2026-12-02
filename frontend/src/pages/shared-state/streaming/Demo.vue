<script setup lang="ts">
/** State Streaming — the page's `src/App.vue`, verbatim inside the harness frame. */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import StreamingDocument from "./StreamingDocument.vue";
</script>

<template>
  <DemoFrame parent-path="/shared-state/streaming" subtitle="agent: writer · write_document → state.document">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED"><!-- CHANGED: :enable-inspector harness toggle -->
      <div class="flex h-full flex-col">
        <StreamingDocument />
        <div class="min-h-0 flex-1"><CopilotChat agent-id="writer" /></div>
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
