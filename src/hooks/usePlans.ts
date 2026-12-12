import { useEffect, useMemo } from 'react'
import { migratePlans, newMealId, normalizeDay } from '../utils/planMigration'
import type { DayPlan, MealType, PlannedMeal } from '../types'
import { useLocalStorage } from './useLocalStorage'

export { addDaysISO, todayISO } from '../utils/dates'
export { emptyDay, newMealId, normalizeDay } from '../utils/planMigration'

/** A slot on a given day, optionally pointing at one meal in it. */
export interface MealRef {
  date: string
  slot: MealType
  mealId?: string
}

/** All day plans, keyed by ISO date. */
export function usePlans(today: string) {
  const [stored, setStored] = useLocalStorage<Record<string, DayPlan>>('biteplan.plans', {})
  // Old layouts (day-index keys, four slots, broken entries) are read through the migration,
  // then written back once in the new format; nothing is dropped.
  const plans = useMemo(() => migratePlans(stored, today), [stored, today])
  useEffect(() => {
    if (plans !== stored) setStored(plans)
  }, [plans, stored, setStored])
  const setPlans = (fn: (p: Record<string, DayPlan>) => Record<string, DayPlan>) =>
    setStored((p) => fn(migratePlans(p, today)))

  const getDay = (date: string) => normalizeDay(date, plans[date])

  /** Adds a meal (a fresh copy with a new id, so it also serves paste). */
  const addMeal = (date: string, slot: MealType, meal: Omit<PlannedMeal, 'id'>) =>
    setPlans((p) => {
      const day = normalizeDay(date, p[date])
      const { eaten: _eaten, ...rest } = meal
      const entry = { ...structuredClone(rest), id: newMealId() }
      return { ...p, [date]: { ...day, meals: { ...day.meals, [slot]: [...day.meals[slot], entry] } } }
    })

  /** Drop on a meal swaps the two; drop on a slot moves the meal to its end. */
  const moveMeal = (from: MealRef, to: MealRef) =>
    setPlans((p) => {
      if (!from.mealId || from.mealId === to.mealId) return p
      const src = normalizeDay(from.date, structuredClone(p[from.date]))
      const dst = from.date === to.date ? src : normalizeDay(to.date, structuredClone(p[to.date]))
      const sList = src.meals[from.slot]
      const dList = dst.meals[to.slot]
      const i = sList.findIndex((m) => m.id === from.mealId)
      const j = to.mealId ? dList.findIndex((m) => m.id === to.mealId) : -1
      if (i < 0) return p
      const meal = sList[i]
      if (j >= 0) {
        sList[i] = dList[j]
        dList[j] = meal
      } else {
        if (sList === dList) return p
        sList.splice(i, 1)
        dList.push(meal)
      }
      return { ...p, [from.date]: src, [to.date]: dst }
    })

  const removeMeal = (date: string, slot: MealType, mealId: string) =>
    setPlans((p) => {
      if (!p[date]) return p
      const day = normalizeDay(date, p[date])
      const list = day.meals[slot].filter((m) => m.id !== mealId)
      return { ...p, [date]: { ...day, meals: { ...day.meals, [slot]: list } } }
    })

  /** "היה טעים": marks a meal as eaten (or not) on its day. */
  const toggleEaten = (date: string, slot: MealType, mealId: string) =>
    setPlans((p) => {
      if (!p[date]) return p
      const day = normalizeDay(date, p[date])
      const list = day.meals[slot].map((m) => {
        if (m.id !== mealId) return m
        const { eaten, ...rest } = m
        return eaten ? rest : { ...rest, eaten: true }
      })
      return { ...p, [date]: { ...day, meals: { ...day.meals, [slot]: list } } }
    })

  /** Replaces one meal's content (e.g. a new quantity), keeping its id and "היה טעים" mark. */
  const updateMeal = (date: string, slot: MealType, mealId: string, meal: Omit<PlannedMeal, 'id'>) =>
    setPlans((p) => {
      if (!p[date]) return p
      const day = normalizeDay(date, p[date])
      const list = day.meals[slot].map((m) => (m.id === mealId ? { ...structuredClone(meal), id: m.id, ...(m.eaten && { eaten: true }) } : m))
      return { ...p, [date]: { ...day, meals: { ...day.meals, [slot]: list } } }
    })

  /** After a recipe edit: planned copies of it from `fromDate` on take the new title, items and values (ids kept). */
  const refreshRecipe = (recipeId: string, meal: Omit<PlannedMeal, 'id'>, fromDate: string) =>
    setPlans((p) => {
      const out = { ...p }
      for (const [date, raw] of Object.entries(p)) {
        if (date < fromDate) continue
        const day = normalizeDay(date, raw)
        if (!Object.values(day.meals).some((list) => list.some((m) => m.recipeId === recipeId))) continue
        for (const slot of Object.keys(day.meals) as MealType[])
          day.meals[slot] = day.meals[slot].map((m) => (m.recipeId === recipeId ? { ...structuredClone(meal), id: m.id, ...(m.eaten && { eaten: true }) } : m))
        out[date] = day
      }
      return out
    })

  return { plans, setPlans, getDay, addMeal, moveMeal, removeMeal, toggleEaten, updateMeal, refreshRecipe }
}
