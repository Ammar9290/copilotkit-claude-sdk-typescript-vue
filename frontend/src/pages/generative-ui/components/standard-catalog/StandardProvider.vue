<script setup lang="ts">
// Standard catalog page, "Use it as it is" (Vue tab), verbatim.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/copilotkit" :generativeUI="{ ui: standardUI }">
    <slot />
  </CopilotKitProvider>
</template>
