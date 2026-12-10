import { Clock, Plus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MEAL_LABELS, RECIPE_MEAL_LABELS, TAG_LABELS, recipeMeals, slotKind } from '../types'
import type { ActiveFilters, DietTag, Ingredient, MealType, PlannedMeal, Recipe } from '../types'
import { matchesFilters, recipeNutrition } from '../utils/calculations'
import IngredientPickList from './IngredientPickList'

interface Props {
  slot: MealType
  dayName: string
  recipes: Recipe[]
  ingredients: Ingredient[]
  filters: ActiveFilters
  onPick: (r: Recipe) => void
  /** Snack slots only: adds several single ingredients at once. */
  onPickItems: (meals: Omit<PlannedMeal, 'id'>[]) => void
  onClose: () => void
}

const TABS = [
  ['recipes', 'מתכונים'],
  ['items', 'מצרכים בודדים'],
] as const

/**
 * Sheet opened from a slot's "+": only recipes for this slot's meal kind that match the active diet filters.
 * Snack slots also get a "מצרכים בודדים" tab for adding single ingredients.
 */
export default function QuickAddPicker({ slot, dayName, recipes, ingredients, filters, onPick, onPickItems, onClose }: Props) {
  const [query, setQuery] = useState('')
  const kind = slotKind(slot)
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('recipes')
  const items = kind === 'snack' && tab === 'items'
  const active = (Object.keys(filters) as DietTag[]).filter((t) => filters[t])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const list = recipes
    .filter((r) => recipeMeals(r).includes(kind) && matchesFilters(r.tags, filters) && r.title.includes(query.trim()))
    .sort((a, b) => a.title.localeCompare(b.title, 'he'))

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-slate-900/40 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-label={`הוספה ל${MEAL_LABELS[slot]}`}
        className="flex max-h-[85vh] w-full max-w-md flex-col rounded-t-2xl bg-white shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center gap-2 border-b border-slate-200 p-3">
          <h3 className="min-w-0 font-semibold">
            הוספה ל{MEAL_LABELS[slot]} · {dayName}
          </h3>
          <button type="button" onClick={onClose} className="ms-auto shrink-0 rounded-full p-2 text-slate-500 hover:bg-slate-100" aria-label="סגור">
            <X className="size-5" />
          </button>
        </header>
        <div className="space-y-2 border-b border-slate-100 p-3 text-sm">
          {kind === 'snack' && (
            <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-0.5" role="tablist" aria-label="סוג הוספה">
              {TABS.map(([t, label]) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`min-h-9 rounded-md px-2 ${tab === t ? 'bg-white font-medium shadow-sm' : 'text-slate-600'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={items ? 'חיפוש מצרך' : 'חיפוש מתכון'}
            className="min-h-10 w-full rounded-lg border border-slate-300 px-2 py-1"
          />
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
            {items ? 'מצרכים מסודרים לפי א״ב' : `מציג רק ${RECIPE_MEAL_LABELS[kind]}`}
            {active.map((t) => (
              <span key={t} className="rounded-full bg-sky-600 px-2 py-0.5 font-medium text-white">
                {TAG_LABELS[t]}
              </span>
            ))}
          </div>
        </div>
        {items ? (
          <IngredientPickList ingredients={ingredients} filters={filters} query={query} onAdd={onPickItems} />
        ) : (
          <ul className="flex-1 space-y-1.5 overflow-y-auto p-3">
            {list.length === 0 && <li className="py-6 text-center text-sm text-slate-500">אין מתכונים מתאימים ל{RECIPE_MEAL_LABELS[kind]} עם הסינון הנוכחי.</li>}
            {list.map((r) => {
              const n = recipeNutrition(r, ingredients)
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => onPick(r)}
                    className="flex w-full items-center gap-2 rounded-xl bg-slate-50 p-2 text-start ring-1 ring-slate-200 hover:bg-emerald-50 hover:ring-emerald-300"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{r.title}</span>
                      <span className="flex flex-wrap items-center gap-x-1 text-xs text-slate-500">
                        <Clock className="size-3" aria-hidden /> {r.prepTimeMinutes} דק' · {n.calories} קק"ל · {n.carbs} ג' פחמ' ·{' '}
                        {n.protein} ג' חלבון
                      </span>
                    </span>
                    <Plus className="size-5 shrink-0 text-emerald-600" aria-hidden />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
