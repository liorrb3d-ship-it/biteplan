import type { Ingredient } from '../types'

/** True for ingredients measured only by whole units (eggs). */
export const isCounted = (ing?: Ingredient): ing is Ingredient & { unit: NonNullable<Ingredient['unit']> } =>
  !!ing?.countOnly && !!ing.unit

/** Grams/ml -> unit count, to the nearest half (old data may hold half an egg). */
export const toCount = (ing: Ingredient, amount: number) => Math.round((amount / (ing.unit?.amount || 1)) * 2) / 2

/** Unit count -> grams/ml for storage and macro math. */
export const fromCount = (ing: Ingredient, count: number) => count * (ing.unit?.amount ?? 1)

/** Measure label next to an amount input: "ביצים", "מ\"ל" or "ג'". */
export const measureLabel = (ing?: Ingredient) =>
  isCounted(ing) ? (ing.unit.pluralHe ?? ing.unit.nameHe) : ing?.basis === 'ml' ? 'מ"ל' : "ג'"

/** Display amount: "1 ביצה", "2 ביצים", "150 ג'", "240 מ\"ל". */
export function formatAmount(ing: Ingredient | undefined, amount: number): string {
  if (!isCounted(ing)) return `${amount} ${measureLabel(ing)}`
  const n = toCount(ing, amount)
  const num = n === 0.5 ? '½' : String(n)
  return `${num} ${n <= 1 ? ing.unit.nameHe : (ing.unit.pluralHe ?? ing.unit.nameHe)}`
}
