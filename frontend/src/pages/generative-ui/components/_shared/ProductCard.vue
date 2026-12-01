<script setup lang="ts">
/** `src/components/ProductCard.vue` from the Catalogs page (Vue tab), plus styling. */
defineProps<{ name: string; price: number; imageUrl: string }>();
</script>

<template>
  <article class="product-card rounded-lg border border-slate-200 p-2 dark:border-slate-700" data-testid="product-card">
    <img :src="imageUrl" :alt="name" class="w-full rounded" />
    <h4 class="mt-1 text-sm font-medium">{{ name }}</h4>
    <p class="text-sm text-slate-600 dark:text-slate-400">{{ "$" + price }}</p>
  </article>
</template>
