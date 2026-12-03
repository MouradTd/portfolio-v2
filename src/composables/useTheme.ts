import { ref } from 'vue'

export type Theme = 'light' | 'dark'

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem('theme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

// null = follow the system setting
const theme = ref<Theme | null>(readStored())

function apply(): void {
  const root = document.documentElement
  if (theme.value) root.setAttribute('data-theme', theme.value)
  else root.removeAttribute('data-theme')
}

export function initTheme(): void {
  apply()
}

export function useTheme() {
  function toggle(): void {
    const current: Theme =
      theme.value ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    theme.value = current === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', theme.value)
    } catch {
      /* storage unavailable, the choice just won't persist */
    }
    apply()
  }

  return { theme, toggle }
}
