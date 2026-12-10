import { Plus } from 'lucide-react'
import { useState } from 'react'
import type { Ingredient } from '../types'
import { nutritionFor } from '../utils/calculations'
import AmountInput from './AmountInput'

interface Props {
  ingredients: Ingredient[]
  onAdd: (ing: Ingredient, amount: number) => void
}

/** Adds a single ingredient (built-in or custom) as its own planned meal. */
export default function QuickAddIngredient({ ingredients, onAdd }: Props) {
  const [id, setId] = useState('')
  const [amount, setAmount] = useState(100)
  const ing = ingredients.find((i) => i.id === id)
  const n = ing && amount > 0 ? nutritionFor(ing, amount) : null

  const pick = (newId: string) => {
    setId(newId)
    const next = ingredients.find((i) => i.id === newId)
    if (next?.unit) setAmount(next.unit.amount)
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-2 text-sm">
      <span className="text-slate-600">או מצרך בודד:</span>
      <select
        className="rounded-lg border border-slate-300 bg-white px-2 py-1"
        value={id}
        onChange={(e) => pick(e.target.value)}
        aria-label="מצרך"
      >
        <option value="">בחרו מצרך</option>
        {ingredients.map((i) => (
          <option key={i.id} value={i.id}>
            {i.nameHe}
            {i.isCustom ? ' (שלי)' : ''}
          </option>
        ))}
      </select>
      <AmountInput ing={ing} amount={amount} onChange={setAmount} className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-center" />
      {n && (
        <span className="text-slate-500">
          {n.protein} ג' חלבון · {n.calories} קק"ל
        </span>
      )}
      <button
        type="button"
        disabled={!ing || amount <= 0}
        onClick={() => ing && onAdd(ing, amount)}
        className="ms-auto rounded-full bg-emerald-600 p-1.5 text-white hover:bg-emerald-700 disabled:opacity-40"
        title="הוסף לתכנון"
      >
        <Plus className="size-4" />
      </button>
    </div>
  )
}
