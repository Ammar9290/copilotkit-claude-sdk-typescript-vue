<script setup lang="ts">
/** The "Airport" component the Adopt from A2UI page converts. Its markup is not published; this is ours. */
defineProps<{ code: string; city: string }>();
</script>

<template>
  <div class="inline-flex flex-col items-center rounded-lg border border-slate-200 px-4 py-2 dark:border-slate-700" data-testid="airport">
    <span class="text-2xl font-bold tracking-wider">{{ code }}</span>
    <span class="text-xs text-slate-500">{{ city }}</span>
  </div>
</template>
