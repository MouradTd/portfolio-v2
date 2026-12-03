<script setup lang="ts">
import { icons, type IconName } from '@/data/icons'

withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 15 })
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="icons[name]"
  />
</template>
