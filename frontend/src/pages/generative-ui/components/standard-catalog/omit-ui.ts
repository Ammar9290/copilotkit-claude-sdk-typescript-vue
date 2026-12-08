// Standard catalog page, "Drop components" (shared snippet).
import { createGenerativeUI, standardUI } from "@copilotkit/vue/v2/generative-ui"; // ADDED: imports the snippet leaves out

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});
