import { Clock } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ActiveFilters, DietTag, Ingredient, Recipe } from '../types'
import { recipeNutrition } from '../utils/calculations'
import { ingredientIcon, recipeIcon } from '../utils/icons'
import { formatAmount } from '../utils/units'
import IconBadge from './IconBadge'

/** Badge labels on recipe cards. */
const BADGES: Record<DietTag, string> = {
  'lactose-free': 'תואם לקטוז',
  'stomach-friendly': 'קיבה רגישה',
}

interface Props {
  recipe: Recipe
  ingredients: Ingredient[]
  filters: ActiveFilters
  /** Extra controls at the end of the prep-time row (edit/delete on the recipe list). */
  actions?: ReactNode
  /** Open the preparation steps by default. */
  stepsOpen?: boolean
}

/** Recipe content in the spec's fixed order: prep time, filter badges, then title/macros/ingredients. */
export default function RecipeDetails({ recipe, ingredients, filters, actions, stepsOpen }: Props) {
  const byId = new Map(ingredients.map((i) => [i.id, i]))
  const n = recipeNutrition(recipe, ingredients)
  const macros: [string, number][] = [
    ['חלבון', n.protein],
    ['פחמימות', n.carbs],
    ['שומן', n.fat],
  ]

  return (
    <>
      {/* 1. Prep time */}
      <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
        <Clock className="size-4" aria-hidden />
        זמן הכנה: {recipe.prepTimeMinutes} דק'
        {recipe.source === 'custom' && <span className="rounded-full bg-violet-100 dark:bg-violet-900/50 px-2 text-xs text-violet-800 dark:text-violet-200">שלי</span>}
        {recipe.edited && <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-2 text-xs text-amber-800 dark:text-amber-200">נערך</span>}
        {actions && <span className="ms-auto flex items-center gap-1">{actions}</span>}
      </div>

      {/* 2. Filter badges (solid when that filter is active) */}
      {recipe.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {recipe.tags.map((t) => (
            <span
              key={t}
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                filters[t] ? 'bg-sky-600 text-white' : 'bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200'
              }`}
            >
              {BADGES[t]}
            </span>
          ))}
        </div>
      )}

      {/* 3. Title, macros, ingredients */}
      <h3 className="font-semibold">
        <IconBadge icon={recipeIcon(recipe)} size="md" className="me-2 align-middle" />
        {recipe.title}
      </h3>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
        <span className="font-medium">{n.calories} קק"ל</span>
        {macros.map(([label, v]) => (
          <span key={label} className="text-slate-600 dark:text-slate-300">
            {label} {v} ג'
          </span>
        ))}
      </div>
      {recipe.servings > 1 && <p className="text-xs text-slate-500 dark:text-slate-400">ערכים למנה אחת מתוך {recipe.servings}</p>}
      <ul className="list-disc ps-5 text-sm text-slate-700 dark:text-slate-200">
        {recipe.ingredients.map((it) => {
          const ing = byId.get(it.ingredientId)
          const missing = ing && !ing.inStock
          return (
            <li key={it.ingredientId} className={missing ? 'text-amber-700 dark:text-amber-300' : ''}>
              {ing && <IconBadge icon={ingredientIcon(ing)} size="xs" className="me-1.5 align-middle" />}
              {ing?.nameHe ?? it.ingredientId} · {formatAmount(ing, it.amount)}
              {missing && ' (לא במלאי)'}
            </li>
          )
        })}
      </ul>
      {recipe.steps.length > 0 && (
        <details className="text-sm text-slate-700 dark:text-slate-200" open={stepsOpen}>
          <summary className="cursor-pointer text-slate-500 dark:text-slate-400">אופן ההכנה</summary>
          <ol className="mt-1 list-decimal space-y-0.5 ps-5">
            {recipe.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </details>
      )}
    </>
  )
}
