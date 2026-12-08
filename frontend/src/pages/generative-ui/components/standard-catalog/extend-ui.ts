// Standard catalog page, "Add your own components" (Vue tab).
import { z } from "zod"; // ADDED
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui";
import ProductCard from "./ProductCard.vue"; // ADDED: the page never defines ProductCard here

// ADDED: NOT DOC CODE. The snippet uses `productSchema` without defining it.
const productSchema = z.object({ name: z.string(), price: z.number() });

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  components: {
    ProductCard: { component: ProductCard, props: productSchema },
  },
});
