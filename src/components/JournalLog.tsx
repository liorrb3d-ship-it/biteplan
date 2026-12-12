import { formatDay } from '../utils/dates'
import { Scale } from 'lucide-react'
import { formatKg, RATINGS, type Journal } from '../utils/journal'
import { Glyph } from './IconBadge'
import ScaleFace from './ScaleFace'

const CARD = 'rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700'

/** Past journal entries, newest first: weight, ratings with their notes, and the free-text summary. */
export default function JournalLog({ dates, journal }: { dates: string[]; journal: Journal }) {
  const rows = dates.flatMap((date) => {
    const e = journal[date]
    if (!e) return []
    const rated = RATINGS.filter((r) => e.ratings?.[r.key] || e.notes?.[r.key])
    return [
      <li key={date} className={CARD}>
        <h3 className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold">
          {formatDay(date)}
          {e.weight !== undefined && <span className="text-sm font-medium text-slate-600 tabular-nums dark:text-slate-300"><Scale className="me-1 inline size-4 align-[-0.15em] text-sky-600 dark:text-sky-400" strokeWidth={1.75} aria-hidden />{formatKg(e.weight)}</span>}
        </h3>
        {rated.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm">
            {rated.map((r) => {
              const v = e.ratings?.[r.key]
              return (
                <li key={r.key} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap font-medium">
                    <Glyph icon={r.icon} className="size-4" /> {r.short}
                  </span>
                  {v && (
                    <span className="whitespace-nowrap tabular-nums">
                      <ScaleFace value={v} className="size-4" /> {v}/5
                    </span>
                  )}
                  {e.notes?.[r.key] && <span className="text-slate-600 dark:text-slate-300">– {e.notes[r.key]}</span>}
                </li>
              )
            })}
          </ul>
        )}
        {e.text && <p className="mt-2 rounded-lg bg-slate-50 p-2 text-sm leading-relaxed whitespace-pre-wrap dark:bg-slate-800">{e.text}</p>}
      </li>,
    ]
  })
  return (
    <section aria-label="יומן מפורט" className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300">יומן מפורט</h3>
      {rows.length ? <ul className="space-y-2">{rows}</ul> : <p className="text-sm text-slate-500 dark:text-slate-400">אין רשומות ביומן בטווח הזה.</p>}
    </section>
  )
}
