<script setup lang="ts">
/**
 * Prebuilt Components: the page's three surfaces, one per tab, all on the same
 * agent. "Drop-in chat" is the page's sample (`CopilotChat agent-id=...`);
 * `CopilotSidebar` and `CopilotPopup` are the two other surfaces it names.
 */
import { ref } from "vue";
import { CopilotChat, CopilotKitProvider, CopilotPopup, CopilotSidebar } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import Suggestions from "./Suggestions.vue";

const tabs = ["CopilotChat", "CopilotSidebar", "CopilotPopup"] as const;
const tab = ref<(typeof tabs)[number]>("CopilotChat");
</script>

<template>
  <DemoFrame parent-path="/prebuilt-components" subtitle="agent: prebuilt-components">
    <CopilotKitProvider runtime-url="/api/copilotkit" :enable-inspector="INSPECTOR_ENABLED">
      <Suggestions>
        <div class="flex h-full flex-col">
          <div class="flex gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800" role="tablist">
            <button
              v-for="t in tabs"
              :key="t"
              type="button"
              role="tab"
              :aria-selected="tab === t"
              :class="[
                'rounded-md px-3 py-1 font-mono text-xs',
                tab === t ? 'bg-[var(--accent)] text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
              ]"
              @click="tab = t"
            >
              {{ t }}
            </button>
          </div>

          <div class="relative min-h-0 flex-1">
            <div v-if="tab === 'CopilotChat'" class="h-full">
              <CopilotChat agent-id="prebuilt-components" />
            </div>

            <main v-else-if="tab === 'CopilotSidebar'" class="h-full overflow-y-auto p-10">
              <h2 class="text-xl font-semibold">Your app</h2>
              <p class="mt-2 max-w-prose text-sm text-slate-600 dark:text-slate-400">
                A docked, collapsible surface. Close it with its header button and reopen it from the launcher.
              </p>
              <CopilotSidebar agent-id="prebuilt-components" :default-open="true" />
            </main>

            <main v-else class="h-full overflow-y-auto p-10">
              <h2 class="text-xl font-semibold">Your app</h2>
              <p class="mt-2 max-w-prose text-sm text-slate-600 dark:text-slate-400">
                A floating launcher in the corner opens an overlay chat.
              </p>
              <CopilotPopup agent-id="prebuilt-components" />
            </main>
          </div>
        </div>
      </Suggestions>
    </CopilotKitProvider>
  </DemoFrame>
</template>
