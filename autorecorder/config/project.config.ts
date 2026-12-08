/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS FILE — 1 of 3
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * Who this project is: which CopilotKit integration it tests, where its docs
 * live, and how its two services are reached and started.
 *
 * Everything else derives from this. Doc and demo URLs are built from
 * `docBaseUrl` and `frontendUrl`, so a page never repeats them and no page can
 * point at a different framework's docs by accident.
 *
 * `npm run doctor` rejects any field still set to REPLACE_ME, so a half-done
 * adaptation cannot pass as finished.
 */

// CHANGED: clips are H.264 .mp4 (1080p, crf 20), ~3x smaller than VP8 .webm. Unset = .webm.
process.env.AUTORECORD_CODEC ??= 'h264';

/** Sentinel for values an adaptation must supply. Doctor fails while any remain. */
export const REPLACE_ME = 'REPLACE_ME' as const;

export interface ProjectConfig {
  /**
   * Doc slug, exactly as it appears in the URL:
   * `https://docs.copilotkit.ai/<framework>/...`
   * e.g. 'ms-agent-python', 'ms-agent-dotnet', 'agno', 'langgraph'.
   */
  framework: string;

  /** Human name for logs and the README, e.g. 'Microsoft Agent Framework (Python)'. */
  frameworkLabel: string;

  /**
   * Filename prefix for exported videos. Files are named
   * `<videoPrefix>-<NN>-<videoName>.webm`, the index coming from page order.
   * e.g. 'MSPY-react', 'MSNET-react', 'AGNO-angular'.
   */
  videoPrefix: string;

  /** Doc root this repo tracks. Every page's docPath is appended to it. */
  docBaseUrl: string;

  /** Where the app runs. Every page's route is appended to it. */
  frontendUrl: string;

  /** Where the agent runs. Used only for the pre-flight health check. */
  backendUrl: string;

  /** Health path on the backend. The check falls back to `/docs` then `/`. */
  backendHealthPath: string;

  /** Printed verbatim when the pre-flight check fails, so the fix is copy-pasteable. */
  frontendStartCmd: string;
  backendStartCmd: string;

  /**
   * Appended to each page's route to reach the chrome-free demo.
   * Set to '' if this project's demos live directly on the route.
   */
  demoSuffix: string;

  /**
   * Frontend path the browser calls to reach the agent, relative to
   * `frontendUrl` — e.g. '/api/copilotkit'.
   *
   * Hit once before the first prompt of every recording. A dev server compiles
   * API routes lazily and only on first request, so without this the *page* is
   * ready while the endpoint behind it is not: the first POST then spends its
   * time compiling instead of answering, and the recorder reports that the agent
   * never replied. Measured here at 59s of compile inside a 74s request.
   *
   * The request is expected to fail (a GET against a POST-only route answers
   * 405); compiling it is the whole point. Set to '' to skip.
   */
  runtimeWarmPath: string;

  /** Project-wide overrides of the recorder's fixed waits (defaults in `core/timeouts.ts`). */
  timeouts?: Partial<import('../core/types').RecorderTimeouts>;
}

export const PROJECT: ProjectConfig = {
  // The Vue docs nest the framework under the frontend: /vue/<framework>/...
  framework: "claude-sdk-typescript",
  frameworkLabel: "Claude Agent SDK (TypeScript) + Vue",
  videoPrefix: "CLT-vue",

  docBaseUrl: "https://docs.copilotkit.ai/vue/claude-sdk-typescript",

  // HARNESS ports (QA-RULES §4): Vite 5190 (doc: 5173), agent server 8551 (doc: 8000),
  // runtime 8550 (doc: 8200). FRONTEND_URL / BACKEND_URL override. start-all.sh sets them.
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5190",
  // The Claude Agent SDK server. The Copilot Runtime is a second process
  // (8550; doc: 8200) that Vite proxies under /api, so it is reached — and
  // warmed — through the frontend URL.
  backendUrl: process.env.BACKEND_URL || "http://localhost:8551",
  backendHealthPath: "/health",

  frontendStartCmd: "./start-all.sh   (Vite 5190)",
  backendStartCmd: "./start-all.sh   (agent server 8551 + Copilot Runtime 8550)",

  demoSuffix: '/demo-chat',

  // A GET of /info goes through Vite's proxy to the standalone runtime and
  // triggers agent discovery — warming every hop before the first prompt.
  runtimeWarmPath: '/api/copilotkit/info',
};

/** Absolute doc URL for a page's `docPath`. */
export function docUrlFor(docPath: string): string {
  // ADDED (2026-12-08): a page outside docBaseUrl (Components and surfaces, React sidebar) gives a full URL.
  if (/^https?:\/\//.test(docPath)) return docPath;
  return `${PROJECT.docBaseUrl.replace(/\/$/, '')}/${docPath.replace(/^\//, '')}`;
}

/** Absolute demo URL for a page's `route`. */
export function demoUrlFor(route: string): string {
  return `${PROJECT.frontendUrl.replace(/\/$/, '')}/${route.replace(/^\//, '')}${PROJECT.demoSuffix}`;
}
