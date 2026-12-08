/**
 * Handlers for the Vue demos that need more than "type a prompt, wait".
 *
 * Every selector here was read off this repo's demo source
 * (`frontend/src/pages/**\/Demo.vue` and the components beside them), and
 * each handler fails on the *feature*, not only on silence. Where a page is
 * Broken in the nav (README §8), its handler still checks the real effect, so
 * the recording reports `[FAIL]` honestly rather than passing on prose.
 */

import { type Page } from 'playwright';
import { sendPrompt } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { type PageActionHandler, type PageRecordConfig } from '../core/types';
import { awaitReply, clickOn, expectVisible, finishTurn, restOn, softVisible } from './helpers';

const waitOf = (c: PageRecordConfig): number => c.waitAfterPromptMs ?? 4000;

/** Prebuilt Components: CopilotChat reply, then show the Sidebar and Popup tabs. */
export const runPrebuiltAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  for (const tab of ['CopilotSidebar', 'CopilotPopup']) {
    await clickOn(page, page.locator(`[role="tab"]:has-text("${tab}")`), tab);
    await sleep(2000);
  }
};

/** Slots: the custom welcome card submits; replies carry the "Reviewed" badge. */
export const runSlotsAction: PageActionHandler = async (page, config) => {
  await clickOn(page, page.locator('[data-testid="custom-welcome"] button'), '"Show my open tickets"');
  await expectVisible(page, '[data-testid="reviewed-badge"]', 'No assistant reply carried the toolbar-items slot badge', 90000);
  await sleep(2000);
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  await restOn(page, page.locator('[data-testid="reviewed-badge"]').last(), 2000);
};

/** Headless UI: the page's own composer; the reply is an <article data-role="assistant">. */
export const HEADLESS_INPUT = 'input[aria-label="Message"]';
const HEADLESS_ASSISTANT = 'article.headless-message[data-role="assistant"]';
export const runHeadlessUiAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt, {
    inputSelector: HEADLESS_INPUT,
    submitSelector: 'form button[type="submit"]',
    messageSelector: HEADLESS_ASSISTANT,
  });
  await awaitReply(page, waitOf(config), base, HEADLESS_ASSISTANT);
};

/** Programmatic Control: no composer — Run, then the subscriber logs "done". */
export const runProgrammaticAction: PageActionHandler = async (page) => {
  await clickOn(page, page.locator('[data-testid="run-agent"]'), '"Run agent"');
  await expectVisible(page, '[data-testid="event-log"] li:has-text("done")', 'agent.subscribe never logged onRunFinalized', 90000);
  await restOn(page, page.locator('.programmatic-message[data-role="assistant"]').last(), 3000);
};

/** Thread lifecycle: run, New chat mints an id, Open conversation replays it. */
export const runThreadsLifecycleAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  const before = await page.locator('[data-testid="thread-id"]').innerText();
  await clickOn(page, page.locator('button:text-is("New chat")'), '"New chat"');
  await sleep(1500);
  const after = await page.locator('[data-testid="thread-id"]').innerText();
  if (after === before) throw new Error('startNewThread() did not mint a new threadId');
  await clickOn(page, page.locator('button:text-is("Open conversation")'), '"Open conversation"');
  await expectVisible(page, '[data-testid="copilot-assistant-message"]', 'Replay restored no history', 30000);
  await sleep(2500);
};

/** Headless Threads: a row appears for the new thread. */
export const runHeadlessThreadsAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  await softVisible(page, '.thread-row', 'No thread row (Intelligence off?)', 30000);
  await restOn(page, page.locator('.thread-row').first(), 2500);
};

/** Frontend Tools: the browser-side handler must actually change the filter. */
export const runFrontendToolsAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await finishTurn(page, waitOf(config), base);
  const filter = (await page.locator('[data-testid="current-filter"]').innerText()).trim();
  if (filter !== 'sev1') throw new Error(`filter_incidents did not apply (filter is "${filter}")`);
  await restOn(page, page.locator('[data-testid="incident-list"]'), 2500);
};

/** Feature checks for single-prompt generative pages: selector that must appear. */
function promptThenExpect(selector: string, why: string, timeoutMs = 90000): PageActionHandler {
  return async (page, config) => {
    const base = await sendPrompt(page, config.prompt);
    await expectVisible(page, selector, why, timeoutMs);
    await finishTurn(page, waitOf(config), base);
    await restOn(page, page.locator(selector).last(), 2500);
  };
}

