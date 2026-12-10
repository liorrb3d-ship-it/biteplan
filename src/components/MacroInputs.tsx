import type { Nutrition } from '../types'
import type { MacroInput, MacroKey } from '../utils/calculations'
import { resolveMacros } from '../utils/calculations'

const FIELDS: [MacroKey, string][] = [
  ['protein', 'חלבון (ג\')'],
  ['carbs', 'פחמימות (ג\')'],
  ['fat', 'שומן (ג\')'],
  ['calories', 'קק"ל'],
]
const INPUT = 'w-20 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm'

interface Props {
  value: MacroInput
  onChange: (v: MacroInput) => void
  /** Per-serving totals summed from the selected ingredients. */
  auto: Nutrition
}

/** Per-serving macros: blank = auto from ingredients; calories = P×4 + C×4 + F×9 unless typed. */
export default function MacroInputs({ value, onChange, auto }: Props) {
  const { nutrition: n, typedMacro } = resolveMacros(value, auto)
  const caloriesNote =
    value.calories !== ''
      ? 'קלוריות הוזנו ידנית'
      : typedMacro
        ? `קלוריות מחושבות: ${n.protein}×4 + ${n.carbs}×4 + ${n.fat}×9`
        : 'מחושב אוטומטית מהמצרכים'

  return (
    <fieldset className="space-y-1.5">
      <legend className="mb-1 text-xs text-slate-600 dark:text-slate-300">ערכים למנה (ריק = חישוב אוטומטי)</legend>
      <div className="flex flex-wrap items-end gap-2">
        {FIELDS.map(([k, label]) => (
          <label key={k} className="flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
            {label}
            <input
              type="number"
              min={0}
              step="0.1"
              value={value[k]}
              placeholder={String(n[k])}
              onChange={(e) => onChange({ ...value, [k]: e.target.value })}
              className={INPUT}
            />
          </label>
        ))}
        {(Object.values(value) as string[]).some((v) => v !== '') && (
          <button
            type="button"
            onClick={() => onChange({ calories: '', protein: '', carbs: '', fat: '' })}
            className="pb-1 text-xs text-emerald-700 dark:text-emerald-400 underline"
          >
            חזרה לחישוב אוטומטי
          </button>
        )}
      </div>
      <p className="rounded-lg bg-white dark:bg-slate-900 px-2 py-1 text-sm">
        <span className="font-semibold">{n.calories} קק"ל</span> · חלבון {n.protein} ג' · פחמימות {n.carbs} ג' · שומן{' '}
        {n.fat} ג'
        <span className="ms-2 text-xs text-slate-500 dark:text-slate-400">({caloriesNote})</span>
      </p>
    </fieldset>
  )
}
