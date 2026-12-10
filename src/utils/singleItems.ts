import type { Ingredient, PlannedMeal } from '../types'
import { ingredientIcon } from './icons'
import { formatAmount, isCounted } from './units'

/** One ingredient chosen in the snack picker: a count of its household unit, or grams/ml. */
export interface IngredientPick {
  qty: number
  mode: 'unit' | 'g'
}

/** Starts at one unit (one banana, one handful of almonds) when the ingredient has a unit, else 100 g. */
export const defaultPick = (ing: Ingredient): IngredientPick => (ing.unit ? { qty: 1, mode: 'unit' } : { qty: 100, mode: 'g' })

/** Grams/ml stored for a pick. */
export const pickAmount = (ing: Ingredient, p: IngredientPick) =>
  p.mode === 'unit' && ing.unit ? Math.round(p.qty * ing.unit.amount * 10) / 10 : p.qty

/** Quantity label: "בננה בינונית", "2 × חופן", "2 ביצים", "150 ג'". */
export function pickLabel(ing: Ingredient, p: IngredientPick): string {
  const amount = pickAmount(ing, p)
  if (isCounted(ing) || p.mode === 'g' || !ing.unit) return formatAmount(ing, amount)
  return p.qty === 1 ? ing.unit.nameHe : `${p.qty} × ${ing.unit.nameHe}`
}

/** A planned-meal entry holding one ingredient (same shape as the recipe tab's single-ingredient add). */
export const pickToMeal = (ing: Ingredient, p: IngredientPick): Omit<PlannedMeal, 'id'> => ({
  title: `${ing.nameHe} (${pickLabel(ing, p)})`,
  icon: ingredientIcon(ing),
  items: [{ ingredientId: ing.id, amount: pickAmount(ing, p) }],
})
