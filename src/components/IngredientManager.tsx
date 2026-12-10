import { useState } from 'react'
import type { ActiveFilters, Ingredient } from '../types'
import { matchesFilters } from '../utils/calculations'
import AddIngredientForm from './AddIngredientForm'
import FilterToggles from './FilterToggles'
import IngredientRow from './IngredientRow'

type View = 'all' | 'inStock' | 'staple'

const VIEWS: [View, string][] = [
  ['all', 'הכל'],
  ['inStock', 'במלאי'],
  ['staple', 'קבועים'],
]

interface Props {
  ingredients: Ingredient[]
  filters: ActiveFilters
  onFiltersChange: (f: ActiveFilters) => void
  onUpdate: (id: string, patch: Partial<Pick<Ingredient, 'inStock' | 'isStaple'>>) => void
  onAdd: (i: Omit<Ingredient, 'id' | 'isCustom'>) => void
  onRemove: (id: string) => void
}

export default function IngredientManager(props: Props) {
  const { ingredients, filters, onFiltersChange, onUpdate, onAdd, onRemove } = props
  const [view, setView] = useState<View>('all')
  const [query, setQuery] = useState('')

  const visible = ingredients.filter(
    (i) =>
      matchesFilters(i.tags, filters) &&
      (view === 'all' || (view === 'inStock' ? i.inStock : i.isStaple)) &&
      i.nameHe.includes(query.trim()),
  )

  return (
    <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-3">
        <h2 className="text-lg font-semibold">מצרכים</h2>
        <FilterToggles filters={filters} onChange={onFiltersChange} />
        <div className="ms-auto flex items-center gap-2">
          <input
            type="search"
            placeholder="חיפוש…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-32 rounded-lg border border-slate-300 px-2 py-1 text-sm"
          />
          <div className="flex rounded-lg bg-slate-100 p-0.5 text-sm">
            {VIEWS.map(([v, label]) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={`rounded-md px-2 py-0.5 ${view === v ? 'bg-white shadow-sm' : 'text-slate-600'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <ul className="max-h-[28rem] divide-y divide-slate-100 overflow-y-auto">
        {visible.map((item) => (
          <IngredientRow
            key={item.id}
            item={item}
            onToggleStock={() => onUpdate(item.id, { inStock: !item.inStock })}
            onToggleStaple={() => onUpdate(item.id, { isStaple: !item.isStaple })}
            onRemove={item.isCustom ? () => onRemove(item.id) : undefined}
          />
        ))}
        {visible.length === 0 && (
          <li className="p-4 text-center text-sm text-slate-500">אין מצרכים שמתאימים לסינון</li>
        )}
      </ul>
      <p className="border-t border-slate-100 px-3 py-1 text-xs text-slate-500">
        {visible.length} מתוך {ingredients.length} מצרכים
      </p>

      <AddIngredientForm onAdd={onAdd} />
    </section>
  )
}
