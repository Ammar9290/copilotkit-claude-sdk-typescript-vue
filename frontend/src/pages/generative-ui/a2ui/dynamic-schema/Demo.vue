<script setup lang="ts">
/**
 * Dynamic Schema A2UI. The page is React-only. Its runtime half is
 * framework-neutral and is used as published — "Enable on the runtime without
 * a catalog": `a2ui: { injectA2UITool: true }` (the /api/copilotkit-a2ui
 * runtime). The frontend half uses the Vue provider's `:a2ui` prop with the
 * package's `vueBasicCatalog`, the Vue counterpart of the page's React prop.
 */
import { CopilotChat, CopilotKitProvider, vueBasicCatalog } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/a2ui/dynamic-schema" subtitle="agent: a2ui-dynamic-schema · /api/copilotkit-a2ui">
    <!-- [!code highlight:1] -->
    <CopilotKitProvider runtime-url="/api/copilotkit-a2ui" :a2ui="{ catalog: vueBasicCatalog }" :enable-inspector="INSPECTOR_ENABLED">
      <div style="height: 100%">
        <CopilotChat agent-id="a2ui-dynamic-schema" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
