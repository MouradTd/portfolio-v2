<script setup lang="ts">
import type { ExternalLink } from '@/types/portfolio'

defineProps<{ links: ExternalLink[] }>()
</script>

<template>
  <div class="links">
    <a v-for="link in links" :key="link.url" :href="link.url" target="_blank" rel="noopener">
      {{ link.label }} ↗
    </a>
  </div>
</template>

<style scoped>
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  font-size: 14px;
  font-weight: 500;
}

a {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  text-decoration: none;
  border-bottom: 1px solid var(--line);
  padding-bottom: 2px;
  transition: border-color 0.15s;
}

a:hover {
  border-color: var(--fg);
}
</style>
