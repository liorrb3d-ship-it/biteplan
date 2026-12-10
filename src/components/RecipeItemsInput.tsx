import { Plus, X } from 'lucide-react'
import type { Ingredient, RecipeIngredient } from '../types'
import { ingredientIcon } from '../utils/icons'
import AmountInput from './AmountInput'

const INPUT = 'rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm'

interface Props {
  items: RecipeIngredient[]
  onChange: (items: RecipeIngredient[]) => void
  ingredients: Ingredient[]
}

/** Ingredient + amount rows of a recipe. */
export default function RecipeItemsInput({ items, onChange, ingredients }: Props) {
  const byId = new Map(ingredients.map((i) => [i.id, i]))
  const setItem = (n: number, patch: Partial<RecipeIngredient>) =>
    onChange(items.map((it, i) => (i === n ? { ...it, ...patch } : it)))
  const pick = (n: number, id: string) => setItem(n, { ingredientId: id, ...(byId.get(id)?.unit && { amount: byId.get(id)!.unit!.amount }) })

  return (
    <fieldset className="space-y-1.5">
      <legend className="mb-1 text-xs text-slate-600 dark:text-slate-300">מצרכים (לכל המתכון)</legend>
      {items.map((it, n) => (
        <div key={n} className="flex items-center gap-2">
          <select value={it.ingredientId} onChange={(e) => pick(n, e.target.value)} className={`${INPUT} min-w-0 flex-1`} aria-label="מצרך">
            <option value="">בחרו מצרך</option>
            {ingredients.map((i) => (
              <option key={i.id} value={i.id}>
                {ingredientIcon(i)} {i.nameHe}
                {i.isCustom ? ' (שלי)' : ''}
              </option>
            ))}
          </select>
          <AmountInput ing={byId.get(it.ingredientId)} amount={it.amount} onChange={(amount) => setItem(n, { amount })} className={`${INPUT} w-20`} />
          <button type="button" onClick={() => onChange(items.filter((_, i) => i !== n))} className="p-1 text-slate-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400" title="הסר מצרך">
            <X className="size-4" />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...items, { ingredientId: '', amount: 100 }])} className="flex items-center gap-1 text-sm text-emerald-700 dark:text-emerald-400">
        <Plus className="size-4" /> מצרך נוסף
      </button>
    </fieldset>
  )
}
