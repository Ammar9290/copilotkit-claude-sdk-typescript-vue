<script setup lang="ts">
/**
 * "Starter suggestions": `useConfigureSuggestions` called in a child of
 * `CopilotKitProvider`; the nearest chat surface picks the config up.
 * The page names the composable but publishes no sample, so the config is ours.
 */
import { useConfigureSuggestions } from "@copilotkit/vue/v2";

useConfigureSuggestions({
  suggestions: [
    { title: "Write a haiku", message: "Write me a haiku about Vue." },
    { title: "What can you do?", message: "Tell me in one sentence what you can do." },
  ],
  available: "always",
});
</script>

<template><slot /></template>
