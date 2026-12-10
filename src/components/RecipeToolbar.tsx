import type { ActiveFilters, RecipeMeal } from '../types'
import { RECIPE_MEAL_LABELS } from '../types'
import FilterToggles from './FilterToggles'

export type Tab = 'all' | RecipeMeal
const TABS: [Tab, string][] = [
  ['all', 'הכל'],
  ...(Object.entries(RECIPE_MEAL_LABELS) as [RecipeMeal, string][]).map(([k, v]) => [k, v.replace('ארוחת ', '')] as [Tab, string]),
]

interface Props {
  filters: ActiveFilters
  onFiltersChange: (f: ActiveFilters) => void
  inStockOnly: boolean
  onInStockOnly: (v: boolean) => void
  tab: Tab
  onTab: (t: Tab) => void
}

/** Diet filters, the in-stock switch and meal tabs above the recipe list. */
export default function RecipeToolbar({ filters, onFiltersChange, inStockOnly, onInStockOnly, tab, onTab }: Props) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <FilterToggles filters={filters} onChange={onFiltersChange} />
        <label className="flex items-center gap-1.5 text-sm">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => onInStockOnly(e.target.checked)} />
          רק ממצרכים שיש במלאי
        </label>
      </div>
      <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-sm">
        {TABS.map(([t, label]) => (
          <button
            key={t}
            type="button"
            onClick={() => onTab(t)}
            className={`rounded-md px-3 py-1 ${tab === t ? 'bg-white dark:bg-slate-600 font-medium shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  )
}
