import { MEAL_SLOTS, type DayPlan, type Ingredient } from '../types'
import { dayTotals } from '../utils/calculations'
import { dayHeader } from '../utils/dates'
import MealSlot, { type SlotActions } from './MealSlot'
import ShareButton from './ShareButton'

interface Props {
  day: DayPlan
  today: string
  ingredients: Ingredient[]
  actions: SlotActions
  shareText: () => string
}

/** One day as its own card: a clear date header band, then the five neutral slots. */
export default function DayCard({ day, today, ingredients, actions, shareText }: Props) {
  const t = dayTotals(day, ingredients)
  const e = dayTotals(day, ingredients, true)
  const isToday = day.date === today
  return (
    <article
      className={`min-w-0 overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-md ring-1 ${isToday ? 'ring-2 ring-slate-400 dark:ring-slate-500' : 'ring-slate-300 dark:ring-slate-600'}`}
    >
      <header
        className={`flex flex-wrap items-center justify-between gap-x-2 border-b-2 px-3 py-2 ${
          isToday ? 'border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-700' : 'border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800'
        } text-slate-900 dark:text-slate-50`}
      >
        <div className="flex items-center gap-1">
          <h3 className="text-base font-bold">{dayHeader(day.date, today)}</h3>
          <ShareButton getText={shareText} title="שתף תפריט יום" />
        </div>
        <span className="grid text-end text-[11px] font-medium leading-4 text-slate-600 tabular-nums dark:text-slate-300">
          <span className="text-emerald-700 dark:text-emerald-400">נאכל: {e.protein} ג' חלבון · {e.carbs} ג' פחמ'</span>
          <span>מתוכנן: {t.protein} ג' חלבון · {t.carbs} ג' פחמ' · {t.calories} קק"ל</span>
        </span>
      </header>
      <div className="space-y-2 p-2">
        {MEAL_SLOTS.map((slot) => (
          <MealSlot key={slot} date={day.date} slot={slot} meals={day.meals[slot]} actions={actions} />
        ))}
      </div>
    </article>
  )
}
