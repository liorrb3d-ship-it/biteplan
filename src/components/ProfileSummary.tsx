import { ChevronDown, Target } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { DEFAULT_PROFILE } from '../types'
import ProfileBar from './ProfileBar'

type Props = ComponentProps<typeof ProfileBar>

interface BarProps {
  label: string
  eaten: number
  planned: number
  target: number
  solid: string
  pale: string
}

const pct = (v: number, t: number) => `${t > 0 ? Math.min(100, (v / t) * 100) : 0}%`

/** One macro: eaten (solid) over planned (pale) against the daily target. */
const Bar = ({ label, eaten, planned, target, solid, pale }: BarProps) => (
  <div className="min-w-0 flex-1">
    <div className="flex items-baseline justify-between gap-1 text-xs">
      <span className="font-semibold">{label}</span>
      <span className="text-[11px] text-slate-500 tabular-nums dark:text-slate-400">יעד {target}</span>
    </div>
    <div className="relative mt-1 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
      <div className={`absolute inset-y-0 start-0 rounded-full ${pale}`} style={{ width: pct(planned, target) }} />
      <div className={`absolute inset-y-0 start-0 rounded-full ${solid}`} style={{ width: pct(eaten, target) }} />
    </div>
    <div className="mt-1 grid text-[11px] leading-4 tabular-nums">
      <span>
        <span className="text-slate-500 dark:text-slate-400">נאכל בפועל </span>
        <b className="font-semibold">{eaten}</b>
      </span>
      <span>
        <span className="text-slate-500 dark:text-slate-400">מתוכנן </span>
        <b className="font-semibold">{planned}</b>
      </span>
    </div>
  </div>
)

/** Compact protein/carbs summary for the planner's selected day (eaten vs planned vs target); expands to the full ProfileBar. */
export default function ProfileSummary(props: Props) {
  const [open, setOpen] = useState(false)
  const { profile, totals, eaten, dayLabel } = props
  const carbs = profile.carbsTarget ?? DEFAULT_PROFILE.carbsTarget

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full rounded-2xl bg-white px-3 py-2 text-start shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
      >
        <span className="flex items-center gap-3">
          <span className="flex shrink-0 flex-col items-center gap-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <span className="flex size-8 items-center justify-center rounded-xl border border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-400">
              <Target className="size-[18px]" strokeWidth={1.75} aria-hidden />
            </span>
            {dayLabel}
          </span>
          <Bar label="חלבון (ג')" eaten={eaten.protein} planned={totals.protein} target={profile.proteinTarget} solid="bg-emerald-500" pale="bg-emerald-200 dark:bg-emerald-900" />
          <Bar label="פחמימות (ג')" eaten={eaten.carbs} planned={totals.carbs} target={carbs} solid="bg-amber-400" pale="bg-amber-200 dark:bg-amber-900" />
          <ChevronDown className={`size-5 shrink-0 text-slate-400 transition-transform dark:text-slate-500 ${open ? 'rotate-180' : ''}`} aria-label="יעדים" />
        </span>
        <span className="mt-1.5 flex flex-wrap gap-x-3 border-t border-slate-100 pt-1.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <span aria-hidden className="inline-block h-2 w-3 rounded-full bg-emerald-500" /> נאכל בפועל (היה טעים)
          </span>
          <span className="inline-flex items-center gap-1">
            <span aria-hidden className="inline-block h-2 w-3 rounded-full bg-emerald-200 dark:bg-emerald-900" /> מתוכנן
          </span>
          <span>מול היעד היומי</span>
        </span>
      </button>
      {open && <ProfileBar {...props} />}
    </div>
  )
}
