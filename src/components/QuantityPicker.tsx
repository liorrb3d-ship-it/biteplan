import { Minus, Plus } from 'lucide-react'
import { MAX_QTY, MIN_QTY, QTY_STEP, QUICK_QTYS, clampQty, fmtQty } from '../utils/singleItems'

interface Props {
  qty: number
  onChange: (qty: number) => void
  /** Unit name shown after the number, e.g. "ביצה", "אבוקדו בינוני". */
  unit?: string
  /** Accessible name of the whole control. */
  label: string
}

const STEP_BTN =
  'flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100 disabled:opacity-40 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-600 dark:hover:bg-slate-800'

/** Quick quantity: one-tap pills (½, 1, 1.5, 2, 3) plus a −/+ stepper in 0.5 steps (min 0.5). */
export default function QuantityPicker({ qty, onChange, unit, label }: Props) {
  const set = (q: number) => onChange(clampQty(q))
  return (
    <div className="space-y-1.5" role="group" aria-label={label}>
      <div className="flex flex-wrap gap-1">
        {QUICK_QTYS.map((q) => {
          const on = qty === q
          return (
            <button
              key={q}
              type="button"
              aria-pressed={on}
              onClick={() => set(q)}
              className={`min-h-8 min-w-10 rounded-full px-2.5 text-sm font-medium tabular-nums ring-1 transition-colors ${
                on
                  ? 'bg-emerald-600 text-white ring-emerald-600 dark:bg-emerald-600'
                  : 'bg-white text-slate-700 ring-slate-300 hover:bg-emerald-50 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-600 dark:hover:bg-emerald-950/40'
              }`}
            >
              {q === 0.5 ? '0.5 (חצי)' : fmtQty(q)}
            </button>
          )
        })}
      </div>
      <div className="flex items-center gap-1.5">
        <button type="button" className={STEP_BTN} onClick={() => set(qty - QTY_STEP)} disabled={qty <= MIN_QTY} aria-label="הפחת חצי">
          <Minus className="size-4" strokeWidth={1.75} />
        </button>
        <input
          type="number"
          inputMode="decimal"
          min={MIN_QTY}
          max={MAX_QTY}
          step={QTY_STEP}
          value={qty}
          onChange={(e) => {
            const v = Number(e.target.value)
            if (Number.isFinite(v) && v > 0) set(v)
          }}
          className="h-9 w-16 rounded-lg border border-slate-300 bg-white text-center tabular-nums dark:border-slate-600 dark:bg-slate-900"
          aria-label={`${label}: כמות`}
        />
        <button type="button" className={STEP_BTN} onClick={() => set(qty + QTY_STEP)} disabled={qty >= MAX_QTY} aria-label="הוסף חצי">
          <Plus className="size-4" strokeWidth={1.75} />
        </button>
        {unit && <span className="min-w-0 truncate text-xs text-slate-500 dark:text-slate-400">× {unit}</span>}
      </div>
    </div>
  )
}
