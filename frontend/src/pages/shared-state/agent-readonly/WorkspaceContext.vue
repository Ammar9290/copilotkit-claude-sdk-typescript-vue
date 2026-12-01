<script setup lang="ts">
/**
 * `src/components/WorkspaceContext.vue` from Agent Read-Only Context, verbatim
 * plus a select so the value can change ("Wire it to your own state").
 */
import { ref } from "vue";
import { useAgentContext } from "@copilotkit/vue/v2";

const workspaceId = ref("northstar");

// [!code highlight:4]
useAgentContext({
  description: "Active workspace",
  value: workspaceId,
});
</script>

<template>
  <div class="flex items-center gap-3 border-b border-slate-200 px-4 py-2 text-sm dark:border-slate-800">
    <p>Workspace: <strong data-testid="workspace">{{ workspaceId }}</strong></p>
    <label class="text-xs text-slate-500">
      switch
      <select v-model="workspaceId" aria-label="Workspace" class="ml-1 rounded border border-slate-300 px-1 py-0.5 dark:border-slate-700 dark:bg-slate-900">
        <option value="northstar">northstar</option>
        <option value="aurora">aurora</option>
        <option value="tidewater">tidewater</option>
      </select>
    </label>
  </div>
</template>
