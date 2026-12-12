import { useState } from 'react'
import { formatDay } from '../utils/dates'
import { fmt1, average } from '../utils/trackers'
import { ChartLine } from 'lucide-react'
import { RATINGS, type Journal } from '../utils/journal'
import LineChart from './LineChart'
import ScaleFace from './ScaleFace'

const CARD = 'rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700'

/** The four daily ratings (1–5) as stacked rows on one shared timeline, so lines never hide each other. */
export default function WellbeingChart({ dates, journal }: { dates: string[]; journal: Journal }) {
  const [picked, setPicked] = useState<number | null>(null)
  const rated = dates.map((d) => !!journal[d]?.ratings)
  const sel = picked ?? rated.reduce<number>((last, r, i) => (r ? i : last), dates.length - 1)
  const any = rated.some(Boolean)

  return (
    <figure className={CARD}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <ChartLine className="size-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} aria-hidden /> דירוגים יומיים
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">1 = גרוע · 5 = מצוין</span>
      </figcaption>
      {any ? (
        <>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
            {formatDay(dates[sel])}
          </p>
          <div className="mt-1 space-y-1">
            {RATINGS.map((r, ri) => {
              const values = dates.map((d) => journal[d]?.ratings?.[r.key] ?? null)
              const v = values[sel]
              const known = values.flatMap((x) => (x === null ? [] : [x]))
              return (
                <div key={r.key}>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="flex items-center gap-1.5 font-medium">
                      <svg viewBox="0 0 10 10" className="size-2.5" aria-hidden>
                        <circle cx={5} cy={5} r={5} className={r.fill} />
                      </svg>
                      {r.short}
                    </span>
                    <span className="text-slate-500 tabular-nums dark:text-slate-400">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">{v !== null ? <><ScaleFace value={v} className="size-4" /> {v}</> : '—'}</span>
                      {known.length ? ` · ממוצע ${fmt1(average(known))}` : ''}
                    </span>
                  </div>
                  <LineChart
                    dates={dates}
                    values={values}
                    min={1}
                    max={5}
                    ticks={[1, 5]}
                    height={ri === RATINGS.length - 1 ? 62 : 46}
                    showDates={ri === RATINGS.length - 1}
                    stroke={r.stroke}
                    fill={r.fill}
                    picked={sel}
                    onPick={setPicked}
                    label={`${r.short}, ${known.length} ימים מדורגים`}
                  />
                </div>
              )
            })}
          </div>
        </>
      ) : (
        <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">אין דירוגים בטווח הזה.</p>
      )}
    </figure>
  )
}
