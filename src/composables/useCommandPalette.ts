import { computed, ref, watch } from 'vue'
import { profile, sectionList, shortcuts, ui } from '@/data/portfolio'
import type { IconName } from '@/data/icons'
import { scrollToSection } from '@/utils/scroll'
import { useTheme } from './useTheme'
import router from '@/router'

export interface PaletteItem {
  id: string
  group: string
  label: string
  icon: IconName
  keys: string[]
  run: () => void
}

const isOpen = ref(false)
const query = ref('')
const activeIndex = ref(0)

const { toggle: toggleTheme } = useTheme()

function openExternal(url: string): void {
  window.open(url, '_blank', 'noopener')
}

function goToSection(id: string): void {
  if (router.currentRoute.value.name === 'home') {
    scrollToSection(id)
    return
  }

  void router.push({ name: 'home' }).then(() => {
    requestAnimationFrame(() => scrollToSection(id))
  })
}

function openCv(): void {
  void router.push({ name: 'cv' })
}

/** Everything the palette can do. Sections come from the data file. */
const items: PaletteItem[] = [
  ...sectionList.map((section, index) => ({
    id: `go-${section.id}`,
    group: ui.groupGoTo,
    label: section.label,
    icon: section.icon,
    keys: [String(index + 1)],
    run: () => goToSection(section.id),
  })),
  { id: 'cv', group: ui.groupActions, label: ui.actionCv, icon: 'file', keys: [shortcuts.cv], run: openCv },
  {
    id: 'github',
    group: ui.groupActions,
    label: ui.actionGithub,
    icon: 'github',
    keys: [shortcuts.github],
    run: () => openExternal(profile.github),
  },
  {
    id: 'linkedin',
    group: ui.groupActions,
    label: ui.actionLinkedin,
    icon: 'linkedin',
    keys: [shortcuts.linkedin],
    run: () => openExternal(profile.linkedin),
  },
  { id: 'theme', group: ui.groupActions, label: ui.actionTheme, icon: 'contrast', keys: [shortcuts.theme], run: toggleTheme },
]

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return items.filter((item) => item.label.toLowerCase().includes(q))
})

watch(query, () => {
  activeIndex.value = 0
})

function open(): void {
  query.value = ''
  activeIndex.value = 0
  isOpen.value = true
}

function close(): void {
  isOpen.value = false
}

function toggle(): void {
  if (isOpen.value) close()
  else open()
}

function run(item: PaletteItem): void {
  close()
  item.run()
}

function move(delta: number): void {
  const count = filtered.value.length || 1
  activeIndex.value = (activeIndex.value + delta + count) % count
}

export function useCommandPalette() {
  return { isOpen, query, activeIndex, filtered, open, close, toggle, run, move }
}

/** Registers the ⌘K / Ctrl K toggle, palette navigation and single-key shortcuts. */
export function installGlobalShortcuts(): () => void {
  function onKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      toggle()
      return
    }

    if (isOpen.value) {
      if (event.key === 'Escape') close()
      else if (event.key === 'ArrowDown') {
        event.preventDefault()
        move(1)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        move(-1)
      } else if (event.key === 'Enter') {
        const item = filtered.value[activeIndex.value]
        if (item) {
          event.preventDefault()
          run(item)
        }
      }
      return
    }

    if (event.metaKey || event.ctrlKey || event.altKey) return
    const tag = (event.target as HTMLElement | null)?.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return

    const key = event.key.toUpperCase()
    const item = items.find((entry) => entry.keys[0] === key)
    if (item) {
      event.preventDefault()
      item.run()
    }
  }

  document.addEventListener('keydown', onKeydown)
  return () => document.removeEventListener('keydown', onKeydown)
}
