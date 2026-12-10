import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addDaysISO, isISODate, trackerDayLabel } from '../utils/dates'

interface Props {
  date: string
  today: string
  onChange: (date: string) => void
}

const ARROW = 'flex size-10 items-center justify-center rounded-xl ring-1 ring-slate-200 hover:bg-slate-100 disabled:opacity-30 dark:ring-slate-700 dark:hover:bg-slate-800'

/** Day picker for the trackers: previous/next day, a calendar input, and a jump back to today. Future days are blocked. */
export default function DateSwitcher({ date, today, onChange }: Props) {
  const go = (d: string) => isISODate(d) && d <= today && onChange(d)
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-white p-2 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      {/* RTL: the right arrow is "back" (previous day). */}
      <button type="button" className={ARROW} onClick={() => go(addDaysISO(date, -1))} aria-label="היום הקודם">
        <ChevronRight className="size-5" />
      </button>
      <label className="relative flex min-w-0 flex-1 flex-col items-center text-center">
        <span className="truncate font-semibold">{trackerDayLabel(date, today)}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">הקישו לבחירת תאריך</span>
        <input
          type="date"
          value={date}
          max={today}
          onChange={(e) => go(e.target.value)}
          aria-label="בחירת תאריך"
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </label>
      {date !== today && (
        <button type="button" onClick={() => onChange(today)} className="rounded-lg px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-300 dark:text-emerald-400 dark:ring-emerald-700">
          היום
        </button>
      )}
      <button type="button" className={ARROW} onClick={() => go(addDaysISO(date, 1))} disabled={date >= today} aria-label="היום הבא">
        <ChevronLeft className="size-5" />
      </button>
    </div>
  )
}
