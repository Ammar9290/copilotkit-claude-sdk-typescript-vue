// Catalogs page, "Export the catalog for other A2UI tools" (Vue tab).
import { exportA2UICatalog } from "@copilotkit/vue/v2/generative-ui";
import { appUI } from "./app-ui"; // ADDED: the snippet's appUI is the "Combine catalogs" one
import { ui } from "./panel-ui"; // ADDED: "Positional parameter order" — its export is shown too

export const catalog = exportA2UICatalog(appUI, { title: "Acme app" }); // CHANGED: `export` so the demo can show it
// CHANGED: this module runs in the browser, which has no `fs`; the demo shows the JSON on the page instead.
// fs.writeFileSync("acme-catalog.json", JSON.stringify(catalog, null, 2));

export const panelCatalog = exportA2UICatalog(ui); // ADDED: "exportA2UICatalog(ui) emits Panel.properties in the order …"
