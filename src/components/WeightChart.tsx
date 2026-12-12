import { Scale } from 'lucide-react'
import { useState } from 'react'
import { formatDay } from '../utils/dates'
import { formatKg, type Journal } from '../utils/journal'
import LineChart from './LineChart'

const CARD = 'rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700'

/** Weight trend (kg) over the range; caption shows latest, change and low/high. */
export default function WeightChart({ dates, journal }: { dates: string[]; journal: Journal }) {
  const values = dates.map((d) => journal[d]?.weight ?? null)
  const known = values.flatMap((v) => (v === null ? [] : [v]))
  const [picked, setPicked] = useState<number | null>(null)
  const sel = picked ?? values.reduce<number>((last, v, i) => (v === null ? last : i), dates.length - 1)
  const lo = Math.min(...known)
  const hi = Math.max(...known)
  const pad = Math.max(0.5, (hi - lo) * 0.15)
  const min = Math.floor((lo - pad) * 2) / 2
  const max = Math.ceil((hi + pad) * 2) / 2
  const change = known.length > 1 ? known[known.length - 1] - known[0] : 0
  const sign = change > 0 ? '+' : change < 0 ? '−' : ''

  return (
    <figure className={CARD}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Scale className="size-5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} aria-hidden /> משקל
        </span>
        {known.length > 0 && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {known.length > 1 && `שינוי ${sign}${Math.abs(change).toFixed(1)} · `}
            {`נמוך ${lo.toFixed(1)} · גבוה ${hi.toFixed(1)}`}
          </span>
        )}
      </figcaption>
      {known.length ? (
        <>
          <p className="mt-1 text-sm" aria-live="polite">
            <span className="text-slate-500 dark:text-slate-400">{formatDay(dates[sel])}: </span>
            <span className="font-semibold tabular-nums">{values[sel] !== null ? formatKg(values[sel]) : 'לא נשקל'}</span>
          </p>
          <LineChart
            dates={dates}
            values={values}
            min={min}
            max={max}
            ticks={[min, max]}
            stroke="stroke-[#257de0] dark:stroke-[#338ced]"
            fill="fill-[#257de0] dark:fill-[#338ced]"
            picked={sel}
            onPick={setPicked}
            label={`משקל, ${known.length} שקילות`}
          />
          <table className="sr-only">
            <caption>משקל</caption>
            <tbody>
              {dates.map((d, i) => (values[i] === null ? null : (
                <tr key={d}>
                  <th scope="row">{formatDay(d)}</th>
                  <td>{formatKg(values[i])}</td>
                </tr>
              )))}
            </tbody>
          </table>
        </>
      ) : (
        <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">אין שקילות בטווח הזה. הוסיפו משקל בלשונית "יומן".</p>
      )}
    </figure>
  )
}
