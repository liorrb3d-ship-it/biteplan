import { useDraggable, useDroppable } from '@dnd-kit/core'
import { Check, Copy, GripVertical, Smile, X } from 'lucide-react'
import type { KeyboardEvent, ReactNode, SyntheticEvent } from 'react'
import { useMealInfo } from '../hooks/useMealInfo'
import type { MealRef } from '../hooks/usePlans'
import type { MealType, PlannedMeal } from '../types'
import { dragClock } from '../utils/dndSensors'
import IconBadge from './IconBadge'

/** Keeps taps on card buttons from starting a drag or opening the details. */
const stop = (e: SyntheticEvent) => e.stopPropagation()
/** Enter/Space on the meal opens its details instead of starting a keyboard drag. */
const stopKeys = (e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && e.stopPropagation()

interface BodyProps {
  meal: PlannedMeal
  dragging?: boolean
  children?: ReactNode
}

/** Static meal card body (icon, name with quantity, macros), also used inside the drag overlay. */
export function MealCardBody({ meal, dragging, children }: BodyProps) {
  const info = useMealInfo()(meal)
  return (
    <div
      className={`flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm ring-1 ${
        meal.eaten ? 'bg-emerald-50 ring-emerald-300 dark:bg-emerald-950/40 dark:ring-emerald-800' : 'bg-white ring-slate-200 dark:bg-slate-900 dark:ring-slate-700'
      } ${
        dragging ? 'rotate-1 scale-105 shadow-xl ring-2 ring-emerald-500' : ''
      }`}
    >
      <span
        data-drag-handle
        className={`-my-1 -ms-1 flex shrink-0 cursor-grab touch-none items-center self-stretch rounded-lg px-1.5 ${
          dragging ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200'
        }`}
        title="גררו כדי להזיז"
        onClick={stop}
      >
        <GripVertical className="size-5" aria-hidden />
      </span>
      <button type="button" tabIndex={dragging ? -1 : 0} onKeyDown={stopKeys} className="min-w-0 flex-1 cursor-pointer text-start" title="הצג פרטים">
        <span className="flex items-center gap-2 py-0.5">
          <IconBadge icon={info.icon} size="sm" />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-medium">{info.title}</span>
            <span className="flex flex-wrap items-center gap-x-1.5 text-[11px] leading-4 text-slate-500 tabular-nums dark:text-slate-400">
              <span className="whitespace-nowrap">חלבון {info.n.protein} · פחמ' {info.n.carbs}</span>
              {meal.eaten && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 px-1.5 font-semibold text-white dark:bg-emerald-700">
                  <Check className="size-3" strokeWidth={2.5} aria-hidden /> היה טעים
                </span>
              )}
            </span>
          </span>
        </span>
      </button>
      {children}
    </div>
  )
}

const ACTION = 'flex min-h-9 min-w-9 items-center justify-center gap-0.5 rounded-lg p-1.5 text-xs text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 sm:min-h-7 sm:min-w-7'

interface Props {
  date: string
  slot: MealType
  meal: PlannedMeal
  onRemove: (date: string, slot: MealType, mealId: string) => void
  onCopy: (meal: PlannedMeal) => void
  onOpen: (meal: PlannedMeal, date: string, slot: MealType) => void
  onToggleEaten: (date: string, slot: MealType, mealId: string) => void
  copied: boolean
}

/** A planned meal: draggable by its grip (or a long-press on touch), a swap target, and a tap opens its details. */
export default function MealCard({ date, slot, meal, onRemove, onCopy, onOpen, onToggleEaten, copied }: Props) {
  const ref: MealRef = { date, slot, mealId: meal.id }
  const drag = useDraggable({ id: meal.id, data: ref })
  const drop = useDroppable({ id: `meal:${meal.id}`, data: ref })
  const setRef = (el: HTMLElement | null) => {
    drag.setNodeRef(el)
    drop.setNodeRef(el)
  }
  const swapTarget = drop.isOver && !drag.isDragging
  // A drop can end with a click on the card; only a plain tap/click opens the details.
  const open = () => !drag.isDragging && Date.now() - dragClock.endedAt > 350 && onOpen(meal, date, slot)

  return (
    <li
      ref={setRef}
      {...drag.attributes}
      {...drag.listeners}
      onClick={open}
      className={`cursor-grab touch-manipulation select-none [-webkit-touch-callout:none] ${
        drag.isDragging ? 'rounded-xl opacity-40 outline-2 outline-dashed outline-emerald-400' : ''
      } ${swapTarget ? 'rounded-xl ring-2 ring-emerald-500' : ''}`}
    >
      <MealCardBody meal={meal}>
        <span className="flex shrink-0 items-center" onPointerDown={stop} onTouchStart={stop} onKeyDown={stop} onClick={stop}>
          <button
            type="button"
            onClick={() => onToggleEaten(date, slot, meal.id)}
            aria-pressed={!!meal.eaten}
            className={`${ACTION} ${meal.eaten ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-700 dark:text-white dark:hover:bg-emerald-600' : 'hover:text-emerald-700 dark:hover:text-emerald-300'}`}
            title={meal.eaten ? 'היה טעים (לחצו לביטול)' : 'היה טעים – סמנו שאכלתם'}
            aria-label={meal.eaten ? 'בטל סימון היה טעים' : 'סמן היה טעים'}
          >
            {meal.eaten ? <Check className="size-4" strokeWidth={2.25} /> : <Smile className="size-4" strokeWidth={1.75} />}
            <span className="hidden sm:inline">היה טעים</span>
          </button>
          <button
            type="button"
            onClick={() => onCopy(meal)}
            className={`${ACTION} ${copied ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300' : 'hover:text-sky-700 dark:hover:text-sky-300'}`}
            title={copied ? 'הועתק (לחצו לביטול)' : 'העתק ארוחה'}
            aria-label={copied ? 'בטל העתקה' : 'העתק ארוחה'}
          >
            <Copy className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => onRemove(date, slot, meal.id)}
            className={`${ACTION} hover:text-rose-600 dark:hover:text-rose-400`}
            title="הסר ארוחה"
            aria-label="הסר ארוחה"
          >
            <X className="size-4" />
          </button>
        </span>
      </MealCardBody>
    </li>
  )
}
