export type Theme = 'light' | 'dark'

export const THEME_KEY = 'biteplan.theme'
/** Status-bar / browser UI colors (match the page background: slate-50 / slate-950). */
const THEME_COLORS: Record<Theme, string> = { light: '#f8fafc', dark: '#020617' }

/** Saved choice, else the system setting. */
export function initialTheme(): Theme {
  try {
    const saved = JSON.parse(localStorage.getItem(THEME_KEY) ?? 'null')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Unreadable value: fall back to the system setting.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Puts the theme on <html> (Tailwind `dark:` variants) and recolors the PWA status bar. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
}
