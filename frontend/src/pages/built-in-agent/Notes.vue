<script setup lang="ts">
/**
 * Built-in Agent: every page in this group 404s under /vue/claude-sdk-typescript.
 * The probe results are recorded in doc-snapshot/manifest.json (Step 0); this
 * page shows them so the gap stays visible.
 */
import Callout from "@/components/Callout.vue";
import Panel from "@/components/Panel.vue";
import RouteHeader from "@/components/RouteHeader.vue";

const ROWS = [
  ["Built-in agent", "/vue/claude-sdk-typescript/built-in-agent", "200 — placeholder page (TODO stub)", "/vue/built-in-agent → 200 (BuiltInAgent quickstart)"],
  ["Server Tools", "/vue/claude-sdk-typescript/built-in-agent/server-tools", "404", "/built-in-agent/server-tools → 200 (React, framework-neutral)"],
  ["MCP servers", "/vue/claude-sdk-typescript/built-in-agent/mcp-servers", "404", "/built-in-agent/mcp-servers → 200"],
  ["Advanced Configuration", "/vue/claude-sdk-typescript/built-in-agent/advanced-configuration", "404", "/built-in-agent/advanced-configuration → 200"],
  ["Model Selection", "/vue/claude-sdk-typescript/model-selection", "404 (linked from the Quickstart)", "/model-selection → 200"],
  ["OpenAI / Anthropic / Google", "/vue/claude-sdk-typescript/built-in-agent/models/*", "404", "no per-provider page found at any probed path"],
];
</script>

<template>
  <RouteHeader path="/built-in-agent" />

  <Panel title="Probe results (Step 0)">
    <table class="w-full text-left text-xs">
      <thead class="text-slate-400">
        <tr>
          <th class="pb-2 pr-2">Item</th>
          <th class="pb-2 pr-2">Vue + Claude SDK URL</th>
          <th class="pb-2 pr-2">Result</th>
          <th class="pb-2">Elsewhere</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
        <tr v-for="r in ROWS" :key="r[0]" class="align-top">
          <td class="py-1.5 pr-2 font-medium">{{ r[0] }}</td>
          <td class="py-1.5 pr-2 font-mono">{{ r[1] }}</td>
          <td class="py-1.5 pr-2">{{ r[2] }}</td>
          <td class="py-1.5 text-slate-500">{{ r[3] }}</td>
        </tr>
      </tbody>
    </table>
  </Panel>

  <Panel title="Why no demo">
    <Callout tone="warn" title="Different backend">
      These pages document CopilotKit's <code>BuiltInAgent</code>, which runs the agent loop inside the runtime. This repo
      tests the Claude Agent SDK backend, and the Vue + Claude SDK doc tree publishes none of them. Building them from the
      framework-neutral pages would be testing a different integration. The closest in-scope page,
      <a href="/backend/custom-agent" class="underline">Use any model router</a>, does exercise a <code>BuiltInAgent</code>
      on its own runtime.
    </Callout>
  </Panel>
</template>
