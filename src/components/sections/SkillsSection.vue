<script setup lang="ts">
import { sections, skillGroups, ui } from '@/data/portfolio'
import SectionHead from '@/components/ui/SectionHead.vue'
import SkillGroup from '@/components/cards/SkillGroup.vue'
import EducationList from '@/components/cards/EducationList.vue'
</script>

<template>
  <section :id="sections.skills.id" class="block">
    <div class="wrap">
      <SectionHead :section="sections.skills" />
      <div class="kit">
        <SkillGroup v-for="group in skillGroups" :key="group.title" :group="group" />
      </div>
      <h3 class="mono education-title">{{ ui.education }}</h3>
      <EducationList />
    </div>
  </section>
</template>

<style scoped>
.kit {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem;
}

.education-title {
  margin-top: 3.5rem;
  margin-bottom: 1rem;
}

@media (max-width: 860px) {
  .kit {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .kit {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
