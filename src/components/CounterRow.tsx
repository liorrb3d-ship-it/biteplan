import { Check, Minus, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import CountInput from './CountInput'
import { BAR_BG, MAX_COUNT, type CounterDef } from '../utils/trackers'
import IconBadge from './IconBadge'

interface Props {
  def: CounterDef<string>
  count: number
  onBump: (delta: number) => void
  /** When set, the count is a typed field between the buttons. */
  onSet?: (n: number) => void
  /** Daily target; shows a progress bar when set. */
  goal?: number
  unit?: string
  /** Extra line under the label (e.g. the day's volume). */
  note?: ReactNode
  children?: ReactNode
}

const BTN = 'flex size-12 shrink-0 items-center justify-center rounded-2xl ring-1 transition-colors active:scale-95 disabled:opacity-30'

/** One tracked item: big +/- buttons around today's count, with an optional goal progress bar. */
export default function CounterRow({ def, count, onBump, onSet, goal, unit = '', note, children }: Props) {
  const pct = goal ? Math.min(100, (count / goal) * 100) : 0
  const met = goal !== undefined && goal > 0 && count >= goal
  return (
    <section className="rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700" aria-label={def.label}>
      <div className="flex items-center gap-3">
        <IconBadge icon={def.icon} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">{def.label}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300" aria-live="polite">
            {!onSet && <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">{count}</span>}
            {onSet ? (goal !== undefined ? `יעד ${goal}` : '') : goal !== undefined ? ` / ${goal}` : ''} {unit}
            {met && <span className="ms-1 inline-flex items-center gap-0.5 text-emerald-700 dark:text-emerald-400"><Check className="size-3.5" strokeWidth={2.25} aria-hidden /> הושג היעד</span>}
          </p>
          {note && <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">{note}</p>}
        </div>
        <button
          type="button"
          onClick={() => onBump(-1)}
          disabled={count === 0}
          aria-label={`הפחת ${def.label}`}
          className={`${BTN} bg-slate-50 text-slate-700 ring-slate-300 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-600`}
        >
          <Minus className="size-5" />
        </button>
        {onSet && <CountInput value={count} onChange={onSet} label={`${def.label}: מספר ${unit || 'פעמים'}`} />}
        <button
          type="button"
          onClick={() => onBump(1)}
          disabled={!!onSet && count >= MAX_COUNT}
          aria-label={`הוסף ${def.label}`}
          className={`${BTN} bg-emerald-600 text-white ring-emerald-600 hover:bg-emerald-700`}
        >
          <Plus className="size-6" />
        </button>
      </div>
      {goal !== undefined && (
        <div
          className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={count}
          aria-label={`${def.label}: ${count} מתוך ${goal}`}
        >
          <div className={`h-full rounded-full transition-all ${met ? 'bg-emerald-500' : BAR_BG[def.color]}`} style={{ width: `${pct}%` }} />
        </div>
      )}
      {children}
    </section>
  )
}
