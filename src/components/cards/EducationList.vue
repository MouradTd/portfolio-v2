<script setup lang="ts">
import { education } from '@/data/portfolio'
</script>

<template>
  <ol class="edu">
    <li v-for="entry in education" :key="entry.title">
      <span class="mono">{{ entry.startYear }} — {{ entry.endYear }}</span>
      <div>
        <b>{{ entry.title }}</b>
        <small><a :href="entry.url" target="_blank" rel="noopener">{{ entry.school }}</a></small>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.edu {
  border-top: 1px solid var(--line);
}

li {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--line);
}

b {
  font-weight: 500;
}

small {
  display: block;
  color: var(--muted);
  font-size: 14px;
}

@media (max-width: 860px) {
  li {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.2rem;
  }
}
</style>
