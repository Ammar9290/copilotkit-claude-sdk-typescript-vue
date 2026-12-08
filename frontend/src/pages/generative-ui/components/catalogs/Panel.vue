<script setup lang="ts">
/** ADDED: NOT DOC CODE. "Positional parameter order" uses a Panel component it never shows. */
defineProps<{ title: string; color?: string }>();
</script>

<template>
  <section :style="{ borderColor: color }" class="rounded-lg border p-3">
    <h4 class="mb-2 font-medium">{{ title }}</h4>
    <slot name="children" />
  </section>
</template>
