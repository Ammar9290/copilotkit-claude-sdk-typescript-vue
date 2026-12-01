<script setup lang="ts">
/**
 * Authentication — the page's frontend sample is React
 * (`<CopilotKit headers={{ Authorization }} useSingleEndpoint={false}>`); the
 * Vue provider takes the same `headers` and `useSingleEndpoint` props. The
 * runtime half is the page's `hooks.onRequest` (/api/copilotkit-auth).
 *
 * The token is a demo constant the runtime also knows (DEMO_AUTH_TOKEN), in
 * place of the page's "userToken" from your auth system.
 */
import { computed, ref } from "vue";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";

const MODES = {
  valid: "demo-user-token",
  wrong: "not-the-right-token",
  none: "",
} as const;
const mode = ref<keyof typeof MODES>("valid");

const headers = computed(() => {
  const userToken = MODES[mode.value];
  return userToken ? { Authorization: `Bearer ${userToken}` } : {};
});
</script>

<template>
  <DemoFrame parent-path="/auth" subtitle="agent: auth · onRequest Bearer check">
    <div class="flex h-full flex-col">
      <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-2 text-xs dark:border-slate-800">
        <span>Token:</span>
        <button
          v-for="(_, m) in MODES"
          :key="m"
          :class="['rounded-md px-2 py-1 font-mono', mode === m ? 'bg-[var(--accent)] text-white' : 'border border-slate-300 dark:border-slate-700']"
          @click="mode = m"
        >
          {{ m === "valid" ? "Valid token" : m === "wrong" ? "Wrong token" : "No token" }}
        </button>
        <code class="text-slate-500">{{ JSON.stringify(headers) }}</code>
      </div>
      <div class="min-h-0 flex-1">
        <!-- [!code highlight:6] -->
        <CopilotKitProvider
          :key="mode"
          runtime-url="/api/copilotkit-auth"
          :headers="headers"
          :use-single-endpoint="false"
          :enable-inspector="INSPECTOR_ENABLED"
        >
          <CopilotChat agent-id="auth" />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
