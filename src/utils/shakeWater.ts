import type { DayPlan, Ingredient } from '../types'
import { countOf, DRINKS_KEY, MAX_COUNT, type DailyLog } from './trackers'

/** The protein shake ingredient; each serving (one unit) adds this many cups of water to that day's drinks. */
export const SHAKE_ID = 'whey-protein-powder'
export const CUPS_PER_SHAKE = 2
/** Cups already added to each date's water count from planned shakes. */
export const SHAKE_WATER_KEY = 'biteplan.shakeWater'

/** Cups of water owed per date: 2 per shake serving added as a single item (0.5 shake = 1 cup). */
export function shakeCups(plans: Record<string, DayPlan>, ingredients: Ingredient[]): Record<string, number> {
  const unit = ingredients.find((i) => i.id === SHAKE_ID)?.unit?.amount || 25
  const out: Record<string, number> = {}
  for (const [date, day] of Object.entries(plans)) {
    let grams = 0
    for (const list of Object.values(day?.meals ?? {}))
      for (const m of list ?? []) if (!m.recipeId && m.items?.length === 1 && m.items[0].ingredientId === SHAKE_ID) grams += m.items[0].amount
    const cups = Math.round((grams / unit) * CUPS_PER_SHAKE)
    if (cups > 0) out[date] = cups
  }
  return out
}

function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? null : (JSON.parse(raw) as T)
  } catch {
    return null
  }
}

/** Writes a key and tells this tab's hooks (useLocalStorage listens to storage events). */
function writeJSON(key: string, value: unknown) {
  const v = JSON.stringify(value)
  localStorage.setItem(key, v)
  window.dispatchEvent(new StorageEvent('storage', { key, newValue: v }))
}

/**
 * Brings each date's water count in line with its planned shakes: adds or removes the difference since the last sync
 * (never below 0). Past dates and the first run are only recorded, so old plans or restored backups never add water retroactively.
 * Returns the total change in cups (for the confirmation note).
 */
export function syncShakeWater(want: Record<string, number>, today: string): number {
  const credited = readJSON<Record<string, number>>(SHAKE_WATER_KEY)
  if (!credited || typeof credited !== 'object') {
    writeJSON(SHAKE_WATER_KEY, want)
    return 0
  }
  const log = readJSON<DailyLog<string>>(DRINKS_KEY) ?? {}
  let total = 0
  let changed = false
  for (const date of new Set([...Object.keys(want), ...Object.keys(credited)])) {
    const delta = (want[date] ?? 0) - (Number(credited[date]) || 0)
    if (!delta || date < today) continue
    const next = Math.min(MAX_COUNT, Math.max(0, countOf(log, date, 'water') + delta))
    const day = { ...log[date], water: next }
    if (Object.values(day).every((v) => !v)) delete log[date]
    else log[date] = day
    total += delta
    changed = true
  }
  if (changed) writeJSON(DRINKS_KEY, log)
  writeJSON(SHAKE_WATER_KEY, want)
  return total
}
