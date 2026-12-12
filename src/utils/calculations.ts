import { recipeIcon } from './icons'
import type {
  ActiveFilters,
  DayPlan,
  DietTag,
  Ingredient,
  Nutrition,
  PlannedMeal,
  Recipe,
  RecipeIngredient,
} from '../types'

export const EMPTY_NUTRITION: Nutrition = { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }

const round1 = (n: number) => Math.round(n * 10) / 10

/** Nutrition for `amount` grams/ml of an ingredient. */
export function nutritionFor(ing: Ingredient, amount: number): Nutrition {
  const f = amount / 100
  const p = ing.per100
  return {
    calories: Math.round(p.calories * f),
    protein: round1(p.protein * f),
    carbs: round1(p.carbs * f),
    fat: round1(p.fat * f),
    fiber: round1(p.fiber * f),
  }
}

export function sumNutrition(list: Nutrition[]): Nutrition {
  return list.reduce(
    (acc, n) => ({
      calories: acc.calories + n.calories,
      protein: round1(acc.protein + n.protein),
      carbs: round1(acc.carbs + n.carbs),
      fat: round1(acc.fat + n.fat),
      fiber: round1(acc.fiber + n.fiber),
    }),
    EMPTY_NUTRITION,
  )
}

/** Total nutrition of a list of ingredient amounts. Unknown ids are skipped. */
export function totalFor(items: RecipeIngredient[], ingredients: Ingredient[]): Nutrition {
  const byId = new Map(ingredients.map((i) => [i.id, i]))
  return sumNutrition(
    items.flatMap((it) => {
      const ing = byId.get(it.ingredientId)
      return ing ? [nutritionFor(ing, it.amount)] : []
    }),
  )
}

/** True when the item carries every active filter tag. */
export function matchesFilters(tags: DietTag[], filters: ActiveFilters): boolean {
  return (Object.keys(filters) as DietTag[]).every((t) => !filters[t] || tags.includes(t))
}

/** All ingredient items planned for a day (recipe meals store their per-serving items). */
export function dayItems(day: DayPlan): RecipeIngredient[] {
  return Object.values(day.meals).flatMap((meals) => meals.flatMap((m) => m.items ?? []))
}

/** Ingredient amounts for one serving of a recipe. */
export function recipeItems(recipe: Recipe): RecipeIngredient[] {
  const s = Math.max(recipe.servings, 1)
  return recipe.ingredients.map((i) => ({ ...i, amount: round1(i.amount / s) }))
}

/** Nutrition of one planned meal: manual values win over ingredient totals. */
export function mealNutrition(meal: PlannedMeal, ingredients: Ingredient[]): Nutrition {
  return meal.nutrition ?? totalFor(meal.items ?? [], ingredients)
}

/** Nutrition of a whole planned day; `eatenOnly` counts just the meals marked "היה טעים". */
export function dayTotals(day: DayPlan, ingredients: Ingredient[], eatenOnly = false): Nutrition {
  return mealsTotal(Object.values(day.meals).flat(), ingredients, eatenOnly)
}

/** Nutrition of a list of planned meals (one slot, or a whole day). */
export function mealsTotal(meals: PlannedMeal[], ingredients: Ingredient[], eatenOnly = false): Nutrition {
  return sumNutrition(meals.filter((m) => !eatenOnly || m.eaten).map((m) => mealNutrition(m, ingredients)))
}

/** Per-serving nutrition of a recipe: manual values win over ingredient totals. */
export function recipeNutrition(recipe: Recipe, ingredients: Ingredient[]): Nutrition {
  return recipe.nutrition ?? totalFor(recipeItems(recipe), ingredients)
}

/** Calories from macros: protein and carbs 4 kcal/g, fat 9 kcal/g. */
export const caloriesFromMacros = (protein: number, carbs: number, fat: number) =>
  Math.round(protein * 4 + carbs * 4 + fat * 9)

export type MacroKey = 'calories' | 'protein' | 'carbs' | 'fat'
export type MacroInput = Record<MacroKey, string>

/**
 * Final per-serving values from the form: typed macros win over ingredient totals.
 * Blank calories are computed from the macros when any macro was typed, otherwise taken from the ingredients.
 */
export function resolveMacros(input: MacroInput, auto: Nutrition) {
  const num = (k: MacroKey) => (input[k] === '' ? auto[k] : Number(input[k]))
  const typedMacro = input.protein !== '' || input.carbs !== '' || input.fat !== ''
  const [protein, carbs, fat] = [num('protein'), num('carbs'), num('fat')]
  const calories =
    input.calories !== '' ? Number(input.calories) : typedMacro ? caloriesFromMacros(protein, carbs, fat) : auto.calories
  const manual = typedMacro || input.calories !== ''
  return { manual, typedMacro, nutrition: { calories, protein, carbs, fat, fiber: auto.fiber } as Nutrition }
}

/** A planned-meal entry for one serving of a recipe. */
export const recipeToMeal = (r: Recipe): Omit<PlannedMeal, 'id'> => ({
  recipeId: r.id,
  title: r.title,
  icon: recipeIcon(r),
  items: recipeItems(r),
  nutrition: r.nutrition,
})
