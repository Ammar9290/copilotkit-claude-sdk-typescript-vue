<script setup lang="ts">
/**
 * Use any model router — the frontend is a plain chat; the page's code is the
 * runtime's `BuiltInAgent({ type: "aisdk", factory })`, registered as
 * `default` on /api/copilotkit-model-router (backend/src/runtime-server.ts).
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
</script>

<template>
  <DemoFrame parent-path="/backend/custom-agent" subtitle="BuiltInAgent aisdk · OpenAI · /api/copilotkit-model-router">
    <CopilotKitProvider runtime-url="/api/copilotkit-model-router" :enable-inspector="INSPECTOR_ENABLED">
      <div style="height: 100%"><CopilotChat /></div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
