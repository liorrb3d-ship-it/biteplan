import { Check, X } from 'lucide-react'
import { formatDay } from '../utils/dates'
import { adherence, type MedItem, type MedLog } from '../utils/meds'
import IconBadge from './IconBadge'

interface Props {
  /** Newest first. */
  dates: string[]
  meds: MedItem[]
  log: MedLog
}

const CARD = 'rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700'

/** Day-by-day medication log: what was taken (check) and what was missed (x). Days with nothing scheduled are skipped. */
export default function MedsHistoryLog({ dates, meds, log }: Props) {
  const rows = dates.flatMap((date) => {
    const { list, taken, done, total } = adherence(meds, log, date)
    if (!total) return []
    return [
      <li key={date} className={CARD}>
        <h3 className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold">
          {formatDay(date)}
          <span className={`text-xs font-medium ${done === total ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
            {done}/{total} נלקחו
          </span>
        </h3>
        <ul className="mt-2 flex flex-wrap gap-1.5 text-sm">
          {list.map((m) => {
            const ok = taken.has(m.id)
            return (
              <li
                key={m.id}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 ring-1 ${
                  ok
                    ? 'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800'
                    : 'bg-slate-50 text-slate-500 line-through decoration-slate-400 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700'
                }`}
              >
                {ok ? <Check className="size-3.5" strokeWidth={2.25} aria-hidden /> : <X className="size-3.5" strokeWidth={2} aria-hidden />}
                <IconBadge icon={m.icon} size="xs" />
                {m.name}
                <span className="sr-only">{ok ? ' – נלקח' : ' – לא נלקח'}</span>
              </li>
            )
          })}
        </ul>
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
