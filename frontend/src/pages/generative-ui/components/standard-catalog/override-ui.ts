// Standard catalog page, "Replace a component" (Vue tab), verbatim.
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui";
import MyCard from "./MyCard.vue";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  overrides: { Card: { component: MyCard } },
  components: {},
});
