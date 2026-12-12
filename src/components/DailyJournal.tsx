import { Check, NotebookPen } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useJournal } from '../hooks/useJournal'
import { RATINGS, type JournalEntry, type RatingKey } from '../utils/journal'
import DateSwitcher from './DateSwitcher'
import RatingField from './RatingField'
import WeightInput from './WeightInput'

/** "יומן יומי" tab: weight, four 1–5 ratings with notes and a free-text summary per day. Every change is saved at once. */
export default function DailyJournal({ today }: { today: string }) {
  const [date, setDate] = useState(today)
  const day = date > today ? today : date
  const { get, update } = useJournal()
  const entry = get(day)
  const [saved, setSaved] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const change = (fn: (e: JournalEntry) => JournalEntry) => {
    update(day, fn)
    setSaved(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setSaved(false), 1500)
  }
  const rate = (k: RatingKey, v: number | undefined) => change((e) => ({ ...e, ratings: { ...e.ratings, [k]: v } }))
  const note = (k: RatingKey, t: string) => change((e) => ({ ...e, notes: { ...e.notes, [k]: t } }))

  return (
    <section className="space-y-3" aria-label="יומן יומי">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">יומן יומי</h2>
        <span
          aria-live="polite"
          className={`flex items-center gap-1 text-xs transition-colors ${saved ? 'font-medium text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}
        >
          <Check className="size-3.5" aria-hidden /> {saved ? 'נשמר' : 'נשמר אוטומטית'}
        </span>
      </div>
      <DateSwitcher date={day} today={today} onChange={setDate} />
      <WeightInput key={day} value={entry.weight} onChange={(kg) => change((e) => ({ ...e, weight: kg }))} />
      {RATINGS.map((r) => (
        <RatingField key={r.key} def={r} value={entry.ratings?.[r.key]} note={entry.notes?.[r.key]} onRate={(v) => rate(r.key, v)} onNote={(t) => note(r.key, t)} />
      ))}
      <label className="block space-y-2 rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <span className="flex items-center gap-1.5 font-semibold">
          <NotebookPen className="size-5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} aria-hidden /> סיכום והערות יומיות
        </span>
        <textarea
          value={entry.text ?? ''}
          onChange={(e) => change((x) => ({ ...x, text: e.target.value }))}
          rows={5}
          placeholder="איך עבר היום? מה הלך טוב, מה לשפר מחר…"
          className="block w-full resize-y rounded-lg bg-slate-50 px-3 py-2 text-sm leading-relaxed ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:bg-slate-800 dark:ring-slate-700"
        />
      </label>
    </section>
  )
}