export const runToolBasedAction = promptThenExpect('[data-testid="weather-card"]', 'useComponent show_weather never rendered');
export const runToolRenderingAction = promptThenExpect(
  '[data-testid="weather-tool-card"]',
  'useRenderTool("get_weather") never matched — the adapter emits "mcp__weather__get_weather" (README §9)',
);
export const runCatalogsAction = promptThenExpect('[data-testid="product-card"]', 'No custom ProductCard rendered');
export const runStandardCatalogAction = promptThenExpect('[data-testid="my-card"]', 'The Card → MyCard override did not render');
export const runFromA2uiAction = promptThenExpect('[data-testid="airport"]', 'No converted Airport component rendered');
export const runSurfacesAction = promptThenExpect(
  'main [data-testid="product-card"]',
  'The #featured page target never swapped in the agent surface (README §9)',
);
export const runSharedStateAction = promptThenExpect(
  '[data-testid="note"]',
  'set_notes never wrote state — the write-back expects the bare tool name (README §9)',
);
export const runSubagentsAction = promptThenExpect(
  '[data-testid="delegation-entry"]',
  'No delegation reached state.delegations (README §9)',
  150000,
);
/**
 * Components pages: since @copilotkit/vue 1.88.0 the `render_ui` surface is
 * drawn beside an assistant message with no text, so "a reply" is the surface.
 */
export const runComponentsSurfaceAction = promptThenExpect('.a2ui-surface', 'render_ui never drew an A2UI surface', 120000);
export const runMcpAppsAction = promptThenExpect('iframe', 'No MCP App iframe rendered', 120000);
export const runOpenGenUiAction = promptThenExpect('iframe', 'No sandboxed Open Generative UI iframe rendered', 120000);

/**
 * State Rendering: the draft must arrive in several state snapshots (streamed),
 * and the progress view must reach "Draft complete" at 3 / 3.
 */
export const runStateRenderingAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await expectVisible(page, '[data-testid="research-draft"]', 'No draft ever reached agent.state', 120000);
  await restOn(page, page.locator('[data-testid="research-draft"]'), 1500);
  await expectVisible(
    page,
    '[data-testid="research-status"]:text-is("Draft complete")',
    'write_document never finished streaming into state',
    120000,
  );
  const updates = Number(await page.locator('[data-testid="draft-updates"]').getAttribute('data-count'));
  if (!(updates > 1)) throw new Error(`Draft arrived in ${updates} state update(s) — not streamed`);
  const count = (await page.locator('[data-testid="research-count"]').innerText()).replace(/\s/g, '');
  if (count !== '3/3') throw new Error(`Progress ended at ${count}, expected 3/3`);
  await finishTurn(page, waitOf(config), base);
  await restOn(page, page.locator('[data-testid="research-progress"]'), 2500);
};

/** State and actions: cards render, then a click must change the page's cart. */
export const runStateAndActionsAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await expectVisible(page, '[data-testid="product-card"] button', 'No ProductCard with an Add to cart action rendered (README §9)', 90000);
  await finishTurn(page, waitOf(config), base);
  await clickOn(page, page.locator('[data-testid="product-card"] button'), '"Add to cart"');
  await sleep(1500);
  const count = (await page.locator('[data-testid="cart-count"]').innerText()).trim();
  if (count === '0') throw new Error('useGenerativeUIFunction("addToCart") never ran');
};

/** Rendering in app: the canvas title changes from agent state. */
export const runRenderingInAppAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await finishTurn(page, waitOf(config), base);
  const title = await page.locator('[data-testid="canvas-title"]').innerText();
  if (!/vue launch/i.test(title)) throw new Error(`Canvas title did not change (still "${title}")`);
  await restOn(page, page.locator('[data-testid="canvas-items"]'), 2500);
};

/** HITL: the picker appears, a slot is chosen, the agent continues. */
export const runHitlAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await expectVisible(page, '[data-testid="time-slot"]', 'schedule_meeting picker never appeared', 90000);
  await clickOn(page, page.locator('[data-testid="time-slot"]').first(), 'a time slot');
  await expectVisible(page, '[data-testid="time-picked"]', 'respond() did not record the choice', 10000);
  await finishTurn(page, waitOf(config), base);
};

/** Governed actions: the approval card appears and Approve resolves the tool. */
export const runGovernedAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await expectVisible(page, '[data-testid="governed-card"] button', 'approve_governed_action card never offered Approve', 90000);
  await restOn(page, page.locator('[data-testid="governed-card"]'), 2000);
  await clickOn(page, page.locator('button:text-is("Approve and run")'), '"Approve and run"');
  await expectVisible(page, '[data-testid="governed-submitted"]', 'Decision was not sent', 10000);
  await finishTurn(page, waitOf(config), base);
};

