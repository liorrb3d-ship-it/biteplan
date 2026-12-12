import { useState, type FormEvent } from 'react'
import type { RecipeDraft } from '../hooks/useRecipeLibrary'
import { RECIPE_MEAL_LABELS, TAG_LABELS, recipeMeals, type DietTag, type Ingredient, type Recipe, type RecipeMeal } from '../types'
import { recipeItems, resolveMacros, totalFor, type MacroInput } from '../utils/calculations'
import { recipeIcon } from '../utils/icons'
import IconPicker from './IconPicker'
import MacroInputs from './MacroInputs'
import RecipeItemsInput from './RecipeItemsInput'

interface Props {
  ingredients: Ingredient[]
  /** Recipe being edited; omitted for a new recipe. */
  initial?: Recipe
  onSave: (r: RecipeDraft) => void
  onCancel: () => void
}

const INPUT = 'rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm'
const LABEL = 'flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300'
const BLANK: MacroInput = { calories: '', protein: '', carbs: '', fat: '' }
/** Prefill only values that were typed by hand; values that match the ingredients stay automatic. */
const toInput = (r: Recipe | undefined, ingredients: Ingredient[]): MacroInput => {
  const n = r?.nutrition
  if (!n) return BLANK
  const auto = totalFor(recipeItems(r), ingredients)
  const same = (['calories', 'protein', 'carbs', 'fat'] as const).every((k) => Math.abs(n[k] - auto[k]) <= 1)
  return same ? BLANK : { calories: String(n.calories), protein: String(n.protein), carbs: String(n.carbs), fat: String(n.fat) }
}

/** Create or edit a recipe. Macros are summed from the ingredients unless typed in. */
export default function RecipeForm({ ingredients, initial, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [icon, setIcon] = useState(initial ? recipeIcon(initial) : 'plate')
  const [meals, setMeals] = useState<RecipeMeal[]>(initial ? recipeMeals(initial) : ['lunch'])
  const [prep, setPrep] = useState(initial?.prepTimeMinutes ?? 15)
  const [servings, setServings] = useState(initial?.servings ?? 1)
  const [items, setItems] = useState(initial?.ingredients.length ? initial.ingredients : [{ ingredientId: '', amount: 100 }])
  const [macros, setMacros] = useState<MacroInput>(() => toInput(initial, ingredients))
  const [tags, setTags] = useState<DietTag[]>(initial?.tags ?? [])
  const [steps, setSteps] = useState(initial?.steps.join('\n') ?? '')

  const valid = items.filter((i) => i.ingredientId && i.amount > 0)
  const perServing = totalFor(recipeItems({ servings, ingredients: valid } as Recipe), ingredients)
  const toggleTag = (t: DietTag) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))
  const toggleMeal = (m: RecipeMeal) => setMeals((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || meals.length === 0) return
    const { manual, nutrition } = resolveMacros(macros, perServing)
    onSave({
      ...initial,
      title: title.trim(),
      icon,
      meals,
      meal: undefined,
      prepTimeMinutes: prep,
      servings: Math.max(1, servings),
      ingredients: valid,
      steps: steps.split('\n').map((s) => s.trim()).filter(Boolean),
      tags,
      nutrition: manual ? nutrition : undefined,
    })
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 p-3 ring-1 ring-emerald-200 dark:ring-emerald-800">
      <h3 className="text-sm font-semibold">{initial ? `עריכת מתכון: ${initial.title}` : 'מתכון חדש'}</h3>
      <IconPicker value={icon} onChange={setIcon} />
      <div className="flex flex-wrap items-end gap-2">
        <label className={`${LABEL} flex-1`}>
          שם המתכון
          <input required value={title} onChange={(e) => setTitle(e.target.value)} className={`${INPUT} min-w-40`} />
        </label>
        <label className={LABEL}>
          זמן הכנה (דק')
          <input type="number" min={0} value={prep} onChange={(e) => setPrep(Number(e.target.value))} className={`${INPUT} w-20`} />
        </label>
        <label className={LABEL}>
          מנות
          <input type="number" min={1} value={servings} onChange={(e) => setServings(Number(e.target.value))} className={`${INPUT} w-16`} />
        </label>
      </div>

      <fieldset className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
        <legend className="sr-only">ארוחות</legend>
        מתאים ל:
        {(Object.keys(RECIPE_MEAL_LABELS) as RecipeMeal[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={meals.includes(m)}
            onClick={() => toggleMeal(m)}
            className={`rounded-full px-2.5 py-1 ring-1 ${meals.includes(m) ? 'bg-emerald-600 text-white ring-emerald-600' : 'bg-white dark:bg-slate-900 ring-slate-300 dark:ring-slate-600'}`}
          >
            {RECIPE_MEAL_LABELS[m]}
          </button>
        ))}
        {meals.length === 0 && <span className="text-rose-600 dark:text-rose-400">בחרו לפחות ארוחה אחת</span>}
      </fieldset>

      <RecipeItemsInput items={items} onChange={setItems} ingredients={ingredients} />
      <MacroInputs value={macros} onChange={setMacros} auto={perServing} />

      <div className="flex flex-wrap gap-3">
        {(Object.keys(TAG_LABELS) as DietTag[]).map((t) => (
          <label key={t} className="flex items-center gap-1 text-sm">
            <input type="checkbox" checked={tags.includes(t)} onChange={() => toggleTag(t)} />
            {TAG_LABELS[t]}
          </label>
        ))}
      </div>
      <textarea value={steps} onChange={(e) => setSteps(e.target.value)} rows={3} placeholder="אופן ההכנה (שלב בכל שורה, לא חובה)" className={`${INPUT} w-full`} />

      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">
          שמור מתכון
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg px-3 py-1.5 text-sm text-slate-600 dark:text-slate-300 ring-1 ring-slate-300 dark:ring-slate-600">
          ביטול
        </button>
      </div>
    </form>
  )
}
