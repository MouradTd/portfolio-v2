<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { profile, sectionList, ui } from '@/data/portfolio'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { useTheme } from '@/composables/useTheme'
import { paletteCombo } from '@/utils/platform'
import { scrollToSection } from '@/utils/scroll'
import AppIcon from '@/components/ui/AppIcon.vue'
import KeyCaps from '@/components/ui/KeyCaps.vue'
import MobileMenu from './MobileMenu.vue'

const { open: openPalette } = useCommandPalette()
const { toggle: toggleTheme } = useTheme()

const menuOpen = ref(false)
const MENU_ID = 'mobile-menu'

function closeMenu(): void {
  menuOpen.value = false
}

async function goTo(sectionId: string): Promise<void> {
  closeMenu()
  // wait for the scroll lock to be released before scrolling
  await nextTick()
  scrollToSection(sectionId)
}

function searchFromMenu(): void {
  closeMenu()
  openPalette()
}

// Lock page scroll behind the open menu
watch(menuOpen, (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
})

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && menuOpen.value) closeMenu()
}

// The menu only exists on small screens, close it if the window grows
const desktop = window.matchMedia('(min-width: 861px)')
function onBreakpoint(event: MediaQueryListEvent): void {
  if (event.matches) closeMenu()
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  desktop.addEventListener('change', onBreakpoint)
})
onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  desktop.removeEventListener('change', onBreakpoint)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header class="site-header" :class="{ 'menu-open': menuOpen }">
    <div class="wrap bar">
      <a class="brand" href="#top" :aria-label="`${profile.name}, haut de page`" @click="closeMenu">
        <span class="mark">{{ profile.initials }}</span>{{ profile.name }}
      </a>

      <nav class="nav" aria-label="Sections">
        <a v-for="section in sectionList" :key="section.id" :href="`#${section.id}`">
          {{ section.navLabel }}
        </a>
      </nav>

      <div class="tools">
        <button class="tool kbd-btn desktop-only" type="button" :aria-label="ui.openPalette" @click="openPalette()">
          <span class="full">{{ ui.goTo }}</span>
          <KeyCaps :keys="paletteCombo" small />
        </button>
        <button
          class="tool icon-btn desktop-only"
          type="button"
          :aria-label="ui.toggleTheme"
          @click="toggleTheme()"
        >
          <AppIcon name="contrast" :size="16" />
        </button>

        <button class="tool icon-btn mobile-only" type="button" :aria-label="ui.search" @click="searchFromMenu()">
          <AppIcon name="search" :size="16" />
        </button>
        <button
          class="tool icon-btn mobile-only"
          type="button"
          :aria-label="menuOpen ? ui.closeMenu : ui.openMenu"
          :aria-expanded="menuOpen"
          :aria-controls="MENU_ID"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="18" />
        </button>
      </div>
    </div>
  </header>

  <!-- Sibling of the header: its backdrop-filter would otherwise trap a fixed child -->
  <Transition name="fade">
    <MobileMenu v-if="menuOpen" :id="MENU_ID" @navigate="goTo" @close="closeMenu" />
  </Transition>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 50;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: saturate(1.4) blur(12px);
  border-bottom: 1px solid var(--line);
}

.site-header.menu-open {
  background: var(--bg);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: 60px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  letter-spacing: -0.01em;
}

.mark {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--inv-bg);
  color: var(--inv-fg);
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 500;
}

.nav {
  display: flex;
  gap: 1.6rem;
}

.nav a {
  font-size: 14px;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.15s;
}

.nav a:hover {
  color: var(--fg);
}

.tools {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 34px;
  min-width: 34px;
  padding: 0 0.6rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  color: var(--fg);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: border-color 0.15s;
}

.tool:hover {
  border-color: var(--muted);
}

.kbd-btn {
  font-family: var(--mono);
  color: var(--muted);
}

.mobile-only {
  display: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 860px) {
  .nav,
  .desktop-only {
    display: none;
  }

  .mobile-only {
    display: inline-flex;
  }
}
</style>
