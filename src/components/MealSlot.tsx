import { useDroppable } from '@dnd-kit/core'
import { ClipboardPaste, Plus } from 'lucide-react'
import type { MealRef } from '../hooks/usePlans'
import type { MealType, PlannedMeal } from '../types'
import { MEAL_LABELS } from '../types'
import { useMealInfo } from '../hooks/useMealInfo'
import { sumNutrition } from '../utils/calculations'
import { SLOT_ICON, SLOT_STYLE as style } from '../utils/slotStyles'
import IconBadge from './IconBadge'
import MealCard from './MealCard'

/** Planner callbacks shared by every slot. */
export interface SlotActions {
  onRemove: (date: string, slot: MealType, mealId: string) => void
  onCopy: (meal: PlannedMeal) => void
  /** Opens the meal details modal. */
  onOpen: (meal: PlannedMeal, date: string, slot: MealType) => void
  /** "היה טעים" toggle. */
  onToggleEaten: (date: string, slot: MealType, mealId: string) => void
  /** The copied meal, if any; enables "paste" on every slot. */
  clip: PlannedMeal | null
  onPaste: (date: string, slot: MealType) => void
  onQuickAdd: (date: string, slot: MealType) => void
}

interface Props {
  date: string
  slot: MealType
  meals: PlannedMeal[]
  actions: SlotActions
}

const HEAD_BTN = 'flex min-h-9 min-w-9 items-center justify-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium sm:min-h-7 sm:min-w-7'

/** One meal slot of one day: a drop zone with meal cards, paste and quick add. */
export default function MealSlot({ date, slot, meals, actions }: Props) {
  const ref: MealRef = { date, slot }
  const { setNodeRef, isOver } = useDroppable({ id: `slot:${date}:${slot}`, data: ref })
  const { clip, onPaste, onQuickAdd } = actions
  const info = useMealInfo()
  const sub = sumNutrition(meals.map((m) => info(m).n))
  const eaten = sumNutrition(meals.filter((m) => m.eaten).map((m) => info(m).n))

  return (
    <div
      ref={setNodeRef}
      data-slot={`${date}:${slot}`}
      className={`rounded-xl p-2 transition-shadow ${style.box} ${isOver ? 'shadow-lg outline-3 outline-offset-1 outline-amber-400' : ''}`}
    >
      <h4 className={`mb-1.5 flex items-center gap-1.5 text-sm font-bold ${style.head}`}>
        <IconBadge icon={SLOT_ICON[slot]} size="sm" />
        <span className="me-auto min-w-0">
          <span className="block truncate">{MEAL_LABELS[slot]}</span>
          {meals.length > 0 && (
            <span className="block text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
              חלבון {sub.protein} · פחמ' {sub.carbs}
              {meals.some((m) => m.eaten) && (
                <span className="text-emerald-700 dark:text-emerald-400"> · נאכל {eaten.protein} / {eaten.carbs}</span>
              )}
            </span>
          )}
        </span>
        {clip && (
          <button
            type="button"
            onClick={() => onPaste(date, slot)}
            className={`${HEAD_BTN} bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200 hover:bg-sky-200 dark:hover:bg-sky-800`}
            title={`הדבק את "${clip.title ?? 'ארוחה'}"`}
          >
            <ClipboardPaste className="size-3.5" /> הדבק
          </button>
        )}
        <button
          type="button"
          onClick={() => onQuickAdd(date, slot)}
          className={`${HEAD_BTN} ${style.btn}`}
          title="הוספה מהירה"
          aria-label={`הוספה מהירה ל${MEAL_LABELS[slot]}`}
        >
          <Plus className="size-4" />
        </button>
      </h4>
      {meals.length === 0 ? (
        <button
          type="button"
          onClick={() => onQuickAdd(date, slot)}
          className={`w-full rounded-lg border border-dashed py-2.5 text-center text-xs font-medium ${style.empty}`}
        >
          + הוסף ארוחה <span className="font-normal opacity-80">או גררו לכאן</span>
        </button>
      ) : (
        <ul className="space-y-1.5">
          {meals.map((m) => (
            <MealCard
              key={m.id}
              date={date}
              slot={slot}
              meal={m}
              onRemove={actions.onRemove}
              onCopy={actions.onCopy}
              onOpen={actions.onOpen}
              onToggleEaten={actions.onToggleEaten}
              copied={clip?.id === m.id}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
