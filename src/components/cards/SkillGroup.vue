<script setup lang="ts">
import type { SkillGroupData } from '@/types/portfolio'
import TagList from '@/components/ui/TagList.vue'

defineProps<{ group: SkillGroupData }>()
</script>

<template>
  <div>
    <h3 class="mono title">{{ group.title }}</h3>
    <TagList :tags="group.items" />
  </div>
</template>

<style scoped>
.title {
  margin-bottom: 0.9rem;
}
</style>
