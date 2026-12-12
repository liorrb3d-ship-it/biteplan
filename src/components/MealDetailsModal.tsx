import { Pencil, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { RecipeDraft } from '../hooks/useRecipeLibrary'
import type { ActiveFilters, Ingredient, PlannedMeal, Recipe } from '../types'
import { recipeItems } from '../utils/calculations'
import MealItemsView from './MealItemsView'
import RecipeDetails from './RecipeDetails'
import RecipeForm from './RecipeForm'

interface Props {
  meal: PlannedMeal
  recipes: Recipe[]
  ingredients: Ingredient[]
  filters: ActiveFilters
  onClose: () => void
  /** Saves an edit of the meal's recipe (built-in recipes get an edited copy). */
  onSaveRecipe: (draft: RecipeDraft) => void
  /** Sets the unit count of a single-ingredient meal. */
  onSetQty?: (qty: number) => void
}

/** Recipe view of a planned meal: the planned (per-serving) amounts on top of the recipe's prep time, tags and steps. */
function plannedRecipe(meal: PlannedMeal, recipes: Recipe[]): Recipe | null {
  const r = meal.recipeId ? recipes.find((x) => x.id === meal.recipeId) : undefined
  if (!r) return null
  return { ...r, title: meal.title ?? r.title, servings: 1, ingredients: meal.items ?? recipeItems(r), nutrition: meal.nutrition }
}

/** Modal with the full details of a planned meal. Closes on ×, backdrop click or Escape. */
export default function MealDetailsModal({ meal, recipes, ingredients, filters, onClose, onSaveRecipe, onSetQty }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const recipe = plannedRecipe(meal, recipes)
  const source = meal.recipeId ? recipes.find((x) => x.id === meal.recipeId) : undefined
  const [editing, setEditing] = useState(false)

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
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 dark:bg-black/60 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={meal.title ?? 'פרטי ארוחה'}
        className="flex max-h-[88vh] w-full max-w-md flex-col rounded-t-2xl bg-white dark:bg-slate-900 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 px-3 py-2">
          <h2 className="min-w-0 truncate text-sm font-medium text-slate-500 dark:text-slate-400">{editing ? 'עריכת מתכון' : recipe ? 'פרטי מתכון' : meal.items?.length === 1 ? 'פרטי מצרך' : 'פרטי ארוחה'}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="ms-auto flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="סגור"
            title="סגור"
          >
            <X className="size-5" />
          </button>
        </header>
        <div className="flex flex-col gap-2 overflow-y-auto p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {editing && source ? (
            <RecipeForm
              ingredients={ingredients}
              initial={source}
              onCancel={() => setEditing(false)}
              onSave={(draft) => {
                onSaveRecipe(draft)
                setEditing(false)
              }}
            />
          ) : recipe ? (
            <RecipeDetails
              recipe={recipe}
              ingredients={ingredients}
              filters={filters}
              stepsOpen
              actions={
                source && (
                  <button type="button" onClick={() => setEditing(true)} className="flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300 ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-slate-50 dark:hover:bg-slate-950">
                    <Pencil className="size-3.5" /> ערוך
                  </button>
                )
              }
            />
          ) : (
            <MealItemsView meal={meal} ingredients={ingredients} onSetQty={onSetQty} />
          )}
        </div>
      </div>
    </div>
  )
}
