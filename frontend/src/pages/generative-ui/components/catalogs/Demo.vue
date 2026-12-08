<script setup lang="ts">
/**
 * Catalogs (React docs page, Vue tab): `shopUI` (src/shop-ui.ts + ProductGrid.vue + ProductCard.vue,
 * in ../_shared) on the provider, as the page's one-line Vue provider sample. Beside the chat, the
 * JSON of "Export the catalog for other A2UI tools" for the "Combine catalogs" appUI (app-ui.ts).
 * CHANGED: runtime-url "/api/copilotkit" is this repo's own runtime (:8550) and the chat talks to its
 * Claude agent "gen-ui-catalogs" — React precedent: its sub-pages use its own runtime /api/copilotkit.
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import ProductsContext from "../_shared/ProductsContext.vue";
import { shopUI } from "../_shared/shop-ui";
import { catalog, panelCatalog } from "./export-catalog";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/catalogs" subtitle="agent: gen-ui-catalogs · acme/shop@1">
    <CopilotKitProvider runtime-url="/api/copilotkit" :generativeUI="{ ui: shopUI }">
      <ProductsContext>
        <div class="grid h-full grid-cols-1 md:grid-cols-[1fr_22rem]">
          <div class="min-h-0"><CopilotChat agent-id="gen-ui-catalogs" /></div>
          <aside class="hidden min-h-0 overflow-auto border-l border-slate-200 bg-slate-950 p-3 md:block dark:border-slate-800">
            <p class="mb-2 font-mono text-xs text-slate-400">exportA2UICatalog(appUI, { title: "Acme app" })</p>
            <pre class="text-[11px] leading-snug text-slate-200">{{ JSON.stringify(catalog, null, 2) }}</pre>
            <p class="my-2 font-mono text-xs text-slate-400">exportA2UICatalog(ui) — parameterOrder</p>
            <pre class="text-[11px] leading-snug text-slate-200">{{ JSON.stringify(panelCatalog, null, 2) }}</pre>
          </aside>
        </div>
      </ProductsContext>
    </CopilotKitProvider>
  </DemoFrame>
</template>
