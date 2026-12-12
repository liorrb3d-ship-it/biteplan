import { CalendarDays, X } from 'lucide-react'
import { useCallback, useState } from 'react'
import { type ActiveFilters, type DayPlan, type Ingredient, type MealType, type PlannedMeal } from '../types'
import { VIEW_OFFSET, type PlannerView, type Recipe } from '../types'
import type { RecipeDraft } from '../hooks/useRecipeLibrary'
import { recipeToMeal } from '../utils/calculations'
import { pickToMeal, singleItem } from '../utils/singleItems'
import { addDaysISO, dayHeader } from '../utils/dates'
import { menuText } from '../utils/shareMenu'
import DayCard from './DayCard'
import MealDetailsModal from './MealDetailsModal'
import type { SlotActions } from './MealSlot'
import QuickAddPicker from './QuickAddPicker'
import ShareButton from './ShareButton'

const VIEWS: [PlannerView, string][] = [
  ['day', 'היום'],
  ['tomorrow', 'מחר'],
  ['day-after', 'מחרתיים'],
]

interface Props {
  today: string
  view: PlannerView
  onViewChange: (v: PlannerView) => void
  getDay: (date: string) => DayPlan
  ingredients: Ingredient[]
  recipes: Recipe[]
  filters: ActiveFilters
  onSaveRecipe: (draft: RecipeDraft) => Recipe
  onAdd: (date: string, slot: MealType, meal: Omit<PlannedMeal, 'id'>) => void
  onRemove: (date: string, slot: MealType, mealId: string) => void
  onToggleEaten: (date: string, slot: MealType, mealId: string) => void
  onUpdateMeal: (date: string, slot: MealType, mealId: string, meal: Omit<PlannedMeal, 'id'>) => void
}

export default function PlannerBoard(props: Props) {
  const { today, view, onViewChange, getDay, ingredients, recipes, filters, onSaveRecipe, onAdd, onRemove, onToggleEaten, onUpdateMeal } = props
  const [clip, setClip] = useState<PlannedMeal | null>(null)
  const [open, setOpen] = useState<{ id: string; date: string; slot: MealType } | null>(null)
  const [picking, setPicking] = useState<{ date: string; slot: MealType } | null>(null)

  const threeDays = [0, 1, 2].map((n) => addDaysISO(today, n))
  const date = addDaysISO(today, VIEW_OFFSET[view] ?? 0)
  const closeDetails = useCallback(() => setOpen(null), [])
  // The open meal is read live from the plan, so quantity edits and recipe saves show at once.
  const viewing = open && getDay(open.date).meals[open.slot].find((m) => m.id === open.id)
  const textFor = (ds: string[]) => () => menuText(ds.map(getDay), today, ingredients)
  const actions: SlotActions = {
    onRemove,
    onToggleEaten,
    clip,
    onCopy: (m) => setClip((c) => (c?.id === m.id ? null : m)),
    onOpen: (m, date, slot) => setOpen({ id: m.id, date, slot }),
    onPaste: (date, slot) => clip && onAdd(date, slot, clip),
    onQuickAdd: (date, slot) => setPicking({ date, slot }),
  }

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
      <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 dark:border-slate-700 p-3">
        <CalendarDays className="size-5 text-slate-600 dark:text-slate-300" aria-hidden />
        <h2 className="text-lg font-semibold">תכנון ארוחות</h2>
        <ShareButton getText={textFor(threeDays)} title="שתף תפריט ל-3 ימים" label={<>שתף<span className="hidden sm:inline"> 3 ימים</span></>} className="ms-auto ring-1 ring-slate-200 dark:ring-slate-700" />
        <div className="grid w-full grid-cols-3 rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-sm sm:w-auto" role="group" aria-label="תצוגה">
          {VIEWS.map(([v, label]) => (
            <button
              key={v}
              type="button"
              onClick={() => onViewChange(v)}
              aria-pressed={view === v}
              className={`min-h-9 rounded-md px-2 py-1 whitespace-nowrap sm:px-3 ${view === v ? 'bg-white dark:bg-slate-600 font-medium shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      {clip ? (
        <p className="mx-3 mt-2 flex items-center gap-2 rounded-lg bg-sky-50 dark:bg-sky-950/50 px-2 py-1 text-xs text-sky-800 dark:text-sky-200">
          הועתק: <b className="truncate">{clip.title ?? 'ארוחה'}</b> · לחצו "הדבק" בכל ארוחה
          <button type="button" onClick={() => setClip(null)} className="ms-auto rounded p-0.5 hover:bg-sky-100 dark:hover:bg-sky-900/50" aria-label="בטל העתקה">
            <X className="size-3.5" />
          </button>
        </p>
      ) : (
        <p className="px-3 pt-2 text-xs text-slate-500 dark:text-slate-400">
          לחצו על ארוחה לפרטי המתכון. גררו בעזרת הידית ⠿ כדי להעביר או להחליף. לחצו + להוספה מהירה.
        </p>
      )}
      <div className="rounded-b-2xl bg-slate-50 dark:bg-slate-950 p-3">
        <DayCard key={date} day={getDay(date)} today={today} ingredients={ingredients} actions={actions} shareText={textFor([date])} />
      </div>
      {viewing && (
        <MealDetailsModal
          meal={viewing}
          recipes={recipes}
          ingredients={ingredients}
          filters={filters}
          onClose={closeDetails}
          onSaveRecipe={onSaveRecipe}
          onSetQty={(qty) => {
            const si = open && singleItem(viewing, ingredients)
            if (si) onUpdateMeal(open.date, open.slot, viewing.id, pickToMeal(si.ing, { qty, mode: 'unit' }))
          }}
        />
      )}
      {picking && (
        <QuickAddPicker
          slot={picking.slot}
          dayName={dayHeader(picking.date, today)}
          recipes={recipes}
          ingredients={ingredients}
          filters={filters}
          onClose={() => setPicking(null)}
          onPick={(r) => {
            onAdd(picking.date, picking.slot, recipeToMeal(r))
            setPicking(null)
          }}
          onPickItems={(meals) => {
            meals.forEach((m) => onAdd(picking.date, picking.slot, m))
            setPicking(null)
          }}
        />
      )}
    </section>
  )
}
