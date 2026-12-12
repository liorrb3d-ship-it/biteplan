import { Lock, ListChecks, PartyPopper } from 'lucide-react'
import { useState } from 'react'
import { useMeds } from '../hooks/useMeds'
import { MED_TIMES, adherence, type MedItem } from '../utils/meds'
import DateSwitcher from './DateSwitcher'
import { Glyph } from './IconBadge'
import MedCheckRow from './MedCheckRow'
import MedManager from './MedManager'

const GROUPS: [string, string, string | undefined, (m: MedItem) => boolean][] = [
  ...MED_TIMES.map(([k, label, icon]): [string, string, string, (m: MedItem) => boolean] => [k, label, icon, (m) => m.time === k]),
  ['any', 'בכל שעה', undefined, (m) => !m.time],
]

/** "תרופות ותוספים" tab: daily checklist for the picked date with a progress summary, and list management. */
export default function MedsTracker({ today }: { today: string }) {
  const [date, setDate] = useState(today)
  const { meds, log, add, update, remove, toggle } = useMeds(today)
  const day = date > today ? today : date
  const { list, taken, done, total } = adherence(meds, log, day)
  const current = meds.filter((m) => !m.archivedOn || m.archivedOn > today)
  const [managing, setManaging] = useState(false)
  const showManager = managing || current.length === 0
  const pct = total ? (done / total) * 100 : 0

  return (
    <section className="space-y-3" aria-label="תרופות ותוספים">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">תרופות ותוספים</h2>
        {current.length > 0 && (
          <button
            type="button"
            onClick={() => setManaging((v) => !v)}
            aria-expanded={managing}
            className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100 dark:text-slate-300 dark:ring-slate-600 dark:hover:bg-slate-800"
          >
            <ListChecks className="size-4" /> {managing ? 'סגירה' : 'ניהול הרשימה'}
          </button>
        )}
      </div>
      {showManager && <MedManager items={current} onAdd={(d) => add(d, day)} onUpdate={update} onRemove={remove} />}
      <DateSwitcher date={day} today={today} onChange={setDate} />
      {total > 0 ? (
        <div className="rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
          <p className="flex items-baseline justify-between text-sm" aria-live="polite">
            <span>
              <span className="text-xl font-bold tabular-nums">
                {done}/{total}
              </span>{' '}
              נלקחו{day === today ? ' היום' : ''}
            </span>
            {done === total && <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400"><PartyPopper className="size-4" strokeWidth={1.75} aria-hidden /> הכל נלקח</span>}
          </p>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label={`${done} מתוך ${total} נלקחו`}>
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ) : (
        <p className="rounded-2xl bg-white p-4 text-center text-sm text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700">
          {meds.length ? 'אין פריטים ברשימה ביום הזה.' : 'הוסיפו תרופה או תוסף כדי להתחיל.'}
        </p>
      )}
      {GROUPS.map(([key, label, icon, match]) => {
        const items = list.filter(match)
        if (!items.length) return null
        return (
          <div key={key} className="space-y-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300">{icon && <Glyph icon={icon} className="size-4" />}{label}</h3>
            {items.map((m) => (
              <MedCheckRow key={m.id} item={m} taken={taken.has(m.id)} onToggle={() => toggle(day, m.id)} />
            ))}
          </div>
        )
      })}
      <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400"><Lock className="size-3.5" strokeWidth={1.75} aria-hidden /> הנתונים נשמרים רק במכשיר הזה (ובגיבוי שתייצאו).</p>
    </section>
  )
}
