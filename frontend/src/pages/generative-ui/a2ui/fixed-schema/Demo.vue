<script setup lang="ts">
/**
 * Fixed Schema A2UI. The page is React-only: it builds its catalog with
 * `createCatalog(definitions, renderers, { includeBasicCatalog: true })` from
 * `@copilotkit/a2ui-renderer`, a React package. `@copilotkit/vue` 1.87.0
 * publishes no equivalent; its only public catalog is `vueBasicCatalog`.
 *
 * So this demo passes exactly that — the Vue form of the A2UI page's
 * "Pass a catalog on the provider" — and leaves the result as it is: the
 * backend's fixed schema (backend/src/agents/a2ui_schemas/flight_schema.json)
 * uses Card/Column/Row/Title/Button from the basic catalog, plus custom
 * Airport/Arrow/AirlineBadge/PriceTag components that no Vue catalog defines.
 * No custom catalog is hand-built from @a2ui/web_core internals.
 */
import { CopilotChat, CopilotKitProvider, vueBasicCatalog } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/a2ui/fixed-schema" subtitle="agent: a2ui-fixed-schema · vueBasicCatalog">
    <!-- [!code highlight:1] -->
    <CopilotKitProvider runtime-url="/api/copilotkit" :a2ui="{ catalog: vueBasicCatalog }" :enable-inspector="INSPECTOR_ENABLED">
      <div style="height: 100%">
        <CopilotChat agent-id="a2ui-fixed-schema" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
