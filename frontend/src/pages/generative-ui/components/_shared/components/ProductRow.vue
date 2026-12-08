<script setup lang="ts">
/**
 * ADDED: NOT DOC CODE. FeaturedProducts.vue (Surfaces page) imports `./ProductRow.vue`, the
 * fallback row it shows until the agent renders into the target, and never publishes it.
 */
import type { Product } from "../product";

defineProps<{ products: Product[] }>();
</script>

<template>
  <div class="flex gap-3 overflow-x-auto" data-testid="product-row">
    <div v-for="p in products" :key="p.id" class="w-36 shrink-0 rounded-lg border border-dashed border-slate-300 p-2 text-xs text-slate-500 dark:border-slate-700">
      {{ p.name }}
    </div>
  </div>
</template>
