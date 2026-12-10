import { ChevronDown, Target } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { DEFAULT_PROFILE } from '../types'
import ProfileBar from './ProfileBar'

type Props = ComponentProps<typeof ProfileBar>

const Bar = ({ label, value, target, color }: { label: string; value: number; target: number; color: string }) => (
  <div className="min-w-0 flex-1">
    <div className="flex justify-between gap-1 text-xs">
      <span className="font-semibold">{label}</span>
      <span className="text-slate-500 dark:text-slate-400" dir="ltr">
        {value}/{target}
      </span>
    </div>
    <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${target > 0 ? Math.min(100, (value / target) * 100) : 0}%` }} />
    </div>
  </div>
)

/** Compact one-line protein/carbs summary for the planner's selected day; expands to the full ProfileBar (targets + bars). */
export default function ProfileSummary(props: Props) {
  const [open, setOpen] = useState(false)
  const { profile, totals, dayLabel } = props
  const carbs = profile.carbsTarget ?? DEFAULT_PROFILE.carbsTarget

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-12 w-full items-center gap-3 rounded-2xl bg-white dark:bg-slate-900 px-3 py-2 text-start shadow-sm ring-1 ring-slate-200 dark:ring-slate-700"
      >
        <span className="flex shrink-0 flex-col items-center text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          <Target className="size-5 text-emerald-600 dark:text-emerald-400" aria-hidden />
          {dayLabel}
        </span>
        <Bar label="חלבון" value={totals.protein} target={profile.proteinTarget} color="bg-emerald-500" />
        <Bar label="פחמימות" value={totals.carbs} target={carbs} color="bg-amber-400" />
        <ChevronDown className={`size-5 shrink-0 text-slate-400 dark:text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-label="יעדים" />
      </button>
      {open && <ProfileBar {...props} />}
    </div>
  )
}
