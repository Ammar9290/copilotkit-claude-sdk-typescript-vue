<script setup lang="ts">
/**
 * Runtime HTTP endpoints — the page's curl probes, run from the browser:
 *   GET  /api/copilotkit/info                  (multi-route discovery)
 *   GET  /api/copilotkit-threads/threads?agentId=…  (thread list, Intelligence)
 *   POST /api/copilotkit-single {"method":"info"}   (single-route envelope)
 *   GET  /api/copilotkit/inspector-metadata
 */
import { ref } from "vue";
import DemoFrame from "@/components/DemoFrame.vue";

interface Probe {
  label: string;
  method: "GET" | "POST";
  url: string;
  body?: unknown;
}

const PROBES: Probe[] = [
  { label: "GET /info", method: "GET", url: "/api/copilotkit/info" },
  { label: "GET /threads?agentId=headless-threads", method: "GET", url: "/api/copilotkit-threads/threads?agentId=headless-threads" },
  { label: "GET /threads (main runtime, no identifyUser)", method: "GET", url: "/api/copilotkit/threads?agentId=claude_agent" },
  { label: 'POST single-route {"method":"info"}', method: "POST", url: "/api/copilotkit-single", body: { method: "info" } },
  { label: "GET /inspector-metadata", method: "GET", url: "/api/copilotkit/inspector-metadata" },
];

const results = ref<Record<string, { status: number | string; body: string }>>({});

async function run(p: Probe) {
  results.value[p.label] = { status: "…", body: "" };
  try {
    const res = await fetch(p.url, {
      method: p.method,
      headers: p.body ? { "content-type": "application/json" } : undefined,
      body: p.body ? JSON.stringify(p.body) : undefined,
    });
    const text = await res.text();
    let body = text;
    try {
      body = JSON.stringify(JSON.parse(text), null, 2);
    } catch {
      /* not JSON */
    }
    results.value[p.label] = { status: res.status, body: body.slice(0, 4000) };
  } catch (error) {
    results.value[p.label] = { status: "network error", body: String(error) };
  }
}
</script>

<template>
  <DemoFrame parent-path="/backend/runtime-endpoints" subtitle="raw HTTP against the runtime">
    <div class="h-full space-y-3 overflow-y-auto p-6">
      <div v-for="p in PROBES" :key="p.label" class="rounded-lg border border-slate-200 dark:border-slate-800">
        <div class="flex items-center justify-between gap-3 px-3 py-2">
          <code class="text-xs">{{ p.method }} {{ p.url }}</code>
          <button class="rounded-md bg-[var(--accent)] px-3 py-1 text-xs text-white" :data-testid="`probe-${PROBES.indexOf(p)}`" @click="run(p)">Run</button>
        </div>
        <div v-if="results[p.label]" class="border-t border-slate-200 dark:border-slate-800">
          <p class="px-3 py-1 text-xs">HTTP <strong data-testid="probe-status">{{ results[p.label]!.status }}</strong></p>
          <pre class="max-h-64 overflow-auto bg-slate-950 p-3 text-[11px] text-slate-200">{{ results[p.label]!.body }}</pre>
        </div>
      </div>
    </div>
  </DemoFrame>
</template>
