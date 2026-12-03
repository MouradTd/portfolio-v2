<script setup lang="ts">
import { profile, ui } from '@/data/portfolio'
import { paletteCombo } from '@/utils/platform'
import KeyCaps from '@/components/ui/KeyCaps.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="wrap row">
      <span>© {{ year }} {{ profile.name }} · {{ profile.location }}</span>
      <span class="hint">
        {{ ui.footerHintBefore }} <KeyCaps :keys="paletteCombo" /> {{ ui.footerHintAfter }}
      </span>
    </div>
  </footer>
</template>

<style scoped>
footer {
  border-top: 1px solid var(--line);
  padding-block: 2rem;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  justify-content: space-between;
  font-size: 14px;
  color: var(--muted);
}

.hint {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}
</style>
