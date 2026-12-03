<script setup lang="ts">
import { projects, sections } from '@/data/portfolio'
import SectionHead from '@/components/ui/SectionHead.vue'
import ProjectRow from '@/components/cards/ProjectRow.vue'
</script>

<template>
  <section :id="sections.work.id" class="block">
    <div class="wrap">
      <SectionHead :section="sections.work" />
      <div class="rows">
        <ProjectRow
          v-for="(project, index) in projects"
          :key="project.slug"
          :project="project"
          :reversed="index % 2 === 1"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.rows {
  display: grid;
  gap: 4rem;
}
</style>
