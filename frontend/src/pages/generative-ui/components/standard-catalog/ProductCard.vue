<script setup lang="ts">
/** ADDED: NOT DOC CODE. "Add your own components" registers a ProductCard it does not show here. */
defineProps<{ name: string; price: number }>();
</script>

<template>
  <article class="rounded-md border border-dashed border-amber-500 px-3 py-2">
    <p class="font-medium">{{ name }}</p>
    <p class="text-sm">{{ "$" + price }}</p>
  </article>
</template>
