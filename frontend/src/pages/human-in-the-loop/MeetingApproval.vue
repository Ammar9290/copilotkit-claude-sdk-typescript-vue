<script setup lang="ts">
/** "Pattern 1 — useHumanInTheLoop": `src/components/MeetingApproval.vue`, verbatim. */
import { z } from "zod";
import { useHumanInTheLoop } from "@copilotkit/vue/v2";
import TimePickerCard from "./TimePickerCard.vue";

// [!code highlight:9]
useHumanInTheLoop({
  name: "schedule_meeting",
  description: "Ask the user to select a meeting time.",
  parameters: z.object({
    topic: z.string(),
    attendee: z.string(),
  }),
  // Same render-type gap as Governed Actions (README §9): widened, not changed.
  render: TimePickerCard as never,
});
</script>

<template><p class="px-4 py-2 text-xs text-slate-500">Meeting approval tool registered.</p></template>
