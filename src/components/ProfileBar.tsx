import { Target } from 'lucide-react'
import { DEFAULT_PROFILE, type Nutrition, type UserProfile } from '../types'
import MacroProgress from './MacroProgress'

interface Props {
  profile: UserProfile
  onProfileChange: (p: UserProfile) => void
  /** Planned totals of the day picked in the planner. */
  totals: Nutrition
  /** Totals of that day's meals marked "היה טעים". */
  eaten: Nutrition
  /** "היום" / "מחר" / "מחרתיים": which day the totals belong to. */
  dayLabel: string
}

export default function ProfileBar(props: Props) {
  const { profile, onProfileChange, totals, eaten, dayLabel } = props
  const target = profile.proteinTarget
  const carbsTarget = profile.carbsTarget ?? DEFAULT_PROFILE.carbsTarget
  const targets: [string, number, string, number, (n: number) => void][] = [
    ['יעד חלבון', target, 'ג\'', 5, (n) => onProfileChange({ ...profile, proteinTarget: n })],
    ['יעד פחמימות', carbsTarget, 'ג\'', 5, (n) => onProfileChange({ ...profile, carbsTarget: n })],
  ]

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
      <div className="flex flex-wrap items-center gap-3">
        <Target className="size-5 text-emerald-600 dark:text-emerald-400" aria-hidden />
        {targets.map(([label, value, unit, step, set]) => (
          <label key={label} className="flex items-center gap-1.5 text-sm font-medium">
            {label}
            <input
              type="number"
              min={0}
              step={step}
              value={value || ''}
              onChange={(e) => set(Number(e.target.value))}
              className="w-20 rounded-lg border border-slate-300 dark:border-slate-600 px-2 py-1 text-center"
            />
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">{unit}</span>
          </label>
        ))}
        <span className="ms-auto flex gap-2 text-xs text-slate-400 dark:text-slate-500" title={`סה״כ ${dayLabel}`}>
          <span>{totals.calories} קק"ל</span>
          <span>שומן {totals.fat} ג'</span>
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <MacroProgress label="חלבון" current={totals.protein} eaten={eaten.protein} target={target} barClass="bg-emerald-500" plannedClass="bg-emerald-200 dark:bg-emerald-900" />
        <MacroProgress label="פחמימות" current={totals.carbs} eaten={eaten.carbs} target={carbsTarget} barClass="bg-amber-400" plannedClass="bg-amber-200 dark:bg-amber-900" />
      </div>
    </section>
  )
}
