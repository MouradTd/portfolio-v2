<script setup lang="ts">
import { experiences, sections } from '@/data/portfolio'
import SectionHead from '@/components/ui/SectionHead.vue'
import ExperienceItem from '@/components/cards/ExperienceItem.vue'
</script>

<template>
  <section :id="sections.experience.id" class="block">
    <div class="wrap">
      <SectionHead :section="sections.experience" />
      <ol class="list">
        <ExperienceItem v-for="item in experiences" :key="item.company" :experience="item" />
      </ol>
    </div>
  </section>
</template>

<style scoped>
.list {
  border-top: 1px solid var(--line);
}
</style>
