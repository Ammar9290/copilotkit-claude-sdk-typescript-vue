<script setup lang="ts">
// Doc: https://docs.copilotkit.ai/vue/claude-sdk-typescript/human-in-the-loop (src/components/TimePickerCard.vue)
import { ref } from "vue"; // ADDED: harness marker for the recorder's "picked" check

const props = defineProps<{
  args: { topic?: string; attendee?: string };
  respond?: (result: unknown) => Promise<void>;
}>();

const picked = ref(false); // ADDED
</script>

<template>
  <section data-testid="time-picker"><!-- CHANGED: data-testid for the recorder -->
    <p>Pick a time for {{ props.args.topic ?? "the meeting" }}</p>
    <button
      :disabled="!props.respond"
      data-testid="time-slot"
      @click="props.respond?.({ chosen_time: '09:00' }); picked = true"
    ><!-- CHANGED: data-testid + `picked = true` for the recorder -->
      Tomorrow at 09:00
    </button>
    <p v-if="picked" data-testid="time-picked">Picked: Tomorrow at 09:00</p><!-- ADDED -->
  </section>
</template>
