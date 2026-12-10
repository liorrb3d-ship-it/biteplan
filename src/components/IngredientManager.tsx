import { Fragment, useState } from 'react'
import type { IngredientEdit } from '../hooks/useIngredients'
import type { ActiveFilters, Ingredient } from '../types'
import { matchesFilters } from '../utils/calculations'
import AddIngredientForm from './AddIngredientForm'
import FilterToggles from './FilterToggles'
import IngredientEditForm from './IngredientEditForm'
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
  onUpdate: (id: string, patch: Partial<Pick<Ingredient, 'inStock' | 'isStaple'> & IngredientEdit>) => void
  onReset: (id: string) => void
  onAdd: (i: Omit<Ingredient, 'id' | 'isCustom'>) => void
  onRemove: (id: string) => void
}

export default function IngredientManager(props: Props) {
  const { ingredients, filters, onFiltersChange, onUpdate, onReset, onAdd, onRemove } = props
  const [view, setView] = useState<View>('all')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const visible = ingredients.filter(
    (i) =>
      matchesFilters(i.tags, filters) &&
      (view === 'all' || (view === 'inStock' ? i.inStock : i.isStaple)) &&
      i.nameHe.includes(query.trim()),
  )

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
      <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 dark:border-slate-700 p-3">
        <h2 className="text-lg font-semibold">מצרכים</h2>
        <FilterToggles filters={filters} onChange={onFiltersChange} />
        <div className="ms-auto flex items-center gap-2">
          <input
            type="search"
            placeholder="חיפוש…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-32 rounded-lg border border-slate-300 dark:border-slate-600 px-2 py-1 text-sm"
          />
          <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-sm">
            {VIEWS.map(([v, label]) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={`rounded-md px-2 py-0.5 ${view === v ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <ul className="max-h-[28rem] divide-y divide-slate-100 dark:divide-slate-800 overflow-y-auto">
        {visible.map((item) => (
          <Fragment key={item.id}>
            <IngredientRow
              item={item}
              onToggleStock={() => onUpdate(item.id, { inStock: !item.inStock })}
              onToggleStaple={() => onUpdate(item.id, { isStaple: !item.isStaple })}
              onEdit={() => setEditingId((id) => (id === item.id ? null : item.id))}
              onReset={item.edited ? () => onReset(item.id) : undefined}
              onRemove={item.isCustom ? () => onRemove(item.id) : undefined}
            />
            {editingId === item.id && (
              <li>
                <IngredientEditForm
                  item={item}
                  onCancel={() => setEditingId(null)}
                  onSave={(edit) => {
                    onUpdate(item.id, edit)
                    setEditingId(null)
                  }}
                />
              </li>
            )}
          </Fragment>
        ))}
        {visible.length === 0 && (
          <li className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">אין מצרכים שמתאימים לסינון</li>
        )}
      </ul>
      <p className="border-t border-slate-100 dark:border-slate-800 px-3 py-1 text-xs text-slate-500 dark:text-slate-400">
        {visible.length} מתוך {ingredients.length} מצרכים
      </p>

      <AddIngredientForm onAdd={onAdd} />
    </section>
  )
}
