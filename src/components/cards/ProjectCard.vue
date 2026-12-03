<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/types/portfolio'
import { formatPeriod } from '@/utils/date'
import TagList from '@/components/ui/TagList.vue'
import LinkList from '@/components/ui/LinkList.vue'

const props = defineProps<{ project: Project }>()

const period = computed(() => formatPeriod(props.project.start, props.project.end))
</script>

<template>
  <article class="card">
    <span class="mono">{{ period }}</span>
    <h3>{{ project.name }}</h3>
    <p>{{ project.description }}</p>
    <TagList :tags="project.tags" class="tags" />
    <LinkList :links="project.links" />
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}

h3 {
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  font-weight: 600;
}

p {
  color: var(--muted);
  font-size: 15px;
}

.tags {
  margin-top: auto;
  padding-top: 0.4rem;
}
</style>
