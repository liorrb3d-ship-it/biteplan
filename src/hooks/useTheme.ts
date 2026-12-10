import { useEffect, useState } from 'react'
import { THEME_KEY, applyTheme, initialTheme, type Theme } from '../utils/theme'

/**
 * Light/dark theme. Follows the system setting until the user picks one with the toggle;
 * the pick is saved in localStorage (and travels with backups).
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => applyTheme(theme), [theme])

  // Re-read after a backup import or a change in another tab.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === THEME_KEY && setTheme(initialTheme())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggle = () =>
    setTheme((t) => {
      const next: Theme = t === 'dark' ? 'light' : 'dark'
      localStorage.setItem(THEME_KEY, JSON.stringify(next))
      return next
    })

  return { theme, toggle }
}
