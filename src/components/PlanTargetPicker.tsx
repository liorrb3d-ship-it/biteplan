import { addDaysISO, dayHeader } from '../utils/dates'
import { MEAL_LABELS, type MealType } from '../types'

export interface PlanTarget {
  date: string
  slot: MealType
}

interface Props {
  today: string
  value: PlanTarget
  onChange: (t: PlanTarget) => void
}

const SELECT = 'rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm'

/** Chooses the day (today + 2) and meal slot that "add" buttons write to. */
export default function PlanTargetPicker({ today, value, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-slate-600 dark:text-slate-300">הוסף אל:</span>
      <select
        className={SELECT}
        value={value.date}
        onChange={(e) => onChange({ ...value, date: e.target.value })}
        aria-label="יום"
      >
        {[0, 1, 2].map((i) => {
          const d = addDaysISO(today, i)
          return (
            <option key={d} value={d}>
              {dayHeader(d, today)}
            </option>
          )
        })}
      </select>
      <select
        className={SELECT}
        value={value.slot}
        onChange={(e) => onChange({ ...value, slot: e.target.value as MealType })}
        aria-label="ארוחה"
      >
        {(Object.keys(MEAL_LABELS) as MealType[]).map((s) => (
          <option key={s} value={s}>
            {MEAL_LABELS[s]}
          </option>
        ))}
      </select>
    </div>
  )
}
