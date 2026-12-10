import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { ActiveFilters, Ingredient, PlannedMeal, Recipe } from '../types'
import { mealNutrition, recipeItems } from '../utils/calculations'
import { formatAmount } from '../utils/units'
import RecipeDetails from './RecipeDetails'

interface Props {
  meal: PlannedMeal
  recipes: Recipe[]
  ingredients: Ingredient[]
  filters: ActiveFilters
  onClose: () => void
}

/** Recipe view of a planned meal: the planned (per-serving) amounts on top of the recipe's prep time, tags and steps. */
function plannedRecipe(meal: PlannedMeal, recipes: Recipe[]): Recipe | null {
  const r = meal.recipeId ? recipes.find((x) => x.id === meal.recipeId) : undefined
  if (!r) return null
  return { ...r, title: meal.title ?? r.title, servings: 1, ingredients: meal.items ?? recipeItems(r), nutrition: meal.nutrition }
}

/** Simple view for a meal without a recipe (a single ingredient, or a recipe that was deleted). */
function MealItems({ meal, ingredients }: { meal: PlannedMeal; ingredients: Ingredient[] }) {
  const n = mealNutrition(meal, ingredients)
  const byId = new Map(ingredients.map((i) => [i.id, i]))
  const items = meal.items ?? []
  return (
    <>
      <h3 className="font-semibold">{meal.title ?? 'ארוחה'}</h3>
      <dl className="grid grid-cols-3 gap-2 text-center text-sm">
        {(
          [
            ['חלבון', `${n.protein} ג'`],
            ['פחמימות', `${n.carbs} ג'`],
            ['קלוריות', `${n.calories}`],
          ] as const
        ).map(([label, v]) => (
          <div key={label} className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
            <dt className="text-xs text-slate-500">{label}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      {items.length > 0 && (
        <ul className="list-disc ps-5 text-sm text-slate-700">
          {items.map((it) => {
            const ing = byId.get(it.ingredientId)
            return (
              <li key={it.ingredientId}>
                {ing?.nameHe ?? it.ingredientId} · {formatAmount(ing, it.amount)}
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}

/** Modal with the full details of a planned meal. Closes on ×, backdrop click or Escape. */
export default function MealDetailsModal({ meal, recipes, ingredients, filters, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const recipe = plannedRecipe(meal, recipes)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    const opener = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={meal.title ?? 'פרטי ארוחה'}
        className="flex max-h-[88vh] w-full max-w-md flex-col rounded-t-2xl bg-white shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center gap-2 border-b border-slate-200 px-3 py-2">
          <h2 className="min-w-0 truncate text-sm font-medium text-slate-500">{recipe ? 'פרטי מתכון' : meal.items?.length === 1 ? 'פרטי מצרך' : 'פרטי ארוחה'}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="ms-auto flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
            aria-label="סגור"
            title="סגור"
          >
            <X className="size-5" />
          </button>
        </header>
        <div className="flex flex-col gap-2 overflow-y-auto p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {recipe ? (
            <RecipeDetails recipe={recipe} ingredients={ingredients} filters={filters} stepsOpen />
          ) : (
            <MealItems meal={meal} ingredients={ingredients} />
          )}
        </div>
      </div>
    </div>
  )
}
