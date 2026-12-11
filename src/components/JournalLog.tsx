import { formatDay } from '../utils/dates'
import { formatKg, RATINGS, SCALE_FACES, type Journal } from '../utils/journal'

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
          {e.weight !== undefined && <span className="text-sm font-medium text-slate-600 tabular-nums dark:text-slate-300">⚖️ {formatKg(e.weight)}</span>}
        </h3>
        {rated.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm">
            {rated.map((r) => {
              const v = e.ratings?.[r.key]
              return (
                <li key={r.key} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="whitespace-nowrap font-medium">
                    <span aria-hidden>{r.icon}</span> {r.short}
                  </span>
                  {v && (
                    <span className="whitespace-nowrap tabular-nums">
                      <span aria-hidden>{SCALE_FACES[v - 1]}</span> {v}/5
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
