// Catalogs page, "Combine catalogs" (Vue tab). The snippet uses `cartUI`, `Hero` and `z` without
// defining or importing them; the ADDED lines below supply the smallest stand-ins.
import { z } from "zod"; // ADDED: the snippet uses z without importing it
import { defineComponent, h } from "vue"; // ADDED: for the stand-ins below
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui";
import { shopUI as cartUI } from "../_shared/shop-ui"; // ADDED: the page never defines cartUI; the page's own catalog stands in

// ADDED: NOT DOC CODE. The page registers a `Hero` component it never shows.
const Hero = defineComponent({
  props: { title: { type: String, required: true } },
  setup: (props) => () => h("h2", { class: "text-2xl font-semibold" }, props.title),
});

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI, cartUI],
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});
