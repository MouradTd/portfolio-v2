<script setup lang="ts">
import { computed } from 'vue'
import type { Experience } from '@/types/portfolio'
import { formatDuration, formatPeriod, monthsBetween } from '@/utils/date'
import TagList from '@/components/ui/TagList.vue'

const props = defineProps<{ experience: Experience }>()

const period = computed(() => formatPeriod(props.experience.start, props.experience.end))
const duration = computed(() =>
  formatDuration(monthsBetween(props.experience.start, props.experience.end)),
)
const host = computed(() => {
  try {
    return new URL(props.experience.url).hostname.replace(/^www\./, '')
  } catch {
    return props.experience.url
  }
})
</script>

<template>
  <li class="item">
    <div class="when">
      <b>{{ period }}</b>
      <span>{{ duration }}</span>
    </div>

    <div>
      <h3>{{ experience.company }}</h3>
      <div class="role">{{ experience.role }}</div>
      <ul class="bullets">
        <li v-for="bullet in experience.bullets" :key="bullet">{{ bullet }}</li>
      </ul>
      <TagList v-if="experience.tags?.length" :tags="experience.tags" class="tags" />
    </div>

    <a class="where" :href="experience.url" target="_blank" rel="noopener">{{ host }} ↗</a>
  </li>
</template>

<style scoped>
.item {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr) auto;
  gap: 1.5rem;
  padding: 1.8rem 0;
  border-bottom: 1px solid var(--line);
}

.when {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  line-height: 1.7;
}

.when b {
  display: block;
  font-weight: 500;
  color: var(--fg);
}

h3 {
  font-size: 1.2rem;
  letter-spacing: -0.02em;
  font-weight: 600;
}

.role {
  color: var(--muted);
  font-size: 14px;
  margin-top: 0.1rem;
}

.bullets {
  margin-top: 0.9rem;
  display: grid;
  gap: 0.4rem;
  color: var(--muted);
  font-size: 15px;
  max-width: 68ch;
}

.bullets li {
  position: relative;
  padding-left: 1rem;
}

.bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 5px;
  height: 1px;
  background: var(--muted);
}

.tags {
  margin-top: 1.1rem;
}

.where {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  text-decoration: none;
  align-self: start;
}

.where:hover {
  color: var(--fg);
}

@media (max-width: 860px) {
  .item {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.5rem;
  }

  .where {
    order: -1;
  }
}
</style>
