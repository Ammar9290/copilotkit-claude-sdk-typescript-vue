/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS DIRECTORY
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * What the recorder does on each Vue demo once it is open. A page with no
 * entry falls back to `runPromptAction` (helpers.ts) — type the prompt, submit,
 * wait for the reply — which is right only where the reply itself is the
 * feature (Quickstart, Inspector, the plain Components pages, Copilot Runtime,
 * model router). Everywhere else a handler in `vue.action.ts` checks the page's
 * real effect.
 */

import { type Page } from 'playwright';
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runPromptAction } from './helpers';
import { hideDevChrome, liftAboveTaskbar, waitForPageReady, type ReadyOptions } from './page-ready';
import {
  runComponentsA2uiSurfaceAction,
  runComponentsCatalogsAction,
  runComponentsFromA2uiAction,
  runComponentsStateAndActionsAction,
  runComponentsSurfacesPageAction,
  runComponentsTableAction,
  HEADLESS_INPUT,
  runAgentRunnerAction,
  runAgUiAction,
  runAuthAction,
  runCatalogsAction,
  runComponentsSurfaceAction,
  runFromA2uiAction,
  runFrontendToolsAction,
  runGovernedAction,
  runHeadlessInterruptAction,
  runHeadlessThreadsAction,
  runHeadlessUiAction,
  runHitlAction,
  runMcpAppsAction,
  runOpenGenUiAction,
  runPrebuiltAction,
  runProgrammaticAction,
  runRenderingInAppAction,
  runRuntimeEndpointsAction,
  runSharedStateAction,
  runSlotsAction,
  runStandardCatalogAction,
  runStateAndActionsAction,
  runStateRenderingAction,
  runStateStreamingAction,
  runSubagentsAction,
  runSurfacesAction,
  runThreadsLifecycleAction,
  runToolBasedAction,
  runToolRenderingAction,
  runUseInterruptAction,
} from './clt.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  'prebuilt-components': runPrebuiltAction,
  'custom-look-and-feel-slots': runSlotsAction,
  'custom-look-and-feel-headless-ui': runHeadlessUiAction,
  'programmatic-control': runProgrammaticAction,

  'headless-threads': runHeadlessThreadsAction,

  'generative-ui-mcp-apps': runMcpAppsAction,
  'generative-ui-tool-rendering': runToolRenderingAction,
  'generative-ui-tool-based': runToolBasedAction,
  'generative-ui-state-rendering': runStateRenderingAction,

  'frontend-tools': runFrontendToolsAction,
  'shared-state': runSharedStateAction,
  'shared-state-rendering-in-app': runRenderingInAppAction,

  'human-in-the-loop': runHitlAction,
  'human-in-the-loop-governed-actions': runGovernedAction,
  'human-in-the-loop-useinterrupt': runUseInterruptAction,
  'human-in-the-loop-headless': runHeadlessInterruptAction,
  'shared-state-streaming': runStateStreamingAction,


  'multi-agent-subagents': runSubagentsAction,
  // ADDED (2026-12-08): Components and surfaces sub-pages (React docs page, Vue tab).
  'generative-ui-components-surfaces': runComponentsSurfacesPageAction,
  'generative-ui-components-catalogs': runComponentsCatalogsAction,
  'generative-ui-components-standard-catalog': runComponentsTableAction,
  'generative-ui-components-state-and-actions': runComponentsStateAndActionsAction,
  'generative-ui-components-theming': runComponentsA2uiSurfaceAction,
  'generative-ui-components-transports': runComponentsTableAction,
  'generative-ui-components-markdown-mode': runComponentsA2uiSurfaceAction,
  'generative-ui-components-from-a2ui': runComponentsFromA2uiAction,
};

/**
 * Per-page overrides for the readiness gate.
 *
 * `warmPaths`: demos whose provider points at a runtime base path other than
 * `/api/copilotkit` (backend/src/runtime-server.ts) warm that one instead.
 * `inputSelector`: demos with no CopilotKit composer on first paint.
 */
const warm = (base: string) => ({ warmPaths: [`${base}/info`] });

export const READY_OPTIONS: Record<string, Partial<ReadyOptions>> = {
  'prebuilt-components-copilot-threads-drawer': warm('/api/copilotkit-threads'),
  'headless-threads': warm('/api/copilotkit-threads'),
  'generative-ui-mcp-apps': warm('/api/copilotkit-mcp-apps'),
  'custom-look-and-feel-slots': { inputSelector: '[data-testid="custom-welcome"] button' },
  'custom-look-and-feel-headless-ui': { inputSelector: HEADLESS_INPUT },
  'programmatic-control': { inputSelector: '[data-testid="run-agent"]' },
  // ADDED (2026-12-08): Components and surfaces runs in frontend-genui/ (:5191) on the page's own runtime (:8552).
  'generative-ui-components': { warmPaths: ['http://localhost:8552/api/copilotkit/info'] },
};

/** Title of this repo's frontend (frontend/index.html). */
const HARNESS_TITLE = 'Claude Agent SDK (TypeScript) + Vue';

/**
 * Fail fast — before anything is filmed as a "demo" — when the browser is not
 * on this repo's chrome-free demo page. Catches two real cases: FRONTEND_URL
 * pointing at another local CopilotKit harness (it renders its own shell for
 * routes it lacks), and a route that fell through to this app's notes/404 page.
 */
async function assertThisHarnessDemo(page: Page, config: PageRecordConfig): Promise<void> {
  await page.waitForLoadState('domcontentloaded');
  // ADDED (2026-12-08): Components and surfaces forwards to its own app, frontend-genui/ (:5191).
  if (config.id === 'generative-ui-components') {
    await page.waitForURL(/localhost:5191\//, { timeout: 30000 });
    return;
  }
  const { title, path, hasSidebar } = await page.evaluate(() => ({
    title: document.title,
    path: location.pathname,
    hasSidebar: !!document.querySelector('[data-testid="harness-nav"]'),
  }));
  if (!title.includes(HARNESS_TITLE)) {
    throw new Error(
      `Wrong app at ${page.url()} — title is "${title}", expected this repo's "${HARNESS_TITLE}". ` +
        `Another dev server owns that port; set FRONTEND_URL (or VITE_PORT in frontend/.env.local).`,
    );
  }
  if (!path.endsWith('/demo-chat') || hasSidebar) {
    throw new Error(`${config.id}: ${path} is not a chrome-free demo page (route missing?).`);
  }
}

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  await assertThisHarnessDemo(page, config);
  await liftAboveTaskbar(page);
  await hideDevChrome(page);
  await waitForPageReady(page, { label: config.id, ...READY_OPTIONS[config.id] });
  await liftAboveTaskbar(page);
  await hideDevChrome(page);

  const handler = ACTION_MAP[config.id] ?? runPromptAction;
  await handler(page, config, rootPath, ctx);
}
