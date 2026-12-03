<script setup lang="ts">
defineProps<{ keys: string[]; small?: boolean }>()
</script>

<template>
  <span class="keys" :class="{ small }">
    <kbd v-for="key in keys" :key="key">{{ key }}</kbd>
  </span>
</template>

<style scoped>
.keys {
  display: inline-flex;
  gap: 4px;
  align-items: center;
}

kbd {
  display: inline-grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--line);
  border-bottom-width: 2px;
  border-radius: 6px;
  background: var(--bg);
  color: var(--muted);
  font-family: var(--mono);
  font-size: 11px;
  line-height: 1;
  font-weight: 500;
}

.small kbd {
  height: 20px;
  min-width: 20px;
  background: var(--chip);
}
</style>
