import { MEAL_LABELS, MEAL_SLOTS, type DayPlan, type Ingredient } from '../types'
import { dayTotals } from './calculations'
import { formatDay, relativeDay } from './dates'

/** "יום ה׳, 10/12/2026 (היום)" */
const dayLine = (iso: string, today: string) => {
  const rel = relativeDay(iso, today)
  return `${formatDay(iso)}/${iso.slice(0, 4)}${rel ? ` (${rel})` : ''}`
}

/** Plain Hebrew text of one day: date, each slot's dishes and the protein/carbs totals. */
export function dayText(day: DayPlan, today: string, ingredients: Ingredient[]): string {
  const lines = [`📅 ${dayLine(day.date, today)}`]
  for (const slot of MEAL_SLOTS) {
    const titles = day.meals[slot].map((m) => m.title ?? 'ארוחה')
    if (titles.length) lines.push(`• ${MEAL_LABELS[slot]}: ${titles.join(' + ')}`)
  }
  if (lines.length === 1) lines.push('אין ארוחות מתוכננות')
  const t = dayTotals(day, ingredients)
  lines.push(`סה״כ: חלבון ${Math.round(t.protein)} ג׳ · פחמימות ${Math.round(t.carbs)} ג׳`)
  return lines.join('\n')
}

/** Shareable menu for one or more days. */
export function menuText(days: DayPlan[], today: string, ingredients: Ingredient[]): string {
  const head = days.length > 1 ? `🍽️ התפריט שלי ל-${days.length} ימים` : '🍽️ התפריט שלי'
  return [head, ...days.map((d) => dayText(d, today, ingredients))].join('\n\n')
}
