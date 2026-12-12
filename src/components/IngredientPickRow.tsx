import { Check, Minus, Plus } from 'lucide-react'
import type { Ingredient } from '../types'
import { nutritionFor } from '../utils/calculations'
import { ingredientIcon } from '../utils/icons'
import { pickAmount, type IngredientPick } from '../utils/singleItems'
import { isCounted, measureLabel } from '../utils/units'
import IconBadge from './IconBadge'
import QuantityPicker from './QuantityPicker'

interface Props {
  ing: Ingredient
  pick?: IngredientPick
  onToggle: () => void
  onChange: (p: IngredientPick) => void
}

const STEP_BTN = 'flex size-9 shrink-0 items-center justify-center rounded-full bg-white dark:bg-slate-900 ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40'

/** One ingredient in the meal picker: tap to select, then pick a quantity (units via pills/stepper, or grams). */
export default function IngredientPickRow({ ing, pick, onToggle, onChange }: Props) {
  const n = nutritionFor(ing, pick ? pickAmount(ing, pick) : (ing.unit?.amount ?? 100))
  const unitMode = pick?.mode === 'unit'
  const setGrams = (qty: number) => pick && onChange({ ...pick, qty: Math.max(0, qty) })
  const switchMode = (mode: IngredientPick['mode']) =>
    pick && pick.mode !== mode && onChange(mode === 'g' ? { qty: pickAmount(ing, pick), mode } : { qty: 1, mode })
  const modes: [IngredientPick['mode'], string][] = isCounted(ing) || !ing.unit ? [] : [['unit', 'יחידות'], ['g', measureLabel(ing)]]

  return (
    <li className={`rounded-xl p-2 ring-1 ${pick ? 'bg-emerald-50 dark:bg-emerald-950/50 ring-emerald-300 dark:ring-emerald-700' : 'bg-slate-50 dark:bg-slate-950 ring-slate-200 dark:ring-slate-700'}`}>
      <button type="button" onClick={onToggle} aria-pressed={!!pick} className="flex w-full items-center gap-2 text-start">
        <span className={`flex size-5 shrink-0 items-center justify-center rounded-md ring-1 ${pick ? 'bg-emerald-600 text-white ring-emerald-600' : 'bg-white dark:bg-slate-900 ring-slate-300 dark:ring-slate-600'}`}>
          {pick && <Check className="size-3.5" aria-hidden />}
        </span>
        <IconBadge icon={ingredientIcon(ing)} size="sm" />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{ing.nameHe}</span>
          {ing.unit && <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">1 = {ing.unit.nameHe}</span>}
        </span>
        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
          {n.protein} ג' חלבון · {n.carbs} ג' פחמ'
        </span>
      </button>
      {pick && (
        <div className="mt-2 space-y-1.5 text-sm">
          {modes.length > 0 && (
            <div className="flex w-fit rounded-lg bg-white p-0.5 text-xs ring-1 ring-slate-300 dark:bg-slate-900 dark:ring-slate-600" role="group" aria-label="יחידת מידה">
              {modes.map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => switchMode(m)}
                  aria-pressed={pick.mode === m}
                  className={`min-h-7 rounded-md px-2.5 ${pick.mode === m ? 'bg-emerald-600 font-medium text-white' : 'text-slate-600 dark:text-slate-300'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {unitMode ? (
            <QuantityPicker qty={pick.qty} onChange={(qty) => onChange({ ...pick, qty })} unit={ing.unit?.nameHe} label={`כמות ${ing.nameHe}`} />
          ) : (
            <div className="flex items-center gap-1.5">
              <button type="button" className={STEP_BTN} onClick={() => setGrams(pick.qty - 10)} disabled={pick.qty <= 10} aria-label="הפחת">
                <Minus className="size-4" strokeWidth={1.75} />
              </button>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={pick.qty || ''}
                onChange={(e) => setGrams(Number(e.target.value))}
                className="h-9 w-20 rounded-lg border border-slate-300 bg-white text-center dark:border-slate-600 dark:bg-slate-900"
                aria-label={`כמות ${ing.nameHe} ב${measureLabel(ing)}`}
              />
              <button type="button" className={STEP_BTN} onClick={() => setGrams(pick.qty + 10)} aria-label="הוסף">
                <Plus className="size-4" strokeWidth={1.75} />
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">{measureLabel(ing)}</span>
            </div>
          )}
        </div>
      )}
    </li>
  )
}