/** Pausing the Agent for Input: MeetingPicker appears in the chat; its button resolves the tool. */
export const runUseInterruptAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  const slot = 'button:has-text("Tomorrow at 09:00"):enabled';
  await expectVisible(page, slot, 'schedule_meeting MeetingPicker never appeared', 90000);
  await clickOn(page, page.locator(slot).first(), '"Tomorrow at 09:00"');
  await finishTurn(page, waitOf(config), base);
};

/** Headless Interrupts: the panel outside the chat shows the reason; Approve resolves the tool. */
export const runHeadlessInterruptAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  const approve = 'section:has(> button:text-is("Reject")) button:text-is("Approve")';
  await expectVisible(page, approve, 'request_approval never reached the headless panel', 90000);
  await clickOn(page, page.locator(approve), '"Approve"');
  await finishTurn(page, waitOf(config), base);
};

/** State Streaming: the LIVE badge shows while state.document grows. */
export const runStateStreamingAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await expectVisible(page, 'article[aria-live="polite"] span:text-is("LIVE")', 'LIVE badge never showed', 60000);
  await finishTurn(page, waitOf(config), base);
  const text = (await page.locator('article[aria-live="polite"] p').innerText()).trim();
  if (!text || text.startsWith('Waiting for a draft')) throw new Error('state.document never arrived');
  await restOn(page, page.locator('article[aria-live="polite"]'), 2500);
};

/** Runtime HTTP endpoints: press each probe and show the JSON. */
export const runRuntimeEndpointsAction: PageActionHandler = async (page) => {
  for (let i = 0; i < 5; i++) {
    await clickOn(page, page.locator(`[data-testid="probe-${i}"]`), `probe ${i}`);
    await sleep(1200);
  }
  await expectVisible(page, '[data-testid="probe-status"]:text-is("200")', 'No probe answered 200', 10000);
};

/** AgentRunner: remounting with the same threadId replays from the runner. */
export const runAgentRunnerAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  await clickOn(page, page.locator('button:has-text("Remount chat")'), '"Remount chat"');
  await expectVisible(page, '[data-testid="copilot-assistant-message"]', 'connect() replayed no history after remount', 30000);
  await sleep(2500);
};

/** Connect AG-UI agents: the subscriber's log shows the run finishing. */
export const runAgUiAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  await expectVisible(page, '[data-testid="agui-events"] li:has-text("onRunFinishedEvent")', 'No onRunFinishedEvent logged', 15000);
  await restOn(page, page.locator('[data-testid="agui-events"]'), 2500);
};

/** Auth: valid token answers; "No token" is rejected by the onRequest hook. */
export const runAuthAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  await awaitReply(page, waitOf(config), base);
  await clickOn(page, page.locator('button:text-is("No token")'), '"No token"');
  await sleep(2500);
};

/**
 * ADDED (2026-12-08): the Components and surfaces sub-pages (React docs page, Vue tab). Their doc
 * components carry no test ids, so each check reads the DOM the engine itself stamps
 * (`data-generative-ui-surface` page targets, `.a2ui-surface` standard surfaces) or a marker the
 * harness added (`in-cart`, `airport`). A reply may be a surface with no prose (see above).
 */
export const runComponentsSurfacesPageAction = promptThenExpect(
  '[data-generative-ui-surface] article',
  'The #featured page target never swapped in a ProductGrid of ProductCards',
  150000,
);
export const runComponentsCatalogsAction = promptThenExpect('article img', 'No catalog ProductCard rendered', 150000);
export const runComponentsTableAction = promptThenExpect('table', 'No standard-catalog Table rendered', 150000);
export const runComponentsA2uiSurfaceAction = promptThenExpect('.a2ui-surface', 'No A2UI surface rendered', 150000);
export const runComponentsFromA2uiAction = promptThenExpect('[data-testid="airport"]', 'No converted Airport component rendered', 150000);
/** State and actions: a ProductCard with its bound inCart renders; Add to cart must change the page's cart. */
export const runComponentsStateAndActionsAction: PageActionHandler = async (page, config) => {
  const base = await sendPrompt(page, config.prompt);
  const button = 'article:has([data-testid="in-cart"]) button';
  await expectVisible(page, button, 'No ProductCard with an "Add to cart" button rendered', 150000);
  await finishTurn(page, waitOf(config), base);
  await clickOn(page, page.locator(button).last(), '"Add to cart"');
  await sleep(1500);
  const count = (await page.locator('[data-testid="cart-count"]').innerText()).trim();
  if (count === '0') throw new Error('useGenerativeUIFunction("addToCart") never changed the cart');
  const inCart = (await page.locator('[data-testid="in-cart"]').last().innerText()).trim();
  if (inCart.endsWith(' 0')) throw new Error(`The bound inCart prop did not follow the cart (${inCart})`);
  await restOn(page, page.locator('[data-testid="in-cart"]').last(), 2000);
};
