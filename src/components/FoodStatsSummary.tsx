import { Target } from 'lucide-react'
import { DEFAULT_PROFILE, type DayPlan, type Ingredient, type UserProfile } from '../types'
import { dayTotals } from '../utils/calculations'
import { average, fmt1 } from '../utils/trackers'

interface Props {
  dates: string[]
  getDay: (date: string) => DayPlan
  ingredients: Ingredient[]
  profile: UserProfile
}

/** Food history header: daily targets, and averages counted only from meals marked "היה טעים". */
export default function FoodStatsSummary({ dates, getDay, ingredients, profile }: Props) {
  const carbsTarget = profile.carbsTarget ?? DEFAULT_PROFILE.carbsTarget
  const days = dates.filter((d) => Object.values(getDay(d).meals).some((list) => list.some((m) => m.eaten)))
  const totals = days.map((d) => dayTotals(getDay(d), ingredients, true))
  const rows: [string, number, number, string][] = [
    ['חלבון', profile.proteinTarget, average(totals.map((t) => t.protein)), 'text-emerald-700 dark:text-emerald-400'],
    ['פחמימות', carbsTarget, average(totals.map((t) => t.carbs)), 'text-amber-700 dark:text-amber-400'],
  ]
  return (
    <section className="rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700" aria-label="סיכום תזונה">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <span className="flex size-7 items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-400">
          <Target className="size-4" strokeWidth={1.75} aria-hidden />
        </span>
        יעד יומי מול מה שנאכל בפועל
      </h3>
      <dl className="mt-2 grid grid-cols-2 gap-2">
        {rows.map(([label, target, avg, tone]) => {
          const hit = totals.filter((t) => (label === 'חלבון' ? t.protein : t.carbs) >= target).length
          return (
            <div key={label} className="rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-700">
              <dt className="text-xs font-semibold">{label}</dt>
              <dd className="mt-0.5 space-y-0.5 text-xs tabular-nums text-slate-600 dark:text-slate-300">
                <p>
                  יעד יומי <b className={`text-base ${tone}`}>{target}</b> ג'
                </p>
                <p>
                  ממוצע נאכל <b className="text-slate-900 dark:text-white">{days.length ? fmt1(avg) : '—'}</b> ג'
                </p>
                {days.length > 0 && <p>הושג ב-{hit}/{days.length} ימים</p>}
              </dd>
            </div>
          )
        })}
      </dl>
      <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
        החישוב כולל רק ארוחות שסומנו "היה טעים" ({days.length} ימים עם סימון בטווח). ארוחות מתוכננות שלא סומנו לא נספרות.
      </p>
    </section>
  )
}
