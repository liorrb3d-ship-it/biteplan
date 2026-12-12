import { useState, type FormEvent, type ReactNode } from 'react'
import { cupOf, DEFAULT_CUP_SIZES, DEFAULT_DRINK_GOALS, DRINKS, goalOf, MAX_CUP_ML, type CupSizes, type DrinkGoals } from '../utils/trackers'
import { Glyph } from './IconBadge'

interface Props {
  goals: DrinkGoals
  cups: CupSizes
  onSave: (g: DrinkGoals, c: CupSizes) => void
  onCancel: () => void
}

type Draft = Record<string, string>
const toDraft = (g: DrinkGoals, c: CupSizes): Draft =>
  Object.fromEntries(DRINKS.flatMap((d) => [[d.key, String(goalOf(g, d.key))], [`${d.key}Ml`, String(cupOf(c, d.key))]]))
const INPUT = 'h-10 w-20 rounded-lg border border-slate-300 bg-white px-2 text-center text-base dark:border-slate-600 dark:bg-slate-900'

/** Edits the daily cup targets and the cup size (ml) for water, coffee and tea. */
export default function DrinkGoalsForm({ goals, cups, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState(() => toDraft(goals, cups))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const out = { ...DEFAULT_DRINK_GOALS }
    const ml = { ...DEFAULT_CUP_SIZES }
    for (const d of DRINKS) {
      out[d.key] = Math.max(0, Math.round(Number(draft[d.key]) || 0))
      ml[d.key] = Math.min(MAX_CUP_ML, Math.max(1, Math.round(Number(draft[`${d.key}Ml`]) || DEFAULT_CUP_SIZES[d.key])))
    }
    onSave(out, ml)
  }
  const field = (name: string, label: ReactNode, min: number, max: number) => (
    <label key={name} className="flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
      {label}
      <input type="number" inputMode="numeric" min={min} max={max} step={1} required value={draft[name]} onChange={(e) => setDraft((g) => ({ ...g, [name]: e.target.value }))} className={INPUT} />
    </label>
  )
  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl bg-emerald-50/60 p-3 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
      <h3 className="text-sm font-semibold">יעדים יומיים (כוסות)</h3>
      <div className="flex flex-wrap gap-3">{DRINKS.map((d) => field(d.key, <span className="inline-flex items-center gap-1"><Glyph icon={d.icon} className="size-4" /> {d.label}</span>, 0, 40))}</div>
      <h3 className="text-sm font-semibold">גודל כוס (מ"ל)</h3>
      <div className="flex flex-wrap gap-3">{DRINKS.map((d) => field(`${d.key}Ml`, <span className="inline-flex items-center gap-1"><Glyph icon={d.icon} className="size-4" /> {d.label}</span>, 1, MAX_CUP_ML))}</div>
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">
          שמור
        </button>
        <button type="button" onClick={() => setDraft(toDraft(DEFAULT_DRINK_GOALS, DEFAULT_CUP_SIZES))} className="rounded-lg px-3 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 dark:text-slate-300 dark:ring-slate-600">
          ברירת מחדל
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg px-3 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 dark:text-slate-300 dark:ring-slate-600">
          ביטול
        </button>
      </div>
    </form>
  )
}
