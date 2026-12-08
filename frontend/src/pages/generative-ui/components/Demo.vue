<script setup lang="ts">
/**
 * CHANGED (2026-12-08): Components and surfaces is built from the React docs page's Vue tab in its
 * own Vite app, frontend-genui/ (:5191): the tab's src/main.ts and src/App.vue are the app's root,
 * and its server.ts (BuiltInAgent + TanStack AI) is the runtime (:8552). This route only forwards there.
 */
import DemoFrame from "@/components/DemoFrame.vue";

if (typeof window !== "undefined") window.location.replace("http://localhost:5191/");
</script>

<template>
  <DemoFrame parent-path="/generative-ui/components" subtitle="runs in frontend-genui/ (:5191)">
    <p class="p-4 text-sm">This demo runs in <code>frontend-genui/</code> (:5191).</p>
  </DemoFrame>
</template>
