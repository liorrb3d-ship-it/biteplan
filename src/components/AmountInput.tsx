import type { Ingredient } from '../types'
import { fromCount, isCounted, measureLabel, toCount } from '../utils/units'

interface Props {
  ing?: Ingredient
  /** Stored amount in grams/ml. */
  amount: number
  onChange: (amount: number) => void
  className?: string
}

/** Amount field: whole units for counted ingredients (eggs), grams/ml for the rest. */
export default function AmountInput({ ing, amount, onChange, className = '' }: Props) {
  const counted = isCounted(ing)
  const value = counted ? toCount(ing, amount) : amount
  return (
    <>
      <input
        type="number"
        inputMode={counted ? 'numeric' : 'decimal'}
        min={1}
        step={counted ? 1 : 'any'}
        value={value || ''}
        onChange={(e) => {
          const v = Number(e.target.value)
          onChange(counted ? fromCount(ing, Math.max(0, Math.round(v))) : v)
        }}
        className={className}
        aria-label={counted ? 'כמות ביחידות' : 'כמות'}
      />
      <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">{measureLabel(ing)}</span>
    </>
  )
}
