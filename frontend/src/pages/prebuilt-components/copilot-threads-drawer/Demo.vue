<script setup lang="ts">
/**
 * Threads Drawer: "src/App.vue with a toolbar button", verbatim apart from
 *   - the runtime path (this harness's Intelligence-backed threads runtime),
 *   - the agent id,
 *   - `public-license-key`, which reads VITE_COPILOTKIT_PUBLIC_LICENSE_KEY
 *     instead of the page's "ck_pub_..." placeholder. Without a real key the
 *     drawer shows its locked view — kept as-is, not worked around.
 */
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotKitProvider,
  CopilotThreadsDrawer,
} from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import NewConversationButton from "./NewConversationButton.vue";

const publicLicenseKey = import.meta.env.VITE_COPILOTKIT_PUBLIC_LICENSE_KEY as string | undefined;
</script>

<template>
  <DemoFrame parent-path="/prebuilt-components/copilot-threads-drawer" subtitle="agent: threads-drawer · /api/copilotkit-threads">
    <CopilotKitProvider
      runtime-url="/api/copilotkit-threads"
      :public-license-key="publicLicenseKey"
      :enable-inspector="INSPECTOR_ENABLED"
    >
      <CopilotChatConfigurationProvider agent-id="threads-drawer">
        <!-- [!code highlight:7] -->
        <div style="display: flex; height: 100%">
          <CopilotThreadsDrawer />
          <main style="flex: 1; display: flex; flex-direction: column; min-width: 0">
            <header class="border-b border-slate-200 px-4 py-2 dark:border-slate-800"><NewConversationButton /></header>
            <div class="min-h-0 flex-1"><CopilotChat /></div>
          </main>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>
