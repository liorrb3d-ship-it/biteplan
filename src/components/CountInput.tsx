import { useState } from 'react'
import { MAX_COUNT } from '../utils/trackers'

interface Props {
  value: number
  onChange: (n: number) => void
  label: string
  /** Accepts halves ("1.5", "1,5"); saved values round to the nearest 0.5. */
  half?: boolean
}

/**
 * Typed count (whole numbers, or 0.5 steps with `half`). Valid input is saved on every keystroke (bars update live);
 * an empty or invalid field is never saved and snaps back to the stored count on blur.
 */
export default function CountInput({ value, onChange, label, half }: Props) {
  const [draft, setDraft] = useState<string | null>(null)

  const change = (text: string) => {
    const clean = half ? (text.replace(',', '.').match(/^\d{0,2}(\.\d?)?/)?.[0] ?? '') : text.replace(/[^\d]/g, '').slice(0, 2)
    setDraft(clean)
    const n = Number(clean)
    if (clean !== '' && clean !== '.' && Number.isFinite(n)) onChange(Math.min(MAX_COUNT, half ? Math.round(n * 2) / 2 : n))
  }

  return (
    <input
      type="text"
      inputMode={half ? 'decimal' : 'numeric'}
      pattern={half ? '[0-9]*[.,]?[0-9]?' : '[0-9]*'}
      dir="ltr"
      aria-label={label}
      value={draft ?? String(value)}
      onFocus={(e) => {
        setDraft(String(value))
        e.currentTarget.select()
      }}
      onChange={(e) => change(e.target.value)}
      onBlur={() => setDraft(null)}
      onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      className={`h-12 ${half ? 'w-16' : 'w-14'} shrink-0 rounded-2xl border border-slate-300 bg-white text-center text-2xl font-bold tabular-nums text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 dark:border-slate-600 dark:bg-slate-950 dark:text-white`}
    />
  )
}
