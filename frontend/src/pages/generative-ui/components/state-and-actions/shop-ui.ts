/**
 * State and actions (Vue tab): `src/shop-ui.ts`. The page shows this file twice — once with `state` +
 * `bind` ("Show live app state"), once with `functions` + `events` ("Run your code on a click") — and
 * adds the `writable` CheckoutForm and the `onChoose` event as fragments. CHANGED: merged into one
 * catalog, every key as published, so one provider runs them together.
 */
import { z } from "zod"; // ADDED: imports the snippets leave out
import { createGenerativeUI } from "@copilotkit/vue/v2/generative-ui"; // ADDED
import CheckoutForm from "./CheckoutForm.vue"; // ADDED
import PlanButton from "./PlanButton.vue"; // ADDED
import ProductCard from "./ProductCard.vue"; // ADDED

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
    // "Send a click to the agent": the page's `events` fragment, on an ADDED component.
    PlanButton: {
      component: PlanButton,
      props: z.object({ plan: z.string() }), // ADDED
      events: {
        onChoose: {
          description: "The user picked a plan",
          parameters: z.object({ plan: z.string() }),
        },
      },
    },
    // "Keep what the user types": as published.
    CheckoutForm: {
      component: CheckoutForm,
      props: z.object({ email: z.string().optional() }),
      writable: ["email"],
    },
  },
});
