import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MEAL_LABELS, RECIPE_MEAL_LABELS, TAG_LABELS, recipeMeals, slotKind } from '../types'
import type { ActiveFilters, DietTag, Ingredient, MealType, PlannedMeal, Recipe } from '../types'
import { matchesFilters } from '../utils/calculations'
import IngredientPickList from './IngredientPickList'
import RecipePickItems from './RecipePickItems'

interface Props {
  slot: MealType
  dayName: string
  recipes: Recipe[]
  ingredients: Ingredient[]
  filters: ActiveFilters
  onPick: (r: Recipe) => void
  /** Adds several single ingredients at once (snack tab, or ingredients found by search). */
  onPickItems: (meals: Omit<PlannedMeal, 'id'>[]) => void
  onClose: () => void
}

/** Single ingredients first (the default), recipes second. */
const TABS = [
  ['items', 'מצרכים בודדים'],
  ['recipes', 'מתכונים'],
] as const

/**
 * "הוסף ארוחה" sheet opened from a slot's "+". With an empty search: a "מצרכים בודדים" tab (default, with quantities)
 * and a "מתכונים" tab (this slot's meal kind, A-Z). Typing searches every recipe and ingredient, whatever the meal kind.
 * The active diet filters always apply.
 */
export default function QuickAddPicker({ slot, dayName, recipes, ingredients, filters, onPick, onPickItems, onClose }: Props) {
  const [query, setQuery] = useState('')
  const q = query.trim()
  const searching = q !== ''
  const kind = slotKind(slot)
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('items')
  const items = !searching && tab === 'items'
  const active = (Object.keys(filters) as DietTag[]).filter((t) => filters[t])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const list = recipes
    .filter((r) => (searching ? r.title.includes(q) : recipeMeals(r).includes(kind)) && matchesFilters(r.tags, filters))
    .sort((a, b) => a.title.localeCompare(b.title, 'he'))
  const hasIngredients = searching && ingredients.some((i) => matchesFilters(i.tags, filters) && i.nameHe.includes(q))

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-slate-900/40 dark:bg-black/60 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-label={`הוספה ל${MEAL_LABELS[slot]}`}
        className="flex max-h-[85vh] w-full max-w-md flex-col rounded-t-2xl bg-white dark:bg-slate-900 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 p-3">
          <h3 className="min-w-0 font-semibold">
            הוספה ל{MEAL_LABELS[slot]} · {dayName}
          </h3>
          <button type="button" onClick={onClose} className="ms-auto shrink-0 rounded-full p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="סגור">
            <X className="size-5" />
          </button>
        </header>
        <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 p-3 text-sm">
          {!searching && (
            <div className="grid grid-cols-2 rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5" role="tablist" aria-label="סוג הוספה">
              {TABS.map(([t, label]) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`min-h-9 rounded-md px-2 ${tab === t ? 'bg-white dark:bg-slate-600 font-medium shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}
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
            placeholder="חיפוש בכל המתכונים והמצרכים"
            aria-label="חיפוש מתכון או מצרך"
            className="min-h-10 w-full rounded-lg border border-slate-300 dark:border-slate-600 px-2 py-1"
          />
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            {searching ? 'תוצאות מכל הארוחות' : items ? 'מצרכים מסודרים לפי א״ב' : `מציג רק ${RECIPE_MEAL_LABELS[kind]}`}
            {active.map((t) => (
              <span key={t} className="rounded-full bg-sky-600 px-2 py-0.5 font-medium text-white">
                {TAG_LABELS[t]}
              </span>
            ))}
          </div>
        </div>
        {searching || items ? (
          <IngredientPickList
            ingredients={ingredients}
            filters={filters}
            query={query}
            onAdd={onPickItems}
            heading={searching ? 'מצרכים' : undefined}
            emptyText={searching ? (list.length ? '' : 'לא נמצאו מתכונים או מצרכים.') : undefined}
            before={
              searching &&
              list.length > 0 && (
                <>
                  {hasIngredients && <li className="text-xs font-semibold text-slate-500 dark:text-slate-400">מתכונים</li>}
                  <RecipePickItems recipes={list} ingredients={ingredients} onPick={onPick} />
                </>
              )
            }
          />
        ) : (
          <ul className="flex-1 space-y-1.5 overflow-y-auto p-3">
            {list.length === 0 && <li className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">אין מתכונים מתאימים ל{RECIPE_MEAL_LABELS[kind]} עם הסינון הנוכחי.</li>}
            <RecipePickItems recipes={list} ingredients={ingredients} onPick={onPick} />
          </ul>
        )}
      </div>
    </div>
  )
}
