<!-- `src/components/MyCard.vue` from the Standard catalog page, verbatim plus a marker. -->
<template>
  <div class="my-card rounded-2xl border p-6 shadow-sm" data-testid="my-card">
    <slot name="child" />
    <slot name="children" />
  </div>
</template>
