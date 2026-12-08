import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: { port: 5191, strictPort: true }, // CHANGED: harness port 5191 (Vite default 5173), QA-RULES §4
});
