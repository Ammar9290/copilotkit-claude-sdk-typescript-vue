<script setup lang="ts">
/**
 * Inspector: "Inspector appears by default in development builds of React,
 * Vue, and Angular". The page's only code is React; its prose gives the Vue
 * switch — `:enable-inspector="false"` — which the toggle below drives.
 *
 * Remounting the provider (`:key`) is how the toggle takes effect, since the
 * prop is read when the provider sets up.
 */
import { ref } from "vue";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";

const enabled = ref(true);
</script>

<template>
  <DemoFrame parent-path="/inspector" subtitle="agent: inspector">
    <div class="flex h-full flex-col">
      <label class="flex items-center gap-2 border-b border-slate-200 px-4 py-2 text-sm dark:border-slate-800">
        <input v-model="enabled" type="checkbox" data-testid="inspector-toggle" />
        <code>:enable-inspector="{{ enabled }}"</code>
        <span class="text-xs text-slate-500">— look for the launcher in the corner</span>
      </label>
      <div class="min-h-0 flex-1">
        <!-- [!code highlight:3] -->
        <CopilotKitProvider :key="String(enabled)" runtime-url="/api/copilotkit" :enable-inspector="enabled">
          <CopilotChat agent-id="inspector" />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
