import { Plus, Popcorn } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { SNACK_CATEGORY, SNACK_LABEL, type ActiveFilters, type Ingredient, type PlannedMeal } from '../types'
import { matchesFilters, nutritionFor, sumNutrition } from '../utils/calculations'
import { defaultPick, pickAmount, pickToMeal, type IngredientPick } from '../utils/singleItems'
import IngredientPickRow from './IngredientPickRow'

interface Props {
  ingredients: Ingredient[]
  filters: ActiveFilters
  query: string
  /** Each chosen ingredient becomes its own entry in the slot. */
  onAdd: (meals: Omit<PlannedMeal, 'id'>[]) => void
  /** Rows shown above the ingredients in the same list (global search puts matching recipes here). */
  before?: ReactNode
  /** Heading above the ingredient rows (global search). */
  heading?: string
  emptyText?: string
}

/** "מצרכים בודדים" tab (and global search): pick several ingredients with amounts and add them in one go. */
export default function IngredientPickList({ ingredients, filters, query, onAdd, before, heading, emptyText }: Props) {
  const [picks, setPicks] = useState<Record<string, IngredientPick>>({})
  const [snacksOnly, setSnacksOnly] = useState(false)
  const q = query.trim()
  const list = ingredients
    .filter((i) => matchesFilters(i.tags, filters) && i.nameHe.includes(q) && (!snacksOnly || i.category === SNACK_CATEGORY))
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
        {before}
        <li className="flex">
          <button
            type="button"
            aria-pressed={snacksOnly}
            onClick={() => setSnacksOnly((v) => !v)}
            className={`min-h-8 rounded-full px-3 text-sm font-medium ring-1 ${
              snacksOnly ? 'bg-amber-500 text-white ring-amber-500' : 'bg-white text-slate-700 ring-slate-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-600'
            }`}
          >
            <Popcorn className="me-1 inline size-4 align-[-0.2em]" strokeWidth={1.75} aria-hidden />{SNACK_LABEL}
          </button>
        </li>
        {heading && list.length > 0 && <li className="pt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">{heading}</li>}
        {list.length === 0 && emptyText !== '' && (
          <li className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">{emptyText ?? 'אין מצרכים מתאימים לסינון הנוכחי.'}</li>
        )}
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
      <footer className="flex items-center gap-2 border-t border-slate-200 dark:border-slate-700 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-sm">
        <span className="min-w-0 text-xs text-slate-600 dark:text-slate-300">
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
