<script setup lang="ts">
/**
 * Surfaces (React docs page, Vue tab). Every Vue snippet of the page on one shop page:
 *  - "Add a page target" / "Limit the components": FeaturedProducts.vue (id "featured", :components);
 *  - "Scroll to the surface": a "sidebar-notes" target with :auto-scroll="false", plus the CSS;
 *  - "One target for each item": ProductRecommendations.vue per selected product;
 *  - "When a component fails": ShopProvider.vue (RetryFallback.vue + onError).
 * CHANGED: the provider's runtime-url "/api/copilotkit" is this repo's own Copilot Runtime (:8550 via the
 * Vite proxy) and the chat talks to its Claude agent "gen-ui-surfaces" — the React harness points these
 * sub-pages at its own runtime /api/copilotkit (Claude agent), and deepagents-js/react does the same.
 */
import { ref } from "vue";
import { CopilotSidebar } from "@copilotkit/vue/v2";
import { GenerativeUISurface } from "@copilotkit/vue/v2/generative-ui";
import DemoFrame from "@/components/DemoFrame.vue";
import { PRODUCTS } from "../_shared/product";
import ProductsContext from "../_shared/ProductsContext.vue";
import ShopProvider from "../_shared/ShopProvider.vue";
import FeaturedProducts from "../_shared/components/FeaturedProducts.vue";
import ProductRecommendations from "../_shared/components/ProductRecommendations.vue";

// ADDED: the product page the "One target for each item" snippet sits on (harness UI).
const selected = ref(PRODUCTS[0]);
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components/surfaces" subtitle="agent: gen-ui-surfaces · targets #featured, #recommendations-*, #sidebar-notes">
    <ShopProvider>
      <ProductsContext>
        <main class="h-full overflow-y-auto p-8">
          <h2 class="text-2xl font-semibold">Acme Store</h2>
          <p class="mt-1 text-sm text-slate-500">Home page</p>
          <section class="mt-6 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Featured Products</h3>
            <FeaturedProducts :products="PRODUCTS" />
          </section>
          <section class="mt-6 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Product page</h3>
            <div class="mb-3 flex flex-wrap gap-2 text-xs">
              <button
                v-for="p in PRODUCTS"
                :key="p.id"
                :class="['rounded-full border px-2.5 py-1', p.id === selected.id ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-slate-300 dark:border-slate-700']"
                @click="selected = p"
              >
                {{ p.name }}
              </button>
            </div>
            <p class="text-sm font-medium">{{ selected.name }} · ${{ selected.price }}</p>
            <p class="mb-2 text-xs text-slate-500">You might also like</p>
            <ProductRecommendations :product="selected" />
          </section>
          <section class="mt-6 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Notes</h3>
            <GenerativeUISurface id="sidebar-notes" :auto-scroll="false" />
          </section>
        </main>
        <CopilotSidebar agent-id="gen-ui-surfaces" :default-open="true" />
      </ProductsContext>
    </ShopProvider>
  </DemoFrame>
</template>

<style>
[data-generative-ui-surface] {
  scroll-margin-top: 6rem;
}
</style>
