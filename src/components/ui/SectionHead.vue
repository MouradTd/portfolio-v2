<script setup lang="ts">
import type { SectionConfig } from '@/types/portfolio'
import AccentText from './AccentText.vue'

defineProps<{ section: SectionConfig }>()
</script>

<template>
  <div class="sec-head">
    <span class="eyebrow mono">{{ section.number }} — {{ section.label }}</span>
    <h2><AccentText :text="section.title" /></h2>
    <p v-if="section.description">{{ section.description }}</p>
  </div>
</template>

<style scoped>
.sec-head {
  margin-bottom: 2.6rem;
  max-width: 44rem;
}

.eyebrow {
  color: var(--accent);
  font-weight: 500;
}

h2 {
  margin-top: 0.7rem;
  font-size: clamp(1.8rem, 3.6vw, 2.5rem);
  letter-spacing: -0.03em;
  line-height: 1.1;
  font-weight: 600;
}

p {
  margin-top: 0.9rem;
  color: var(--muted);
}
</style>
