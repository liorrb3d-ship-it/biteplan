import { addDaysISO, isISODate, lastDays } from './dates'

export type HistoryRange = '7' | '30' | 'all'
export type HistoryCategory = 'food' | 'drinks' | 'smoking' | 'meds' | 'journal'

export const RANGE_LABELS: Record<HistoryRange, string> = { '7': '7 ימים', '30': '30 ימים', all: 'הכל' }
export const CATEGORY_LABELS: Record<HistoryCategory, string> = { food: 'אוכל', drinks: 'שתייה', smoking: 'עישון', meds: 'תרופות ותוספים', journal: 'יומן ומשקל' }
/** Themed icon key per category. */
export const CATEGORY_ICONS: Record<HistoryCategory, string> = { food: 'plate', drinks: 'water', smoking: 'cigarette', meds: 'pill', journal: 'mood' }

/** Longest span "הכל" shows, so a stray old date can't build a huge chart. */
const MAX_DAYS = 366

/** Dates in the range, oldest first, ending today. "הכל" starts at the earliest stored date (at least 7 days). */
export function rangeDates(range: HistoryRange, today: string, storedDates: string[]): string[] {
  if (range !== 'all') return lastDays(today, Number(range))
  const past = storedDates.filter((d) => isISODate(d) && d <= today).sort()
  const first = past[0] && past[0] < addDaysISO(today, -6) ? past[0] : addDaysISO(today, -6)
  const span = Math.round((Date.parse(today) - Date.parse(first)) / 86_400_000) + 1
  return lastDays(today, Math.min(span, MAX_DAYS))
}

/** Short axis label "10/12". */
export const shortDate = (iso: string) => `${Number(iso.slice(8, 10))}/${Number(iso.slice(5, 7))}`
