<script setup lang="ts">
/**
 * Open Generative UI. The page is React-only; the Vue provider takes the same
 * `openGenerativeUI` prop (`sandboxFunctions`, `designSkill`). The runtime side
 * is the page's `openGenerativeUI: { agents: [...] }` (/api/copilotkit-ogui).
 *
 * One sandbox function, after the page's "Advanced" section: the page shows
 * only the head of its `evaluateExpression` entry, so the body here is ours.
 */
import { z } from "zod";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import DemoFrame from "@/components/DemoFrame.vue";
import { INSPECTOR_ENABLED } from "@/lib/runtime";

const sandboxFunctions = [
  {
    name: "evaluateExpression",
    description: "Evaluate a basic arithmetic expression on the host and return the number.",
    parameters: z.object({ expression: z.string() }),
    handler: async (args: unknown) => {
      const { expression } = args as { expression: string };
      if (!/^[\d\s+\-*/().]+$/.test(expression)) return { error: "Only arithmetic is allowed." };
      return { value: Function(`"use strict"; return (${expression});`)() as number };
    },
  },
];
</script>

<template>
  <DemoFrame parent-path="/generative-ui/open-generative-ui" subtitle="agent: open-gen-ui · /api/copilotkit-ogui">
    <!-- [!code highlight:5] -->
    <CopilotKitProvider
      runtime-url="/api/copilotkit-ogui"
      :openGenerativeUI="{ sandboxFunctions }"
      :enable-inspector="INSPECTOR_ENABLED"
    >
      <div class="mx-auto flex h-full w-full max-w-4xl flex-col p-3">
        <CopilotChat agent-id="open-gen-ui" />
      </div>
    </CopilotKitProvider>
  </DemoFrame>
</template>
