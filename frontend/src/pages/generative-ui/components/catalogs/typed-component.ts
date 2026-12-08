// Catalogs page, "Type your components" (Vue tab), verbatim. Not mounted: it shows the typing only
// (`props.color` is the page's intended type error).
import { h } from "vue";
import type { GenerativeUIComponentProps } from "@copilotkit/vue/v2/generative-ui";
import { shopUI } from "../_shared/shop-ui"; // ADDED: the snippet refers to shopUI without importing it

function ProductCard(props: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  props.price; // number
  props.color; // type error: not a prop of ProductCard
  return h("article", props.name);
}

export { ProductCard }; // ADDED: keeps the unused function from being flagged
