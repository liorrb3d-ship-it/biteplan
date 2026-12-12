import { useMealIcon } from '../hooks/useMealIcon'
import { MEAL_LABELS, MEAL_SLOTS, type DayPlan, type Ingredient } from '../types'
import { dayTotals, mealNutrition } from '../utils/calculations'
import { formatDay } from '../utils/dates'
import type { HistoryCategory } from '../utils/history'
import { DRINKS, SMOKES, countOf, cupOf, fmt1, formatVolume, goalOf, limitOf, type CupSizes, type DailyLog, type DrinkGoals, type DrinkKey, type SmokeKey, type SmokeLimits } from '../utils/trackers'
import IconBadge, { Glyph } from './IconBadge'
import { TriangleAlert } from 'lucide-react'

interface Props {
  category: HistoryCategory
  /** Newest first. */
  dates: string[]
  getDay: (date: string) => DayPlan
  ingredients: Ingredient[]
  drinks: DailyLog<string>
  smoking: DailyLog<string>
  goals: DrinkGoals
  cups: CupSizes
  limits: SmokeLimits
}

const CARD = 'rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700'

/** Day-by-day log under the charts: what was eaten (with macros), drunk or smoked. Empty days are skipped. */
export default function HistoryLog({ category, dates, getDay, ingredients, drinks, smoking, goals, cups, limits }: Props) {
  const iconOf = useMealIcon()
  const rows = dates.flatMap((date) => {
    if (category === 'food') {
      const day = getDay(date)
      const meals = MEAL_SLOTS.flatMap((slot) => day.meals[slot].map((m) => ({ slot, m })))
      if (!meals.length) return []
      const t = dayTotals(day, ingredients, true)
      const eaten = meals.filter(({ m }) => m.eaten).length
      return [
        <li key={date} className={CARD}>
          <h3 className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold">
            {formatDay(date)}
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              נאכל: {t.protein} ג' חלבון · {t.carbs} ג' פחמ' · {t.calories} קק"ל
              <b className="ms-1 text-emerald-700 dark:text-emerald-400">· היה טעים {eaten}/{meals.length}</b>
            </span>
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm">
            {meals.map(({ slot, m }) => {
              const n = mealNutrition(m, ingredients)
              return (
                <li key={m.id} className={`flex gap-2 rounded-lg ${m.eaten ? '-mx-1 bg-emerald-50 px-1 dark:bg-emerald-950/40' : ''}`}>
                  <IconBadge icon={iconOf(m)} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">
                      {m.title ?? 'ארוחה'}
                      {m.eaten && <span className="ms-1.5 rounded-full bg-emerald-600 px-1.5 text-[11px] font-semibold text-white dark:bg-emerald-700">היה טעים</span>}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {MEAL_LABELS[slot]} · {n.protein} ג' חלבון · {n.carbs} ג' פחמ' · {n.calories} קק"ל
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        </li>,
      ]
    }
    const isDrinks = category === 'drinks'
    const defs = isDrinks ? DRINKS : SMOKES
    const log = isDrinks ? drinks : smoking
    if (defs.every((d) => !countOf(log, date, d.key))) return []
    const totalMl = isDrinks ? DRINKS.reduce((sum, d) => sum + countOf(log, date, d.key) * cupOf(cups, d.key), 0) : 0
    return [
      <li key={date} className={`${CARD} flex flex-wrap items-center justify-between gap-2`}>
        <span className="font-semibold">
          {formatDay(date)}
          {isDrinks && <span className="ms-2 text-xs font-normal text-slate-500 dark:text-slate-400">סה"כ {formatVolume(totalMl)}</span>}
        </span>
        <span className="flex flex-wrap gap-3 text-sm tabular-nums">
          {defs.map((d) => {
            const n = countOf(log, date, d.key)
            const limit = isDrinks ? 0 : limitOf(limits, d.key as SmokeKey)
            return (
              <span key={d.key} title={d.label} className={!isDrinks && n > limit ? 'font-semibold text-rose-700 dark:text-rose-400' : ''}>
                <Glyph icon={d.icon} className="me-1 inline size-4 align-[-0.2em]" />{d.label} {fmt1(n)}
                {isDrinks ? `/${goalOf(goals, d.key as DrinkKey)}` : `/${fmt1(limit)}`}
                {isDrinks && n > 0 ? ` (${formatVolume(n * cupOf(cups, d.key as DrinkKey))})` : ''}
                {!isDrinks && n > limit && <TriangleAlert className="ms-1 inline size-3.5 align-[-0.1em]" strokeWidth={2} aria-label="חריגה" />}
              </span>
            )
          })}
        </span>
      </li>,
    ]
  })
  return (
    <section aria-label="יומן מפורט" className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300">יומן מפורט</h3>
      {rows.length ? <ul className="space-y-2">{rows}</ul> : <p className="text-sm text-slate-500 dark:text-slate-400">אין רשומות בטווח הזה.</p>}
    </section>
  )
}
