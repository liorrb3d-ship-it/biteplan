import { Check, Minus, Plus } from 'lucide-react'
import type { Ingredient } from '../types'
import { nutritionFor } from '../utils/calculations'
import { ingredientIcon } from '../utils/icons'
import { pickAmount, type IngredientPick } from '../utils/singleItems'
import { isCounted, measureLabel } from '../utils/units'

interface Props {
  ing: Ingredient
  pick?: IngredientPick
  onToggle: () => void
  onChange: (p: IngredientPick) => void
}

const STEP_BTN = 'flex size-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-slate-900 ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40'

/** One ingredient in the snack picker: tap to select, then set units or grams. */
export default function IngredientPickRow({ ing, pick, onToggle, onChange }: Props) {
  const n = nutritionFor(ing, pick ? pickAmount(ing, pick) : (ing.unit?.amount ?? 100))
  const unitMode = pick?.mode === 'unit'
  const step = unitMode ? 1 : 10
  const setQty = (qty: number) => pick && onChange({ ...pick, qty: Math.max(0, unitMode ? Math.round(qty * 2) / 2 : qty) })
  const switchMode = (mode: IngredientPick['mode']) =>
    pick && pick.mode !== mode && onChange(mode === 'g' ? { qty: pickAmount(ing, pick), mode } : { qty: 1, mode })
  const modes: [IngredientPick['mode'], string][] = isCounted(ing)
    ? [['unit', measureLabel(ing)]]
    : ing.unit
      ? [['unit', ing.unit.nameHe], ['g', measureLabel(ing)]]
      : [['g', measureLabel(ing)]]

  return (
    <li className={`rounded-xl p-2 ring-1 ${pick ? 'bg-emerald-50 dark:bg-emerald-950/50 ring-emerald-300 dark:ring-emerald-700' : 'bg-slate-50 dark:bg-slate-950 ring-slate-200 dark:ring-slate-700'}`}>
      <button type="button" onClick={onToggle} aria-pressed={!!pick} className="flex w-full items-center gap-2 text-start">
        <span className={`flex size-5 shrink-0 items-center justify-center rounded-md ring-1 ${pick ? 'bg-emerald-600 text-white ring-emerald-600' : 'bg-white dark:bg-slate-900 ring-slate-300 dark:ring-slate-600'}`}>
          {pick && <Check className="size-3.5" aria-hidden />}
        </span>
        <span aria-hidden className="shrink-0 text-lg">{ingredientIcon(ing)}</span>
        <span className="min-w-0 flex-1 truncate font-medium">{ing.nameHe}</span>
        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
          {n.protein} ג' חלבון · {n.carbs} ג' פחמ'
        </span>
      </button>
      {pick && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm">
          <button type="button" className={STEP_BTN} onClick={() => setQty(pick.qty - step)} disabled={pick.qty <= step} aria-label="הפחת">
            <Minus className="size-4" />
          </button>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step={unitMode ? 0.5 : 'any'}
            value={pick.qty || ''}
            onChange={(e) => setQty(Number(e.target.value))}
            className="h-9 w-16 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-center"
            aria-label={`כמות ${ing.nameHe}`}
          />
          <button type="button" className={STEP_BTN} onClick={() => setQty(pick.qty + step)} aria-label="הוסף">
            <Plus className="size-4" />
          </button>
          <div className="ms-auto flex rounded-lg bg-white dark:bg-slate-900 p-0.5 text-xs ring-1 ring-slate-300 dark:ring-slate-600" role="group" aria-label="יחידת מידה">
            {modes.map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                aria-pressed={pick.mode === m}
                className={`min-h-8 max-w-32 truncate rounded-md px-2 ${pick.mode === m ? 'bg-emerald-600 font-medium text-white' : 'text-slate-600 dark:text-slate-300'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </li>
  )
}
