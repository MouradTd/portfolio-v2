<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { ui } from '@/data/portfolio'
import { useCommandPalette } from '@/composables/useCommandPalette'
import AppIcon from '@/components/ui/AppIcon.vue'
import KeyCaps from '@/components/ui/KeyCaps.vue'

const { isOpen, query, activeIndex, filtered, close, run } = useCommandPalette()

const input = ref<HTMLInputElement | null>(null)
const list = ref<HTMLElement | null>(null)

watch(isOpen, async (open) => {
  if (!open) return
  await nextTick()
  input.value?.focus()
})

// Keep the highlighted row visible when navigating with the arrow keys
watch([activeIndex, filtered], async () => {
  await nextTick()
  list.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
})
</script>

<template>
  <div v-if="isOpen" class="pal" @click.self="close">
    <div class="box" role="dialog" aria-modal="true" :aria-label="ui.paletteLabel">
      <input
        ref="input"
        v-model="query"
        type="text"
        :placeholder="ui.palettePlaceholder"
        autocomplete="off"
      />

      <div ref="list" class="list" role="listbox">
        <template v-for="(item, index) in filtered" :key="item.id">
          <div v-if="index === 0 || filtered[index - 1].group !== item.group" class="group">
            {{ item.group }}
          </div>
          <button
            type="button"
            role="option"
            :aria-selected="index === activeIndex"
            @click="run(item)"
            @mousemove="activeIndex = index"
          >
            <span class="label">
              <span class="ico"><AppIcon :name="item.icon" /></span>
              <span>{{ item.label }}</span>
            </span>
            <KeyCaps :keys="item.keys" />
          </button>
        </template>
        <p v-if="!filtered.length" class="empty">{{ ui.paletteNoResult }}</p>
      </div>

      <div class="foot">
        <KeyCaps :keys="['↑', '↓']" /> {{ ui.paletteNavigate }}
        <KeyCaps :keys="['↵']" /> {{ ui.paletteChoose }}
        <KeyCaps :keys="['esc']" /> {{ ui.paletteClose }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.pal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  align-items: start;
  justify-items: center;
  padding: 12vh 16px 16px;
  background: rgba(10, 10, 12, 0.45);
}

.box {
  width: 100%;
  max-width: 520px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow);
  overflow: hidden;
}

input {
  width: 100%;
  min-width: 0;
  padding: 1rem;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: transparent;
  color: var(--fg);
  font: inherit;
  font-size: 15px;
}

input:focus-visible {
  outline: none;
}

input::placeholder {
  color: var(--muted);
  opacity: 0.7;
}

.list {
  max-height: 320px;
  overflow: auto;
  padding: 0.4rem;
}

.group {
  padding: 0.6rem 0.7rem 0.3rem;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 0.45rem 0.7rem;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--fg);
  font: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

button[aria-selected='true'] {
  background: var(--chip);
}

button[aria-selected='true'] :deep(kbd) {
  color: var(--fg);
  border-color: var(--muted);
}

.label {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}

.ico {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--bg);
  color: var(--muted);
}

button[aria-selected='true'] .ico {
  color: var(--accent);
  border-color: var(--accent);
}

.empty {
  padding: 1rem 0.7rem;
  font-size: 14px;
  color: var(--muted);
}

.foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.5rem;
  padding: 0.6rem 1rem;
  border-top: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 11px;
  color: var(--muted);
}
</style>
