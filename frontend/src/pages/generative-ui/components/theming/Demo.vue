<script setup lang="ts">
/**
 * Theming: the Vue tab's provider sample, plus "Colors for each mode" (`dark`).
 * Dark mode follows the `.dark` class the page's index.html snippet toggles;
 * this harness toggles it from `prefers-color-scheme` in the same way.
 */
import { onBeforeUnmount } from "vue";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI, type GenerativeUITheme } from "@copilotkit/vue/v2/generative-ui";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";

// [!code highlight:9]
const theme: GenerativeUITheme = {
  "--a2ui-color-accent": "#d97706",
  "--a2ui-font-family": "Inter, sans-serif",
  "--a2ui-radius-md": "10px",
  dark: {
    "--a2ui-color-panel": "#1f2937",
    "--a2ui-color-surface": "#111827",
  },
};

// The page's index.html script, scoped to this demo's lifetime.
const media = matchMedia("(prefers-color-scheme: dark)");
const apply = () => document.documentElement.classList.toggle("dark", media.matches);
apply();
media.addEventListener("change", apply);
onBeforeUnmount(() => {
  media.removeEventListener("change", apply);
  document.documentElement.classList.remove("dark");
});
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/theming" subtitle="agent: gen-ui-theming · accent #d97706">
    <CopilotKitProvider runtime-url="/api/copilotkit" :generativeUI="{ ui: standardUI, theme }" :enable-inspector="INSPECTOR_ENABLED">
      <div style="height: 100%">
        <CopilotChat agent-id="gen-ui-theming" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
