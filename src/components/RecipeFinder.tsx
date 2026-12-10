import { BookOpen, Plus } from 'lucide-react'
import { useState } from 'react'
import type { RecipeDraft, RecipeLibrary } from '../hooks/useRecipeLibrary'
import type { ActiveFilters, Ingredient, MealType, PlannedMeal, Recipe } from '../types'
import { MEAL_LABELS, recipeMeals } from '../types'
import { matchesFilters, recipeToMeal } from '../utils/calculations'
import { ingredientIcon } from '../utils/icons'
import PlanTargetPicker, { type PlanTarget } from './PlanTargetPicker'
import QuickAddIngredient from './QuickAddIngredient'
import RecipeCard from './RecipeCard'
import RecipeForm from './RecipeForm'
import RecipeToolbar, { type Tab } from './RecipeToolbar'

interface Props {
  today: string
  ingredients: Ingredient[]
  filters: ActiveFilters
  onFiltersChange: (f: ActiveFilters) => void
  onAddMeal: (date: string, slot: MealType, meal: Omit<PlannedMeal, 'id'>) => void
  library: RecipeLibrary
}

/** null = form closed, 'new' = new recipe, otherwise the recipe being edited. */
type Editing = null | 'new' | Recipe

export default function RecipeFinder({ today, ingredients, filters, onFiltersChange, onAddMeal, library }: Props) {
  const { all, save, remove } = library
  const [editing, setEditing] = useState<Editing>(null)
  const [tab, setTab] = useState<Tab>('all')
  const [query, setQuery] = useState('')
  const [inStockOnly, setInStockOnly] = useState(true)
  const [picked, setTarget] = useState<PlanTarget>({ date: today, slot: 'breakfast' })
  // After midnight a picked day may be in the past: fall back to today.
  const target = picked.date < today ? { ...picked, date: today } : picked
  const [notice, setNotice] = useState('')

  const stock = new Set(ingredients.filter((i) => i.inStock).map((i) => i.id))
  const visible = all
    .filter(
      (r) =>
        (tab === 'all' || recipeMeals(r).includes(tab)) &&
        matchesFilters(r.tags, filters) &&
        (!inStockOnly || r.ingredients.every((i) => stock.has(i.ingredientId))) &&
        r.title.includes(query.trim()),
    )
    .sort((a, b) => a.title.localeCompare(b.title, 'he'))

  const flash = (text: string) => {
    setNotice(text)
    window.setTimeout(() => setNotice(''), 2500)
  }
  const add = (meal: Omit<PlannedMeal, 'id'>) => {
    onAddMeal(target.date, target.slot, meal)
    flash(`"${meal.title}" נוסף ל${MEAL_LABELS[target.slot]}`)
  }
  const onSave = (draft: RecipeDraft) => {
    const r = save(draft)
    setEditing(null)
    if (!draft.id) setTab(recipeMeals(r)[0] ?? 'all')
    flash(`"${r.title}" נשמר`)
  }
  const pickTab = (t: Tab) => {
    setTab(t)
    if (t !== 'all') setTarget((p) => ({ ...p, slot: t === 'snack' ? 'afternoonSnack' : t }))
  }
  const edit = (r: Recipe) => {
    setEditing(r)
    window.requestAnimationFrame(() => document.getElementById('recipe-form')?.scrollIntoView({ behavior: 'smooth' }))
  }

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
      <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 dark:border-slate-700 p-3">
        <BookOpen className="size-5 text-emerald-600 dark:text-emerald-400" aria-hidden />
        <h2 className="text-lg font-semibold">מתכונים</h2>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חיפוש מתכון"
          className="ms-auto w-40 rounded-lg border border-slate-300 dark:border-slate-600 px-2 py-1 text-sm"
        />
        <button
          type="button"
          onClick={() => setEditing((e) => (e === 'new' ? null : 'new'))}
          className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus className="size-4" /> מתכון חדש
        </button>
      </header>

      <div className="space-y-3 p-3">
        {editing && (
          <div id="recipe-form" className="scroll-mt-4">
            <RecipeForm
              key={editing === 'new' ? 'new' : editing.id}
              ingredients={ingredients}
              initial={editing === 'new' ? undefined : editing}
              onCancel={() => setEditing(null)}
              onSave={onSave}
            />
          </div>
        )}
        <RecipeToolbar
          filters={filters}
          onFiltersChange={onFiltersChange}
          inStockOnly={inStockOnly}
          onInStockOnly={setInStockOnly}
          tab={tab}
          onTab={pickTab}
        />
        <PlanTargetPicker today={today} value={target} onChange={setTarget} />
        <QuickAddIngredient
          ingredients={ingredients.filter((i) => matchesFilters(i.tags, filters))}
          onAdd={(ing, amount) => add({ title: ing.nameHe, icon: ingredientIcon(ing), items: [{ ingredientId: ing.id, amount }] })}
        />
        <p role="status" className="min-h-5 text-sm text-emerald-700 dark:text-emerald-400">
          {notice}
        </p>

        {visible.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">אין מתכונים שמתאימים לסינון הנוכחי.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {visible.map((r) => (
              <RecipeCard
                key={r.id}
                recipe={r}
                ingredients={ingredients}
                filters={filters}
                onAdd={() => add(recipeToMeal(r))}
                onEdit={() => edit(r)}
                onDelete={() => remove(r)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
