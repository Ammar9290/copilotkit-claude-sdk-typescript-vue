<script setup lang="ts">
/**
 * Standard catalog (React docs page, Vue tab). A switch over the page's four Vue setups, each in its
 * own provider (remounted on change): "Use it as it is" (StandardProvider.vue, verbatim), "Add your
 * own components" (extend-ui.ts), "Drop components" (omit-ui.ts), "Replace a component"
 * (override-ui.ts + MyCard.vue). The Chart / Map plugins (`app.use(...)`) are in src/main.ts.
 * CHANGED: runtime-url "/api/copilotkit" is this repo's own runtime (:8550) and the chat talks to its
 * Claude agent "gen-ui-standard-catalog" — React precedent: its sub-pages use its own runtime /api/copilotkit.
 */
import { ref } from "vue";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import StandardProvider from "./StandardProvider.vue";
import { appUI as extendUI } from "./extend-ui";
import { appUI as omitUI } from "./omit-ui";
import { appUI as overrideUI } from "./override-ui";

const MODES = { "as-is": null, extend: extendUI, omit: omitUI, override: overrideUI } as const;
const mode = ref<keyof typeof MODES>("as-is");
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/standard-catalog" subtitle="agent: gen-ui-standard-catalog">
    <div class="flex h-full flex-col">
      <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-2 text-xs dark:border-slate-800">
        <button
          v-for="m in Object.keys(MODES) as (keyof typeof MODES)[]"
          :key="m"
          :data-testid="`standard-catalog-${m}`"
          :class="['rounded-md px-2 py-1 font-mono', mode === m ? 'bg-[var(--accent)] text-white' : 'border border-slate-300 dark:border-slate-700']"
          @click="mode = m"
        >
          {{ m }}
        </button>
      </div>
      <div class="min-h-0 flex-1">
        <StandardProvider v-if="mode === 'as-is'">
          <CopilotChat agent-id="gen-ui-standard-catalog" />
        </StandardProvider>
        <!-- ADDED: the provider for the three appUI variants (the page shows its one-line form on Catalogs). -->
        <CopilotKitProvider v-else :key="mode" runtime-url="/api/copilotkit" :generativeUI="{ ui: MODES[mode]! }">
          <CopilotChat agent-id="gen-ui-standard-catalog" />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
