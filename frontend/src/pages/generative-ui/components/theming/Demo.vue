<script setup lang="ts">
/**
 * Theming (React docs page, Vue tab): ThemedProvider.vue (`theme` on the provider), the page's
 * index.html dark-mode script and its `.a2ui-surface` CSS. CHANGED: the index.html script is run
 * here, for this route's lifetime only, because the harness app's index.html serves every route.
 * CHANGED: runtime-url "/api/copilotkit" is this repo's own runtime (:8550) and the chat talks to its
 * Claude agent "gen-ui-theming" — React precedent: its sub-pages use its own runtime /api/copilotkit.
 */
import { onBeforeUnmount } from "vue";
import { CopilotChat } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import ThemedProvider from "./ThemedProvider.vue";

// The page's index.html <script>, verbatim inside the IIFE body.
const media = matchMedia("(prefers-color-scheme: dark)");
const apply = () => document.documentElement.classList.toggle("dark", media.matches);
apply();
media.addEventListener("change", apply);
onBeforeUnmount(() => {
  media.removeEventListener("change", apply); // ADDED: undo on leaving the route
});
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/theming" subtitle="agent: gen-ui-theming · accent #d97706">
    <ThemedProvider>
      <div style="height: 100%">
        <CopilotChat agent-id="gen-ui-theming" />
      </div>
    </ThemedProvider>
  </DemoFrame>
</template>

<style>
/* "Set variables in CSS", verbatim. */
.a2ui-surface {
  --a2ui-color-accent: #d97706;
}
</style>
