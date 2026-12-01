import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig, loadEnv } from "vite";

/**
 * Vite serves the Vue app on :5173. The Copilot Runtime is a separate Node
 * process (backend/src/runtime-server.ts) — exactly the Vue Quickstart's shape.
 *
 * Two ways the browser reaches it, both from the docs:
 *   - the Quickstart demo uses the absolute cross-origin URL with `cors: true`
 *     on the runtime, as that page publishes;
 *   - every other page uses `runtime-url="/api/copilotkit…"`, the relative path
 *     their samples publish, which this proxy forwards to the same runtime.
 *
 * `/agent` is forwarded to the Claude Agent SDK server for the Copilot Runtime
 * page's "connect to an AG-UI agent directly" demo.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const runtime = env.VITE_RUNTIME_ORIGIN || "http://localhost:8200";
  const agent = env.VITE_AGENT_ORIGIN || "http://localhost:8000";

  return {
    plugins: [vue(), tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    server: {
      port: Number(env.VITE_PORT || 5173),
      strictPort: true,
      // The source panels read files from backend/ and autorecorder/ too.
      fs: { allow: [fileURLToPath(new URL("..", import.meta.url))] },
      proxy: {
        "/api": { target: runtime, changeOrigin: true },
        "/harness": { target: runtime, changeOrigin: true },
        "/agent": {
          target: agent,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/agent/, ""),
        },
      },
    },
  };
});
