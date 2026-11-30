import { useEffect, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

// The `dark` class on <html> is the single source of truth; this hook only
// reads and flips it. index.html sets it before first paint.
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const currentTheme = (): Theme =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light'

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  listeners.forEach((listener) => listener())
}

// A stored choice wins; otherwise follow the system setting.
const preferredTheme = (): Theme => {
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useTheme = () => {
  // Prerendered HTML is always light; reading through useSyncExternalStore
  // lets hydration start from that and switch without a mismatch.
  const theme = useSyncExternalStore<Theme>(subscribe, currentTheme, () => 'light')

  // Same rule as the inline script in index.html, for when that has not run.
  useEffect(() => applyTheme(preferredTheme()), [])

  // Only an explicit toggle is remembered, so untouched visitors keep
  // following their system setting.
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    localStorage.setItem('theme', next)
    applyTheme(next)
  }

  return { theme, toggleTheme }
}
