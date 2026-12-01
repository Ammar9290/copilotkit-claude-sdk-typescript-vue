<script setup lang="ts">
/**
 * Catalogs: `shopUI` on the provider (the page's one-line Vue provider sample)
 * and, beside the chat, the JSON from "Export the catalog for other A2UI tools".
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { exportA2UICatalog } from "@copilotkit/vue/v2/generative-ui";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import ProductsTool from "../_shared/ProductsTool.vue";
import { shopUI } from "../_shared/shop-ui";

// The page's call, verbatim. In @copilotkit/vue 1.87.0 the catalog returned by
// the Vue `createGenerativeUI` does not typecheck against `exportA2UICatalog`'s
// parameter (README §9), so the argument is widened — the runtime call is unchanged.
const catalog = JSON.stringify(exportA2UICatalog(shopUI as never, { title: "Acme shop" }), null, 2);
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/catalogs" subtitle="agent: gen-ui-catalogs · acme/shop@1">
    <!-- [!code highlight:1] -->
    <CopilotKitProvider runtime-url="/api/copilotkit" :generativeUI="{ ui: shopUI }" :enable-inspector="INSPECTOR_ENABLED">
      <ProductsTool>
        <div class="grid h-full grid-cols-1 md:grid-cols-[1fr_22rem]">
          <div class="min-h-0"><CopilotChat agent-id="gen-ui-catalogs" /></div>
          <aside class="hidden min-h-0 overflow-auto border-l border-slate-200 bg-slate-950 p-3 md:block dark:border-slate-800">
            <p class="mb-2 font-mono text-xs text-slate-400">exportA2UICatalog(shopUI)</p>
            <pre class="text-[11px] leading-snug text-slate-200">{{ catalog }}</pre>
          </aside>
        </div>
      </ProductsTool>
    </CopilotKitProvider>
  </DemoFrame>
</template>
