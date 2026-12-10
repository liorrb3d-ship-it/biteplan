import { useState, type FormEvent } from 'react'
import type { IngredientEdit } from '../hooks/useIngredients'
import { TAG_LABELS, type DietTag, type Ingredient } from '../types'
import { ingredientIcon } from '../utils/icons'
import IconPicker from './IconPicker'

const MACROS = [
  ['protein', 'חלבון'],
  ['carbs', 'פחמימות'],
  ['calories', 'קק"ל'],
  ['fat', 'שומן'],
] as const

type MacroKey = (typeof MACROS)[number][0]

interface Props {
  item: Ingredient
  onSave: (edit: IngredientEdit) => void
  onCancel: () => void
}

const INPUT = 'rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800'
const LABEL = 'flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300'

/** Inline editor for an ingredient: name, serving unit, macros per 100 and diet tags. The id stays the same. */
export default function IngredientEditForm({ item, onSave, onCancel }: Props) {
  const [name, setName] = useState(item.nameHe)
  const [icon, setIcon] = useState(ingredientIcon(item))
  const [unitName, setUnitName] = useState(item.unit?.nameHe ?? '')
  const [unitAmount, setUnitAmount] = useState(item.unit ? String(item.unit.amount) : '')
  const [macros, setMacros] = useState<Record<MacroKey, string>>(() => ({
    protein: String(item.per100.protein),
    carbs: String(item.per100.carbs),
    calories: String(item.per100.calories),
    fat: String(item.per100.fat),
  }))
  const [tags, setTags] = useState<DietTag[]>(item.tags)
  const measure = item.basis === 'ml' ? 'מ"ל' : "ג'"

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    const amount = Number(unitAmount)
    const num = (k: MacroKey) => Math.max(0, Number(macros[k]) || 0)
    onSave({
      nameHe: name.trim(),
      icon,
      unit: unitName.trim() && amount > 0 ? { ...item.unit, nameHe: unitName.trim(), amount } : item.countOnly ? item.unit : undefined,
      per100: { ...item.per100, protein: num('protein'), carbs: num('carbs'), calories: num('calories'), fat: num('fat') },
      tags,
    })
  }
  const toggleTag = (t: DietTag) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))

  return (
    <form onSubmit={submit} className="space-y-2 bg-emerald-50/60 p-3 dark:bg-emerald-950/30" aria-label={`עריכת ${item.nameHe}`}>
      <IconPicker value={icon} onChange={setIcon} />
      <div className="flex flex-wrap items-end gap-2">
        <label className={`${LABEL} flex-1`}>
          שם המצרך
          <input required value={name} onChange={(e) => setName(e.target.value)} className={`${INPUT} min-w-36`} />
        </label>
        <label className={LABEL}>
          יחידת הגשה
          <input value={unitName} onChange={(e) => setUnitName(e.target.value)} placeholder="למשל: כוס" className={`${INPUT} w-28`} />
        </label>
        <label className={LABEL}>
          {measure} ביחידה
          <input type="number" min={0} step="0.1" value={unitAmount} onChange={(e) => setUnitAmount(e.target.value)} className={`${INPUT} w-20`} />
        </label>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        {MACROS.map(([k, label]) => (
          <label key={k} className={LABEL}>
            {label} ל-100 {measure}
            <input
              type="number"
              min={0}
              step="0.1"
              value={macros[k]}
              onChange={(e) => setMacros((m) => ({ ...m, [k]: e.target.value }))}
              className={`${INPUT} w-20`}
            />
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {(Object.keys(TAG_LABELS) as DietTag[]).map((t) => (
          <label key={t} className="flex items-center gap-1 text-sm">
            <input type="checkbox" checked={tags.includes(t)} onChange={() => toggleTag(t)} />
            {TAG_LABELS[t]}
          </label>
        ))}
        <span className="ms-auto flex gap-2">
          <button type="submit" className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">
            שמור
          </button>
          <button type="button" onClick={onCancel} className="rounded-lg px-3 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 dark:text-slate-300 dark:ring-slate-600">
            ביטול
          </button>
        </span>
      </div>
    </form>
  )
}
