<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { installGlobalShortcuts } from '@/composables/useCommandPalette'
import CommandPalette from '@/components/palette/CommandPalette.vue'

let removeShortcuts: (() => void) | undefined

onMounted(() => {
  removeShortcuts = installGlobalShortcuts()
})
onUnmounted(() => removeShortcuts?.())
</script>

<template>
  <RouterView />
  <CommandPalette />
</template>
