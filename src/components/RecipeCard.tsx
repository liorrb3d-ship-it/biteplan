import { Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react'
import type { ActiveFilters, Ingredient, Recipe } from '../types'
import RecipeDetails from './RecipeDetails'

interface Props {
  recipe: Recipe
  ingredients: Ingredient[]
  filters: ActiveFilters
  onAdd: () => void
  onEdit: () => void
  /** Deletes a user recipe, or restores an edited built-in one. */
  onDelete: () => void
}

/** A recipe in the recipe list: shared details plus edit/delete and "add to plan". */
export default function RecipeCard(props: Props) {
  const { recipe, ingredients, filters, onAdd, onEdit, onDelete } = props
  return (
    <article className="flex flex-col gap-2 rounded-xl bg-slate-50 dark:bg-slate-950 p-3 ring-1 ring-slate-200 dark:ring-slate-700">
      <RecipeDetails
        recipe={recipe}
        ingredients={ingredients}
        filters={filters}
        actions={
          <>
            <button type="button" onClick={onEdit} className="flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300 ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-white dark:hover:bg-slate-900">
              <Pencil className="size-3.5" /> ערוך
            </button>
            {(recipe.source === 'custom' || recipe.edited) && (
              <button
                type="button"
                onClick={onDelete}
                className="p-1 text-slate-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400"
                title={recipe.edited ? 'שחזר למתכון המקורי' : 'מחק מתכון'}
              >
                {recipe.edited ? <RotateCcw className="size-4" /> : <Trash2 className="size-4" />}
              </button>
            )}
          </>
        }
      />

      <div className="mt-auto pt-1">
        <button
          type="button"
          onClick={onAdd}
          className="flex w-full items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus className="size-4" /> הוסף לתכנון
        </button>
      </div>
    </article>
  )
}
