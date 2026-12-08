// Catalogs page, "Positional parameter order" (shared snippet, written in tsx for every framework).
import { z } from "zod"; // ADDED: imports the snippet leaves out
import { createGenerativeUI } from "@copilotkit/vue/v2/generative-ui"; // ADDED
import Panel from "./Panel.vue"; // ADDED: the page never defines Panel

export const ui = createGenerativeUI({ // CHANGED: `export` so export-catalog.ts can use it
  id: "acme/panel@1",
  components: {
    Panel: {
      component: Panel,
      props: z.object({ title: z.string(), color: z.string().optional() }),
      slots: { children: "multiple" },
      parameterOrder: ["title", "children"],
    },
  },
});
