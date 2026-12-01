<script setup lang="ts">
/** `src/components/GovernedActionCard.vue` from the page, verbatim plus styling and the tool/arguments rows. */
import { computed, ref, watchEffect } from "vue";

const props = defineProps<{
  args: {
    id?: string;
    summary?: string;
    tool?: string;
    reference?: string;
    verdict?: "allow" | "deny" | "require_approval";
    arguments?: Record<string, unknown>;
  };
  respond?: (result: unknown) => Promise<void>;
}>();

const submitted = ref(false);
const ready = computed(() => Boolean(props.respond && props.args.id && props.args.reference && props.args.verdict));

function submitDecision(approved: boolean) {
  if (!ready.value || submitted.value || !props.respond) return;
  if (approved && props.args.verdict === "deny") return;
  submitted.value = true;
  void props.respond({
    approved,
    actionId: props.args.id,
    reference: props.args.reference,
  });
}

watchEffect(() => {
  if (props.args.verdict === "allow") submitDecision(true);
  if (props.args.verdict === "deny") submitDecision(false);
});
</script>

<template>
  <section class="my-2 max-w-lg rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm dark:border-amber-800 dark:bg-amber-950/40" data-testid="governed-card">
    <p v-if="props.args.verdict === 'allow'" class="font-semibold text-emerald-700">Allowed by policy</p>
    <p v-else-if="props.args.verdict === 'deny'" class="font-semibold text-rose-700">Blocked by policy</p>
    <p v-else class="font-semibold">User approval required</p>
    <p class="mt-1">{{ props.args.summary ?? "Preparing approval…" }}</p>
    <p v-if="props.args.tool" class="mt-1 text-xs">Tool: <code>{{ props.args.tool }}</code> · Reference: <code>{{ props.args.reference }}</code></p>
    <pre v-if="props.args.arguments" class="mt-2 whitespace-pre-wrap rounded bg-white/70 p-2 text-xs dark:bg-slate-900">{{ JSON.stringify(props.args.arguments, null, 2) }}</pre>
    <div v-if="ready && !submitted && props.args.verdict === 'require_approval'" class="mt-3 flex gap-2">
      <button class="rounded-md bg-emerald-600 px-3 py-1 text-white" @click="submitDecision(true)">Approve and run</button>
      <button class="rounded-md border border-slate-300 px-3 py-1" @click="submitDecision(false)">Reject</button>
    </div>
    <p v-if="submitted" class="mt-2 text-xs text-slate-500" data-testid="governed-submitted">Decision sent.</p>
  </section>
</template>
