<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/types/portfolio'
import { formatPeriod } from '@/utils/date'
import TagList from '@/components/ui/TagList.vue'
import LinkList from '@/components/ui/LinkList.vue'
import BrowserFrame from '@/components/ui/BrowserFrame.vue'

const props = defineProps<{ project: Project; reversed?: boolean }>()

const period = computed(() => formatPeriod(props.project.start, props.project.end))
</script>

<template>
  <article class="proj" :class="{ reversed }">
    <div class="text">
      <span class="mono">{{ period }}</span>
      <h3>{{ project.name }}</h3>
      <p>{{ project.description }}</p>
      <TagList :tags="project.tags" class="tags" />
      <LinkList :links="project.links" class="links" />
    </div>
    <BrowserFrame
      class="shot"
      :label="project.slug"
      :image="project.image"
      :alt="`Capture du projet ${project.name}`"
    />
  </article>
</template>

<style scoped>
.proj {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 3rem;
  align-items: center;
}

.reversed .text {
  order: 2;
}

h3 {
  margin: 0.6rem 0 0.6rem;
  font-size: 1.6rem;
  letter-spacing: -0.025em;
  font-weight: 600;
}

p {
  color: var(--muted);
  max-width: 42ch;
}

.tags {
  margin-top: 1.1rem;
}

.links {
  margin-top: 1.3rem;
}

@media (max-width: 860px) {
  .proj {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.6rem;
  }

  .reversed .text {
    order: 0;
  }

  .shot {
    order: -1;
  }
}
</style>
