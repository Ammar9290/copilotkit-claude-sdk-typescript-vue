<script setup lang="ts">
/**
 * ADDED: NOT DOC CODE. The shop catalogs tell the agent to "copy every value from a product of a tool
 * result", and the pages publish no product source. The product list is handed to the agent as context
 * (useAgentContext), so it renders in one run without a tool round trip.
 */
import { useAgentContext } from "@copilotkit/vue/v2";
import { PRODUCTS } from "./product";

useAgentContext({
  description: "The products in the shop (id, name, price, imageUrl). Copy values from here into ProductCard.",
  value: PRODUCTS,
});
</script>

<template><slot /></template>
