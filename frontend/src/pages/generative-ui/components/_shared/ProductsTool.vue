<script setup lang="ts">
/**
 * A frontend tool that returns the product list, so the shop catalogs'
 * "copy every value from a product of a tool result" has a tool result to copy
 * from. Not from the docs — the pages assume your app already has one.
 */
import { z } from "zod";
import { useFrontendTool } from "@copilotkit/vue/v2";
import { PRODUCTS } from "./products";

useFrontendTool({
  name: "get_products",
  description: "List the products in the shop: id, name, price and imageUrl.",
  parameters: z.object({}),
  handler: async () => PRODUCTS,
});
</script>

<template><slot /></template>
