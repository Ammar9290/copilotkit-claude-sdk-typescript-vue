<script setup lang="ts">
/**
 * Thread & History Lifecycle: mint → run → switch/start → hydrate, with the
 * live threadId on screen. Server-side replay comes from the Intelligence
 * runtime; manual hydration is the page's `RestoreHistory.vue`.
 */
import { ref } from "vue";
import { CopilotChat, CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import RestoreHistory from "./RestoreHistory.vue";
import ThreadControls from "./ThreadControls.vue";

const hydrate = ref(false);
</script>

<template>
  <DemoFrame parent-path="/threads-lifecycle" subtitle="agent: threads-lifecycle · /api/copilotkit-threads">
    <CopilotKitProvider runtime-url="/api/copilotkit-threads" :enable-inspector="INSPECTOR_ENABLED">
      <CopilotChatConfigurationProvider agent-id="threads-lifecycle">
        <div class="flex h-full flex-col">
          <ThreadControls />
          <label class="flex items-center gap-2 border-b border-slate-200 px-4 py-1.5 text-xs text-slate-600 dark:border-slate-800">
            <input v-model="hydrate" type="checkbox" /> Hydrate manually with <code>setMessages</code> (RestoreHistory.vue)
          </label>
          <RestoreHistory v-if="hydrate" thread-id="manual-demo" />
          <div class="min-h-0 flex-1"><CopilotChat /></div>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>
