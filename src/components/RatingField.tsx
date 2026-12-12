import { SCALE_WORDS, type RatingDef } from '../utils/journal'
import { Glyph } from './IconBadge'
import ScaleFace from './ScaleFace'

interface Props {
  def: RatingDef
  value?: number
  note?: string
  onRate: (v: number | undefined) => void
  onNote: (text: string) => void
}

/** One 1–5 rating (tap the picked face again to clear) with an optional short note. */
export default function RatingField({ def, value, note, onRate, onNote }: Props) {
  return (
    <fieldset className="space-y-2 rounded-2xl bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <legend className="sr-only">{def.label}</legend>
      <div className="flex items-baseline justify-between gap-2">
        <span className="flex items-center gap-1.5 font-semibold" aria-hidden>
          <Glyph icon={def.icon} className="size-5" /> {def.label}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">{value ? `${value}/5 · ${SCALE_WORDS[value - 1]}` : 'לא דורג'}</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label={def.label}>
        {SCALE_WORDS.map((_, i) => {
          const n = i + 1
          const on = value === n
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={`${n} – ${SCALE_WORDS[i]}`}
              onClick={() => onRate(on ? undefined : n)}
              className={`flex min-h-12 flex-col items-center justify-center rounded-xl text-xl ring-1 transition-colors ${
                on
                  ? 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-950/50 dark:ring-emerald-400'
                  : 'ring-slate-200 hover:bg-slate-100 dark:ring-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <ScaleFace value={n} className={on ? 'size-7' : 'size-6'} />
              <span className="text-[11px] font-medium text-slate-600 tabular-nums dark:text-slate-300">{n}</span>
            </button>
          )
        })}
      </div>
      <input
        type="text"
        value={note ?? ''}
        onChange={(e) => onNote(e.target.value)}
        placeholder="הערה קצרה (לא חובה)"
        aria-label={`הערה – ${def.label}`}
        maxLength={200}
        className="w-full rounded-lg bg-slate-50 px-3 py-2 text-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none dark:bg-slate-800 dark:ring-slate-700"
      />
    </fieldset>
  )
}
