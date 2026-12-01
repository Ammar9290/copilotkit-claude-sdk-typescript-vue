/**
 * `src/shop-ui.ts` from State and actions (Vue tab): the "Show live app state"
 * and "Run your code on a click" samples merged into one catalog — the page
 * shows them as two separate versions of the same file.
 */
import { z } from "zod";
import { createGenerativeUI } from "@copilotkit/vue/v2/generative-ui";
import ProductCard from "./ProductCard.vue";

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} },
    },
  },
});
