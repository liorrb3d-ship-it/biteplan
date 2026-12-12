import { useMealInfo } from '../hooks/useMealInfo'
import type { Ingredient, PlannedMeal } from '../types'
import { ingredientIcon } from '../utils/icons'
import { clampQty, singleItem } from '../utils/singleItems'
import { formatAmount } from '../utils/units'
import IconBadge from './IconBadge'
import QuantityPicker from './QuantityPicker'

interface Props {
  meal: PlannedMeal
  ingredients: Ingredient[]
  /** Sets the unit count of a single-ingredient meal (macros follow). */
  onSetQty?: (qty: number) => void
}

/** Details of a meal without a recipe (a single ingredient, or a recipe that was deleted), with a quantity editor. */
export default function MealItemsView({ meal, ingredients, onSetQty }: Props) {
  const info = useMealInfo()(meal)
  const n = info.n
  const byId = new Map(ingredients.map((i) => [i.id, i]))
  const items = meal.items ?? []
  const single = singleItem(meal, ingredients)
  const unit = single?.ing.unit
  const qty = unit ? (single.qty ?? clampQty(items[0].amount / unit.amount)) : undefined

  return (
    <>
      <h3 className="flex items-center gap-2 font-semibold">
        <IconBadge icon={info.icon} size="md" />
        {info.title}
      </h3>
      <dl className="grid grid-cols-3 gap-2 text-center text-sm">
        {(
          [
            ['חלבון', `${n.protein} ג'`],
            ['פחמימות', `${n.carbs} ג'`],
            ['קלוריות', `${n.calories}`],
          ] as const
        ).map(([label, v]) => (
          <div key={label} className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-700">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
            <dd className="font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      {single && unit && qty !== undefined && onSetQty && (
        <section className="space-y-1 rounded-xl bg-emerald-50/60 p-2.5 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800">
          <h4 className="text-xs font-semibold text-slate-600 dark:text-slate-300">כמות · 1 = {unit.nameHe}</h4>
          <QuantityPicker qty={qty} onChange={onSetQty} unit={unit.nameHe} label={`כמות ${single.ing.nameHe}`} />
        </section>
      )}
      {items.length > 0 && (
        <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-200">
          {items.map((it) => {
            const ing = byId.get(it.ingredientId)
            return (
              <li key={it.ingredientId} className="flex items-center gap-1.5">
                {ing && <IconBadge icon={ingredientIcon(ing)} size="xs" />}
                {ing?.nameHe ?? it.ingredientId} · {formatAmount(ing, it.amount)}
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
