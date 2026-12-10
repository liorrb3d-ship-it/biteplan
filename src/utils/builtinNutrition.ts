import baseIngredients from '../data/ingredients.json'
import localRecipes from '../data/recipes.json'
import type { Ingredient, Nutrition, PlannedMeal, Recipe } from '../types'
import { recipeItems, totalFor } from './calculations'

const sameMacros = (a: Nutrition, b: Nutrition) =>
  (['calories', 'protein', 'carbs', 'fat'] as const).every((k) => Math.abs(a[k] - b[k]) <= 1)

/** Precomputed nutrition of built-in recipes whose values are just the sum of their ingredients. */
const AUTO = new Map(
  (localRecipes as Recipe[]).flatMap((r) =>
    r.nutrition && sameMacros(r.nutrition, totalFor(recipeItems(r), baseIngredients as Ingredient[])) ? [[r.id, r.nutrition] as const] : [],
  ),
)

/**
 * Built-in recipes. Precomputed nutrition that only repeats the ingredient sum is dropped, so values
 * always follow the current (possibly user-edited) ingredients. Hand-set values are kept.
 */
export const LOCAL_RECIPES: Recipe[] = (localRecipes as Recipe[]).map((r) => (AUTO.has(r.id) ? { ...r, nutrition: undefined } : r))

/** Planned meals from built-in recipes used to copy that precomputed nutrition; drop the copy too. */
export function withLiveNutrition(meal: PlannedMeal): PlannedMeal {
  const pre = meal.recipeId ? AUTO.get(meal.recipeId) : undefined
  if (!pre || !meal.nutrition || !sameMacros(meal.nutrition, pre)) return meal
  const copy = { ...meal }
  delete copy.nutrition
  return copy
}
