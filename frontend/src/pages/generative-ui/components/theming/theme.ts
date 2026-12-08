// Theming page, "The variables" (Vue tab): a theme typed in its own file, verbatim.
import type { GenerativeUITheme } from "@copilotkit/vue/v2/generative-ui";

export const theme: GenerativeUITheme = { "--a2ui-color-accent": "#d97706" };

// "Colors for each mode" and "The map" (shared fragments of `theme`), kept here for reference; the
// mounted provider is ThemedProvider.vue, as the Vue tab gives it.
// ADDED: wrapped in a typed const so the fragments compile.
export const modeTheme: GenerativeUITheme = {
  "--a2ui-color-accent": "#d97706",
  dark: {
    "--a2ui-color-panel": "#1f2937",
    "--a2ui-color-surface": "#111827",
  },
};
export const mapTheme: GenerativeUITheme = {
  mapStyle: "https://tiles.example.com/light.json",
  dark: { mapStyle: "https://tiles.example.com/dark.json" },
};
