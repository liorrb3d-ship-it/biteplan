import { Gauge } from 'lucide-react'
import { useState } from 'react'
import { useDailyCounts } from '../hooks/useDailyCounts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { DEFAULT_SMOKE_LIMITS, limitOf, SMOKE_LIMITS_KEY, SMOKES, SMOKING_KEY, type SmokeKey, type SmokeLimits } from '../utils/trackers'
import DateSwitcher from './DateSwitcher'
import SmokeLimitsForm from './SmokeLimitsForm'
import SmokeRow from './SmokeRow'
import SmokingCompare from './SmokingCompare'

/** "עישון" tab: cigarettes and weed (halves) per day against editable daily limits, with a day-over-day and 7-day comparison. */
export default function SmokingTracker({ today }: { today: string }) {
  const [date, setDate] = useState(today)
  const { get, bump, set } = useDailyCounts<SmokeKey>(SMOKING_KEY)
  const [limits, setLimits] = useLocalStorage<SmokeLimits>(SMOKE_LIMITS_KEY, DEFAULT_SMOKE_LIMITS)
  const [editing, setEditing] = useState(false)
  const day = date > today ? today : date
  return (
    <section className="space-y-3" aria-label="מעקב עישון">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">עישון</h2>
        <button
          type="button"
          onClick={() => setEditing((e) => !e)}
          aria-expanded={editing}
          className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100 dark:text-slate-300 dark:ring-slate-600 dark:hover:bg-slate-800"
        >
          <Gauge className="size-4" /> מגבלות
        </button>
      </div>
      {editing && (
        <SmokeLimitsForm
          limits={limits}
          onSave={(l) => {
            setLimits(l)
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      )}
      <DateSwitcher date={day} today={today} onChange={setDate} />
      {SMOKES.map((s) => (
        <SmokeRow key={s.key} def={s} count={get(day, s.key)} limit={limitOf(limits, s.key)} onBump={(n) => bump(day, s.key, n)} onSet={(n) => set(day, s.key, n)}>
          <SmokingCompare date={day} today={today} get={(d) => get(d, s.key)} />
        </SmokeRow>
      ))}
      <p className="text-center text-xs text-slate-500 dark:text-slate-400">הנתונים נשמרים רק במכשיר הזה ואינם נשלחים לשום מקום.</p>
    </section>
  )
}
