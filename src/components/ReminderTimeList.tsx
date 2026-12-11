import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { isTime } from '../utils/reminders'

interface Props {
  label: string
  times: string[]
  onChange: (times: string[]) => void
}

/** Editable list of daily times shown as chips, with an "add time" field. */
export default function ReminderTimeList({ label, times, onChange }: Props) {
  const [draft, setDraft] = useState('')
  const add = () => {
    if (!isTime(draft)) return
    onChange([...new Set([...times, draft])].sort())
    setDraft('')
  }
  return (
    <div className="space-y-2">
      <ul className="flex flex-wrap gap-1.5" aria-label={label}>
        {times.map((t) => (
          <li key={t} className="flex items-center gap-0.5 rounded-full bg-slate-100 py-0.5 ps-2.5 pe-0.5 text-sm tabular-nums dark:bg-slate-800" dir="ltr">
            {t}
            <button
              type="button"
              onClick={() => onChange(times.filter((x) => x !== t))}
              className="flex size-7 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-slate-700"
              aria-label={`הסר ${t}`}
            >
              <X className="size-3.5" />
            </button>
          </li>
        ))}
        {times.length === 0 && <li className="text-xs text-slate-500 dark:text-slate-400">אין שעות. הוסיפו שעה למטה.</li>}
      </ul>
      <div className="flex items-center gap-2">
        <input
          type="time"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          aria-label={`שעה חדשה: ${label}`}
          className="min-h-9 rounded-lg border border-slate-300 bg-white px-2 text-sm dark:border-slate-600 dark:bg-slate-900"
        />
        <button
          type="button"
          onClick={add}
          disabled={!isTime(draft)}
          className="flex min-h-9 items-center gap-1 rounded-lg px-2 text-sm font-medium text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50 disabled:opacity-40 dark:text-emerald-300 dark:ring-emerald-800 dark:hover:bg-emerald-950/50"
        >
          <Plus className="size-4" aria-hidden /> הוסף שעה
        </button>
      </div>
    </div>
  )
}
