import { BookOpen, CalendarDays, ShoppingBasket, type LucideIcon } from 'lucide-react'

export type AppTab = 'plan' | 'recipes' | 'ingredients'

const TABS: [AppTab, string, LucideIcon][] = [
  ['plan', 'תכנון', CalendarDays],
  ['recipes', 'מתכונים', BookOpen],
  ['ingredients', 'מצרכים', ShoppingBasket],
]

interface Props {
  tab: AppTab
  onChange: (t: AppTab) => void
}

/** App sections: a fixed bottom bar on phones, sticky top tabs from md up. */
export default function TabBar({ tab, onChange }: Props) {
  const pick = (t: AppTab) => {
    onChange(t)
    window.scrollTo({ top: 0 })
  }
  return (
    <nav
      aria-label="ניווט"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:sticky md:top-0 md:bottom-auto md:-mx-4 md:border-t-0 md:border-b md:px-4 md:py-2"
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
              className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors md:min-h-10 md:flex-none md:flex-row md:gap-2 md:rounded-xl md:px-4 md:text-sm ${
                on ? 'text-emerald-700 md:bg-emerald-50' : 'text-slate-500 hover:text-slate-800 md:hover:bg-slate-100'
              }`}
            >
              <Icon className="size-6 md:size-5" strokeWidth={on ? 2.4 : 1.8} aria-hidden />
              {label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
