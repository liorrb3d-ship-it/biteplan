import { createContext, useContext } from 'react'
import type { Ingredient, Nutrition, PlannedMeal, Recipe } from '../types'
import { EMPTY_NUTRITION, mealNutrition } from '../utils/calculations'
import { mealIcon } from '../utils/icons'
import { qtyTitle, singleItem } from '../utils/singleItems'

/** What a meal card shows: live icon, display title ("2 × ביצה קשה"), nutrition, and the unit count of single items. */
export interface MealInfo {
  icon: string
  title: string
  n: Nutrition
  qty?: number
}

/** Resolves a planned meal against the current recipes and ingredients (provided by App). */
export const MealInfoContext = createContext<(meal: PlannedMeal) => MealInfo>((m) => ({
  icon: mealIcon(m),
  title: m.title ?? 'ארוחה',
  n: m.nutrition ?? EMPTY_NUTRITION,
}))

export const useMealInfo = () => useContext(MealInfoContext)

/** Live card info of a meal: single ingredients on the unit grid are titled "qty × name". */
export function mealInfo(m: PlannedMeal, recipes: Recipe[], ingredients: Ingredient[]): MealInfo {
  const si = singleItem(m, ingredients)
  return { icon: mealIcon(m, recipes, ingredients), title: si?.qty ? qtyTitle(si.ing, si.qty) : (m.title ?? 'ארוחה'), n: mealNutrition(m, ingredients), qty: si?.qty }
}
