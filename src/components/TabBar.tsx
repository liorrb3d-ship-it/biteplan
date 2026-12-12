import { NotebookPen, BookOpen, CalendarDays, ChartColumn, Cigarette, GlassWater, Pill, ShoppingBasket, type LucideIcon } from 'lucide-react'

export type AppTab = 'plan' | 'recipes' | 'ingredients' | 'drinks' | 'smoking' | 'meds' | 'journal' | 'history'
export const APP_TABS: AppTab[] = ['plan', 'recipes', 'ingredients', 'drinks', 'smoking', 'meds', 'journal', 'history']

const TABS: [AppTab, string, LucideIcon][] = [
  ['plan', 'תכנון', CalendarDays],
  ['recipes', 'מתכונים', BookOpen],
  ['ingredients', 'מצרכים', ShoppingBasket],
  ['drinks', 'שתייה', GlassWater],
  ['smoking', 'עישון', Cigarette],
  ['meds', 'תרופות', Pill],
  ['journal', 'יומן', NotebookPen],
  ['history', 'היסטוריה', ChartColumn],
]

interface Props {
  tab: AppTab
  onChange: (t: AppTab) => void
}

/** App sections: a fixed bottom bar on phones (eight compact icon + label tabs, ~47 px each at 375 px), sticky top tabs from md up. */
export default function TabBar({ tab, onChange }: Props) {
  const pick = (t: AppTab) => {
    onChange(t)
    window.scrollTo({ top: 0 })
  }
  return (
    <nav
      aria-label="ניווט"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:sticky md:top-0 md:bottom-auto md:-mx-4 md:border-t-0 md:border-b md:px-4 md:py-2"
    >
      <div role="tablist" className="mx-auto flex max-w-4xl md:gap-2">
        {TABS.map(([id, label, Icon]) => {
          const on = tab === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => pick(id)}
              className={`flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-0 text-[10px] leading-tight min-[400px]:text-[11px] font-medium transition-colors md:min-h-10 md:flex-none md:flex-row md:gap-2 md:rounded-xl md:px-3 md:text-sm ${
                on ? 'text-emerald-700 dark:text-emerald-400 md:bg-emerald-50 dark:md:bg-emerald-950/50' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 md:hover:bg-slate-100 dark:md:hover:bg-slate-800'
              }`}
            >
              <span className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors md:h-auto md:w-auto md:bg-transparent ${on ? 'bg-emerald-100 dark:bg-emerald-900/60 dark:md:bg-transparent' : ''}`}>
                <Icon className="size-5 shrink-0" strokeWidth={1.75} fill={on ? 'currentColor' : 'none'} fillOpacity={0.15} aria-hidden />
              </span>
              <span className="max-w-full truncate">{label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
