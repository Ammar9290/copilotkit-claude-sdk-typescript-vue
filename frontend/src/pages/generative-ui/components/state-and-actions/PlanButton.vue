<script setup lang="ts">
/** ADDED: NOT DOC CODE. "Send a click to the agent" gives the `onChoose` event and no component. */
const props = defineProps<{ plan: string; onChoose?: (args: { plan: string }) => Promise<unknown> }>();
</script>

<template>
  <button class="rounded border px-3 py-1.5 text-sm" @click="props.onChoose?.({ plan })">Choose {{ plan }}</button>
</template>
