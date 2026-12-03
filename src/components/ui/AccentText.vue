<script setup lang="ts">
import { computed } from 'vue'

/** Renders a text where *starred* words use the accent style. */
const props = defineProps<{ text: string }>()

const parts = computed(() =>
  props.text.split('*').map((value, index) => ({ value, accent: index % 2 === 1 })),
)
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <em v-if="part.accent" class="accent">{{ part.value }}</em>
    <template v-else>{{ part.value }}</template>
  </template>
</template>

<style scoped>
.accent {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  color: var(--accent);
  font-size: 1.1em;
  letter-spacing: -0.02em;
}
</style>
