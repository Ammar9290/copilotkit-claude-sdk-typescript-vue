<script setup lang="ts">
import { RouterLink } from "vue-router";
import BackendHealth from "@/components/BackendHealth.vue";
import Panel from "@/components/Panel.vue";
import RouteHeader from "@/components/RouteHeader.vue";
import { NAV } from "@/lib/nav-config";
</script>

<template>
  <RouteHeader path="/" />

  <Panel title="What this is">
    <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      A navigable test harness for CopilotKit's <strong>Vue</strong> frontend (<code>@copilotkit/vue/v2</code>) on a
      <strong>Claude Agent SDK (TypeScript)</strong> backend. Every in-scope page under
      <code>docs.copilotkit.ai/vue/claude-sdk-typescript</code> is a route here, and each route has a working demo built
      from that page's Vue samples — or an honest status saying why not.
    </p>
  </Panel>

  <Panel title="Architecture" description="Three processes, matching the Vue Quickstart's shape.">
    <ol class="list-decimal space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
      <li><strong>Vite + Vue</strong> (:5173) — this app. Each demo mounts its own <code>CopilotKitProvider</code>.</li>
      <li>
        <strong>Copilot Runtime</strong> (:8200 by default) — <code>createCopilotNodeListener({ cors: true })</code>.
        Several base paths, one per runtime configuration a doc page prescribes.
      </li>
      <li>
        <strong>Claude Agent SDK server</strong> (:8000) — one <code>ClaudeAgentAdapter</code> per route, served over
        AG-UI and reached by the runtime with <code>HttpAgent</code>.
      </li>
    </ol>
  </Panel>

  <Panel title="Connection check"><BackendHealth /></Panel>

  <Panel title="Sections">
    <div class="grid gap-4 sm:grid-cols-2">
      <div v-for="g in NAV" :key="g.title">
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">{{ g.title }}</p>
        <ul class="mt-1 space-y-0.5 text-sm">
          <li v-for="r in g.routes" :key="r.path">
            <RouterLink :to="r.path" class="text-slate-700 underline-offset-4 hover:underline dark:text-slate-300">{{ r.title }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </Panel>
</template>
