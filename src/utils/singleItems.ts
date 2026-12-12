import type { Ingredient, PlannedMeal } from '../types'
import { ingredientIcon } from './icons'
import { formatAmount } from './units'

/** One ingredient chosen in the meal picker: a count of its household unit, or grams/ml. */
export interface IngredientPick {
  qty: number
  mode: 'unit' | 'g'
}

/** One-tap quantity pills (in household units); the stepper moves in halves from 0.5 up. */
export const QUICK_QTYS = [0.5, 1, 1.5, 2, 3]
export const QTY_STEP = 0.5
export const MIN_QTY = 0.5
export const MAX_QTY = 20

/** Snaps a unit count to the 0.5 grid within MIN_QTY..MAX_QTY. */
export const clampQty = (q: number) => Math.min(MAX_QTY, Math.max(MIN_QTY, Math.round(q * 2) / 2))

/** "0.5", "1", "1.5". */
export const fmtQty = (q: number) => String(Math.round(q * 2) / 2)

/** Starts at one unit (one egg, one avocado, one handful) when the ingredient has a unit, else 100 g. */
export const defaultPick = (ing: Ingredient): IngredientPick => (ing.unit ? { qty: 1, mode: 'unit' } : { qty: 100, mode: 'g' })

/** Grams/ml stored for a pick. */
export const pickAmount = (ing: Ingredient, p: IngredientPick) =>
  p.mode === 'unit' && ing.unit ? Math.round(p.qty * ing.unit.amount * 10) / 10 : p.qty

/** Meal-card title of a unit pick: "2 × ביצה קשה", "0.5 × אבוקדו". */
export const qtyTitle = (ing: Ingredient, qty: number) => `${fmtQty(qty)} × ${ing.nameHe}`

/** A planned-meal entry holding one ingredient. Unit picks are titled "qty × name"; gram picks "name (150 ג')". */
export const pickToMeal = (ing: Ingredient, p: IngredientPick): Omit<PlannedMeal, 'id'> => ({
  title: p.mode === 'unit' && ing.unit ? qtyTitle(ing, p.qty) : `${ing.nameHe} (${formatAmount(ing, pickAmount(ing, p))})`,
  icon: ingredientIcon(ing),
  items: [{ ingredientId: ing.id, amount: pickAmount(ing, p) }],
})

/** A single-ingredient meal: its ingredient, and its unit count when the amount sits on the 0.5-unit grid. */
export function singleItem(meal: Pick<PlannedMeal, 'recipeId' | 'items' | 'nutrition'>, ingredients: Ingredient[]) {
  if (meal.recipeId || meal.nutrition || meal.items?.length !== 1) return null
  const item = meal.items[0]
  const ing = ingredients.find((i) => i.id === item.ingredientId)
  if (!ing) return null
  if (!ing.unit) return { ing, qty: undefined }
  const q = item.amount / ing.unit.amount
  const r = Math.round(q * 2) / 2
  return { ing, qty: r > 0 && Math.abs(q - r) < 0.02 ? r : undefined }
}
