import { useState, type FormEvent } from 'react'
import { SNACK_CATEGORY, SNACK_LABEL, TAG_LABELS, type DietTag, type Ingredient } from '../types'

type NewIngredient = Omit<Ingredient, 'id' | 'isCustom'>

const FIELDS = [
  ['protein', 'חלבון'],
  ['calories', 'קק"ל'],
  ['carbs', 'פחמימות'],
  ['fat', 'שומן'],
] as const

const EMPTY = { name: '', protein: '', calories: '', carbs: '', fat: '' }

export default function AddIngredientForm({ onAdd }: { onAdd: (i: NewIngredient) => void }) {
  const [form, setForm] = useState(EMPTY)
  const [tags, setTags] = useState<DietTag[]>([])
  const [snack, setSnack] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return
    onAdd({
      nameHe: form.name.trim(),
      nameEn: '',
      category: snack ? SNACK_CATEGORY : 'protein',
      basis: 'g',
      per100: {
        protein: Number(form.protein) || 0,
        calories: Number(form.calories) || 0,
        carbs: Number(form.carbs) || 0,
        fat: Number(form.fat) || 0,
        fiber: 0,
      },
      tags,
      isStaple: false,
      inStock: true,
    })
    setForm(EMPTY)
    setTags([])
    setSnack(false)
  }

  const toggleTag = (t: DietTag) =>
    setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))

  const input = 'rounded-lg border border-slate-300 dark:border-slate-600 px-2 py-1 text-sm'
  return (
    <form onSubmit={submit} className="flex flex-wrap items-end gap-2 border-t border-slate-200 dark:border-slate-700 p-3">
      <label className="flex flex-col text-xs text-slate-600 dark:text-slate-300">
        שם המצרך
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={`${input} w-36`}
        />
      </label>
      {FIELDS.map(([key, label]) => (
        <label key={key} className="flex flex-col text-xs text-slate-600 dark:text-slate-300">
          {label} ל-100 ג'
          <input
            type="number"
            min={0}
            step="0.1"
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className={`${input} w-20`}
          />
        </label>
      ))}
      {(Object.keys(TAG_LABELS) as DietTag[]).map((t) => (
        <label key={t} className="flex items-center gap-1 pb-1 text-sm">
          <input type="checkbox" checked={tags.includes(t)} onChange={() => toggleTag(t)} />
          {TAG_LABELS[t]}
        </label>
      ))}
      <label className="flex items-center gap-1 pb-1 text-sm">
        <input type="checkbox" checked={snack} onChange={(e) => setSnack(e.target.checked)} />
        {SNACK_LABEL}
      </label>
      <button
        type="submit"
        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
      >
        הוסף
      </button>
    </form>
  )
}
