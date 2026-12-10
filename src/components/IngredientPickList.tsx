import { Plus } from 'lucide-react'
import { useState } from 'react'
import type { ActiveFilters, Ingredient, PlannedMeal } from '../types'
import { matchesFilters, nutritionFor, sumNutrition } from '../utils/calculations'
import { defaultPick, pickAmount, pickToMeal, type IngredientPick } from '../utils/singleItems'
import IngredientPickRow from './IngredientPickRow'

interface Props {
  ingredients: Ingredient[]
  filters: ActiveFilters
  query: string
  /** Each chosen ingredient becomes its own entry in the slot. */
  onAdd: (meals: Omit<PlannedMeal, 'id'>[]) => void
}

/** "מצרכים בודדים" tab: pick several ingredients with amounts and add them in one go. */
export default function IngredientPickList({ ingredients, filters, query, onAdd }: Props) {
  const [picks, setPicks] = useState<Record<string, IngredientPick>>({})
  const q = query.trim()
  const list = ingredients
    .filter((i) => matchesFilters(i.tags, filters) && i.nameHe.includes(q))
    .sort((a, b) => a.nameHe.localeCompare(b.nameHe, 'he'))
  const byId = new Map(ingredients.map((i) => [i.id, i]))
  const chosen = Object.entries(picks).flatMap(([id, p]) => {
    const ing = byId.get(id)
    return ing && pickAmount(ing, p) > 0 ? [{ ing, p }] : []
  })
  const total = sumNutrition(chosen.map(({ ing, p }) => nutritionFor(ing, pickAmount(ing, p))))

  const toggle = (ing: Ingredient) =>
    setPicks(({ [ing.id]: had, ...rest }) => (had ? rest : { ...rest, [ing.id]: defaultPick(ing) }))

  return (
    <>
      <ul className="flex-1 space-y-1.5 overflow-y-auto p-3">
        {list.length === 0 && <li className="py-6 text-center text-sm text-slate-500">אין מצרכים מתאימים לסינון הנוכחי.</li>}
        {list.map((ing) => (
          <IngredientPickRow
            key={ing.id}
            ing={ing}
            pick={picks[ing.id]}
            onToggle={() => toggle(ing)}
            onChange={(p) => setPicks((cur) => ({ ...cur, [ing.id]: p }))}
          />
        ))}
      </ul>
      <footer className="flex items-center gap-2 border-t border-slate-200 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-sm">
        <span className="min-w-0 text-xs text-slate-600">
          {chosen.length ? `${total.protein} ג' חלבון · ${total.carbs} ג' פחמ'` : 'בחרו מצרך אחד או יותר'}
        </span>
        <button
          type="button"
          disabled={!chosen.length}
          onClick={() => onAdd(chosen.map(({ ing, p }) => pickToMeal(ing, p)))}
          className="ms-auto flex min-h-10 shrink-0 items-center gap-1 rounded-lg bg-emerald-600 px-3 font-medium text-white hover:bg-emerald-700 disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden /> הוסף {chosen.length > 1 ? `${chosen.length} מצרכים` : 'מצרך'}
        </button>
      </footer>
    </>
  )
}
