<script setup lang="ts">
/**
 * Surfaces: a home page with a "featured" page target, the provider's error
 * boundary from "When a component fails", and a sidebar chat to ask from.
 */
import { CopilotKitProvider, CopilotSidebar } from "@copilotkit/vue/v2";
import type { GenerativeUIErrorInfo } from "@copilotkit/vue/v2/generative-ui";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";
import { PRODUCTS } from "../_shared/products";
import ProductsTool from "../_shared/ProductsTool.vue";
import { shopUI } from "../_shared/shop-ui";
import FeaturedProducts from "./FeaturedProducts.vue";
import RetryFallback from "./RetryFallback.vue";

function onError(info: GenerativeUIErrorInfo) {
  console.warn(info.kind, info.surfaceId, info.error.message);
}
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/surfaces" subtitle="agent: gen-ui-surfaces · page target #featured">
    <!-- [!code highlight:5] -->
    <CopilotKitProvider
      runtime-url="/api/copilotkit"
      :generativeUI="{ ui: shopUI, errorBoundary: { onError, fallback: RetryFallback } }"
      :enable-inspector="INSPECTOR_ENABLED"
    >
      <ProductsTool>
        <main class="h-full overflow-y-auto p-8">
          <h2 class="text-2xl font-semibold">Acme Store</h2>
          <p class="mt-1 text-sm text-slate-500">Home page</p>
          <section class="mt-6 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Featured Products</h3>
            <FeaturedProducts :products="PRODUCTS" />
          </section>
        </main>
        <CopilotSidebar agent-id="gen-ui-surfaces" :default-open="true" />
      </ProductsTool>
    </CopilotKitProvider>
  </DemoFrame>
</template>
