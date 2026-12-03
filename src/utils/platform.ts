const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

/** Keys shown for the command palette shortcut. */
export const paletteCombo: string[] = isMac ? ['⌘', 'K'] : ['Ctrl', 'K']
