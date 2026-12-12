import { Scale } from 'lucide-react'
import { useState } from 'react'
import { MAX_WEIGHT, MIN_WEIGHT, validWeight } from '../utils/journal'

interface Props {
  value?: number
  onChange: (kg: number | undefined) => void
}

/** Optional weight in kg (one decimal). Typing keeps its own text; only valid numbers are saved. Remount per date. */
export default function WeightInput({ value, onChange }: Props) {
  const [text, setText] = useState(value !== undefined ? String(value) : '')
  const n = Number(text.replace(',', '.'))
  const bad = text.trim() !== '' && !validWeight(n)
  const edit = (t: string) => {
    setText(t)
    const kg = Number(t.replace(',', '.'))
    if (t.trim() === '') onChange(undefined)
    else if (validWeight(kg)) onChange(kg)
  }
  return (
    <label className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <span className="inline-flex items-center gap-1.5 font-semibold">
        <Scale className="size-5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} aria-hidden /> משקל
      </span>
      <span className="flex items-center gap-2">
        <input
          type="number"
          inputMode="decimal"
          step="0.1"
          min={MIN_WEIGHT}
          max={MAX_WEIGHT}
          value={text}
          onChange={(e) => edit(e.target.value)}
          onBlur={() => bad && setText(value !== undefined ? String(value) : '')}
          placeholder="61.5"
          aria-invalid={bad}
          className="w-28 rounded-lg bg-slate-50 px-3 py-2 text-center text-lg font-semibold tabular-nums ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none aria-invalid:ring-rose-400 dark:bg-slate-800 dark:ring-slate-700"
        />
        <span className="text-sm text-slate-500 dark:text-slate-400">ק"ג</span>
      </span>
      <span className="text-xs text-slate-500 dark:text-slate-400">{bad ? `בין ${MIN_WEIGHT} ל-${MAX_WEIGHT}` : 'לא חובה'}</span>
    </label>
  )
}
