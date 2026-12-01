<script setup lang="ts">
/**
 * The Quickstart's `src/App.vue`: `CopilotKitProvider` pointed at the runtime,
 * a full-height `CopilotChat` inside it.
 *
 * Two deliberate differences, both from the page's own guidance:
 *   - the runtime URL is the absolute cross-origin one the page publishes
 *     (Vite and the runtime run on separate origins, hence `cors: true` on the
 *     runtime), with the port taken from VITE_RUNTIME_ORIGIN;
 *   - the chat names `agent-id="claude_agent"` because the runtime registers
 *     Claude Agent SDK agents instead of the page's `default` BuiltInAgent.
 */
// [!code highlight:2]
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED, RUNTIME_ORIGIN } from "@/lib/runtime";
</script>

<template>
  <DemoFrame parent-path="/quickstart" subtitle="agent: claude_agent · cross-origin runtime">
    <!-- [!code highlight:7] -->
    <CopilotKitProvider :runtime-url="`${RUNTIME_ORIGIN}/api/copilotkit`" :enable-inspector="INSPECTOR_ENABLED">
      <div style="height: 100%">
        <CopilotChat agent-id="claude_agent" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
