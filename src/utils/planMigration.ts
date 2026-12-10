import { MEAL_SLOTS, type DayPlan, type MealType, type PlannedMeal } from '../types'
import { withLiveNutrition } from './builtinNutrition'
import { addDaysISO, isISODate } from './dates'

export const emptyDay = (date: string): DayPlan => ({
  date,
  meals: { breakfast: [], morningSnack: [], lunch: [], afternoonSnack: [], dinner: [] },
})

/** Unique id for a planned meal (ids double as drag ids, so they must never repeat). */
export const newMealId = () => `meal-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

const cleanList = (v: unknown): PlannedMeal[] =>
  Array.isArray(v)
    ? v
        .filter(isObj)
        .map((m) => withLiveNutrition((typeof m.id === 'string' && m.id ? m : { ...m, id: newMealId() }) as unknown as PlannedMeal))
    : []

/**
 * Any stored day (or junk) as a full five-slot day. Meals from the old single "snack" slot
 * move to the afternoon snack; unknown shapes become an empty day instead of crashing.
 */
export function normalizeDay(date: string, day?: unknown): DayPlan {
  const base = emptyDay(date)
  if (!isObj(day) || !isObj(day.meals)) return base
  const old = day.meals
  for (const slot of MEAL_SLOTS) base.meals[slot] = cleanList(old[slot])
  base.meals.afternoonSnack.push(...cleanList(old.snack))
  return base
}

/** Old day-index keys ("0", "day-1", "day2") mean today + n. */
const indexOf = (key: string) => {
  const m = /^(?:day[-_]?)?(\d{1,2})$/i.exec(key)
  return m ? Number(m[1]) : null
}

const appendDay = (into: DayPlan, from: DayPlan) => {
  for (const slot of MEAL_SLOTS) into.meals[slot].push(...from.meals[slot])
}

const isClean = (key: string, day: unknown) =>
  isObj(day) &&
  day.date === key &&
  isObj(day.meals) &&
  !('snack' in day.meals) &&
  MEAL_SLOTS.every((s: MealType) => Array.isArray((day.meals as Record<string, unknown>)[s]))

const ownDate = (day: unknown) =>
  isObj(day) && typeof day.date === 'string' && isISODate(day.date) ? day.date : null

/** Where a stored entry belongs, or null if it can't be placed. */
const targetDate = (key: string, day: unknown, today: string) => {
  if (isISODate(key)) return key
  const n = indexOf(key)
  return ownDate(day) ?? (n !== null ? addDaysISO(today, n) : null)
}

/**
 * Rewrites stored plans to ISO-date keys. Index keys are placed from `today`; a day whose own
 * `date` field is valid keeps that date. Keys that can't be placed are kept untouched, so no meal is lost.
 * Returns the same object when nothing changed.
 */
export function migratePlans(raw: unknown, today: string): Record<string, DayPlan> {
  if (!isObj(raw)) return {}
  const settled = ([k, d]: [string, unknown]) => (isISODate(k) ? isClean(k, d) : !targetDate(k, d, today))
  if (Object.entries(raw).every(settled)) return raw as Record<string, DayPlan>
  const out: Record<string, DayPlan> = {}
  const put = (date: string, day: DayPlan) => (out[date] ? appendDay(out[date], day) : (out[date] = day))
  // ISO keys first, then legacy keys appended into the same dates.
  const entries = Object.entries(raw).sort(([a], [b]) => Number(!isISODate(a)) - Number(!isISODate(b)))
  for (const [key, day] of entries) {
    const date = targetDate(key, day, today)
    if (date) put(date, normalizeDay(date, day))
    else out[key] = day as DayPlan
  }
  return out
}
