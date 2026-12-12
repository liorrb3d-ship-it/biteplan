import { Clock, Plus } from 'lucide-react'
import type { Ingredient, Recipe } from '../types'
import { recipeNutrition } from '../utils/calculations'
import { recipeIcon } from '../utils/icons'
import IconBadge from './IconBadge'

interface Props {
  recipes: Recipe[]
  ingredients: Ingredient[]
  onPick: (r: Recipe) => void
}

/** Recipe rows (as <li> items) for the add-meal picker. */
export default function RecipePickItems({ recipes, ingredients, onPick }: Props) {
  return (
    <>
      {recipes.map((r) => {
        const n = recipeNutrition(r, ingredients)
        return (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => onPick(r)}
              className="flex w-full items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-950 p-2 text-start ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:ring-emerald-300 dark:hover:ring-emerald-700"
            >
              <span aria-hidden className="shrink-0 text-xl">
                <IconBadge icon={recipeIcon(r)} size="md" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{r.title}</span>
                <span className="flex flex-wrap items-center gap-x-1 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="size-3" aria-hidden /> {r.prepTimeMinutes} דק' · {n.calories} קק"ל · {n.carbs} ג' פחמ' ·{' '}
                  {n.protein} ג' חלבון
                </span>
              </span>
              <Plus className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
            </button>
          </li>
        )
      })}
    </>
  )
}
