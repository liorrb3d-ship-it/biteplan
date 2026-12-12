import { useState, type FormEvent } from 'react'
import { DEFAULT_SMOKE_LIMITS, limitOf, MAX_COUNT, SMOKES, snap, stepOf, type SmokeLimits } from '../utils/trackers'
import { Glyph } from './IconBadge'

interface Props {
  limits: SmokeLimits
  onSave: (l: SmokeLimits) => void
  onCancel: () => void
}

const toDraft = (l: SmokeLimits) => Object.fromEntries(SMOKES.map((s) => [s.key, String(limitOf(l, s.key))]))
const GHOST = 'rounded-lg px-3 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 dark:text-slate-300 dark:ring-slate-600'

/** Edits the daily limits for cigarettes (whole) and weed (0.5 steps). */
export default function SmokeLimitsForm({ limits, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState(() => toDraft(limits))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const out = { ...DEFAULT_SMOKE_LIMITS }
    for (const s of SMOKES) {
      const n = Number(draft[s.key].replace(',', '.'))
      out[s.key] = Number.isFinite(n) ? Math.min(MAX_COUNT, Math.max(0, snap(s.key, n))) : DEFAULT_SMOKE_LIMITS[s.key]
    }
    onSave(out)
  }
  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl bg-emerald-50/60 p-3 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
      <h3 className="text-sm font-semibold">מגבלה יומית</h3>
      <div className="flex flex-wrap gap-3">
        {SMOKES.map((s) => (
          <label key={s.key} className="flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1"><Glyph icon={s.icon} className="size-4" /> {s.label}</span>
            <input
              type="number"
              inputMode={stepOf(s.key) < 1 ? 'decimal' : 'numeric'}
              min={0}
              max={MAX_COUNT}
              step={stepOf(s.key)}
              required
              value={draft[s.key]}
              onChange={(e) => setDraft((d) => ({ ...d, [s.key]: e.target.value }))}
              className="h-10 w-20 rounded-lg border border-slate-300 bg-white px-2 text-center text-base dark:border-slate-600 dark:bg-slate-900"
            />
          </label>
        ))}
      </div>
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">
          שמור מגבלות
        </button>
        <button type="button" onClick={() => setDraft(toDraft(DEFAULT_SMOKE_LIMITS))} className={GHOST}>
          ברירת מחדל
        </button>
        <button type="button" onClick={onCancel} className={GHOST}>
          ביטול
        </button>
      </div>
    </form>
  )
}
