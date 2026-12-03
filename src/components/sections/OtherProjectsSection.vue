<script setup lang="ts">
import { otherProjects, sections } from '@/data/portfolio'
import SectionHead from '@/components/ui/SectionHead.vue'
import ProjectCard from '@/components/cards/ProjectCard.vue'
</script>

<template>
  <section :id="sections.projects.id" class="block">
    <div class="wrap">
      <SectionHead :section="sections.projects" />
      <div class="cards">
        <ProjectCard v-for="project in otherProjects" :key="project.slug" :project="project" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 860px) {
  .cards {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
