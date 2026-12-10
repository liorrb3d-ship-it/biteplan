import { addDaysISO, lastDays } from '../utils/dates'
import { average, fmt1 } from '../utils/trackers'

interface Props {
  date: string
  today: string
  get: (date: string) => number
}

/** Selected day vs the day before, plus the 7-day average ending on the selected day. */
export default function SmokingCompare({ date, today, get }: Props) {
  const prev = addDaysISO(date, -1)
  const now = get(date)
  const before = get(prev)
  const avg = average(lastDays(date, 7).map(get))
  const diff = now - before
  const [dayName, prevName] = date === today ? ['היום', 'אתמול'] : ['ביום זה', 'יום קודם']
  const trend =
    diff === 0 ? 'כמו ' : diff < 0 ? `${fmt1(Math.abs(diff))} פחות מ` : `${fmt1(diff)} יותר מ`
  const cells: [string, string][] = [
    [dayName, fmt1(now)],
    [prevName, fmt1(before)],
    ['ממוצע 7 ימים', fmt1(avg)],
  ]
  return (
    <div className="mt-3 border-t border-slate-100 pt-2 dark:border-slate-800">
      <dl className="grid grid-cols-3 gap-2 text-center">
        {cells.map(([label, v]) => (
          <div key={label} className="rounded-lg bg-slate-50 py-1.5 dark:bg-slate-950">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
            <dd className="font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-1.5 text-center text-xs ${diff < 0 ? 'text-emerald-700 dark:text-emerald-400' : diff > 0 ? 'text-rose-700 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}`}>
        {diff < 0 ? '▼' : diff > 0 ? '▲' : '='} {dayName} {trend}{prevName}
      </p>
    </div>
  )
}
