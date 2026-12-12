import { Minus, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { fmt1, MAX_COUNT, stepOf, type CounterDef } from '../utils/trackers'
import CountInput from './CountInput'
import SmokeLimitBar from './SmokeLimitBar'
import IconBadge from './IconBadge'

interface Props {
  def: CounterDef<string>
  count: number
  limit: number
  onBump: (delta: number) => void
  onSet: (n: number) => void
  children?: ReactNode
}

const BTN = 'flex h-12 shrink-0 items-center justify-center gap-1 rounded-2xl ring-1 transition-colors active:scale-95 disabled:opacity-30'
const MINUS = `${BTN} bg-slate-50 text-slate-700 ring-slate-300 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-600`
const PLUS = `${BTN} bg-emerald-600 text-white ring-emerald-600 hover:bg-emerald-700`

/** One smoking item: count vs. its daily limit. Half items (weed) get -0.5 / +½ / +1 and a decimal field. */
export default function SmokeRow({ def, count, limit, onBump, onSet, children }: Props) {
  const half = stepOf(def.key) === 0.5
  return (
    <section className="rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700" aria-label={def.label}>
      <div className="flex items-center gap-3">
        <IconBadge icon={def.icon} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">{def.label}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300" aria-live="polite">
            <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">{fmt1(count)}</span> / {fmt1(limit)} מגבלה
          </p>
        </div>
        {!half && (
          <>
            <button type="button" onClick={() => onBump(-1)} disabled={count === 0} aria-label={`הפחת ${def.label}`} className={`${MINUS} w-12`}>
              <Minus className="size-5" />
            </button>
            <button type="button" onClick={() => onBump(1)} disabled={count >= MAX_COUNT} aria-label={`הוסף ${def.label}`} className={`${PLUS} w-12`}>
              <Plus className="size-6" />
            </button>
          </>
        )}
      </div>
      {half && (
        <div className="mt-3 flex items-center gap-2">
          <button type="button" onClick={() => onBump(-0.5)} disabled={count === 0} aria-label={`הפחת חצי ${def.label}`} className={`${MINUS} px-3 text-sm font-semibold`}>
            <span dir="ltr">-0.5</span>
          </button>
          <CountInput half value={count} onChange={onSet} label={`${def.label}: כמות (בחצאים)`} />
          <button type="button" onClick={() => onBump(0.5)} disabled={count >= MAX_COUNT} aria-label={`הוסף חצי ${def.label}`} className={`${PLUS} flex-1 px-2 text-sm font-semibold`}>
            + חצי <span dir="ltr" className="text-xs opacity-80">(0.5)</span>
          </button>
          <button type="button" onClick={() => onBump(1)} disabled={count >= MAX_COUNT} aria-label={`הוסף ${def.label} שלם`} className={`${PLUS} flex-1 px-2 text-sm font-semibold`}>
            + שלם <span dir="ltr" className="text-xs opacity-80">(1)</span>
          </button>
        </div>
      )}
      <SmokeLimitBar label={def.label} count={count} limit={limit} />
      {children}
    </section>
  )
}
