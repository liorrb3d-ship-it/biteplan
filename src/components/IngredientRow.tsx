import { Pencil, Pin, RotateCcw, Trash2 } from 'lucide-react'
import { TAG_LABELS, type Ingredient } from '../types'
import { nutritionFor } from '../utils/calculations'
import { ingredientIcon } from '../utils/icons'
import { isCounted } from '../utils/units'
import IconBadge from './IconBadge'

interface Props {
  item: Ingredient
  onToggleStock: () => void
  onToggleStaple: () => void
  onEdit: () => void
  /** Restores an edited built-in ingredient. */
  onReset?: () => void
  onRemove?: () => void
}

export default function IngredientRow({ item, onToggleStock, onToggleStaple, onEdit, onReset, onRemove }: Props) {
  // Counted ingredients (eggs) show values per unit, e.g. "לביצה אחת".
  const counted = isCounted(item)
  const p = counted ? nutritionFor(item, item.unit.amount) : item.per100
  const per = counted ? `${item.unit.nameHe} אחת` : item.basis === 'ml' ? '100 מ"ל' : '100 ג\''
  return (
    <li
      className={`flex flex-wrap items-center gap-3 px-3 py-2 ${item.inStock ? '' : 'opacity-50'}`}
    >
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={item.inStock}
          onChange={onToggleStock}
          className="size-4 accent-emerald-600"
          aria-label={`${item.nameHe} במלאי`}
        />
        <span className="font-medium">
          <IconBadge icon={ingredientIcon(item)} size="sm" className="me-1.5 align-middle" />
          {item.nameHe}
        </span>
      </label>
      {item.edited && <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-2 text-xs text-amber-800 dark:text-amber-200">נערך</span>}
      <span className="text-xs text-slate-500 dark:text-slate-400">
        {counted ? 'ל' : 'ל-'}{per}: {p.protein} ג' חלבון · {p.calories} קק"ל
      </span>
      <div className="flex gap-1">
        {item.tags.map((t) => (
          <span key={t} className="rounded-full bg-sky-50 dark:bg-sky-950/50 px-2 py-0.5 text-xs text-sky-700 dark:text-sky-300">
            {TAG_LABELS[t]}
          </span>
        ))}
      </div>
      <div className="ms-auto flex items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300 ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-slate-50 dark:hover:bg-slate-950"
        >
          <Pencil className="size-3.5" /> ערוך
        </button>
        {onReset && (
          <button type="button" onClick={onReset} title="שחזר לערכים המקוריים" className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400">
            <RotateCcw className="size-4" />
          </button>
        )}
        <button
          type="button"
          onClick={onToggleStaple}
          aria-pressed={item.isStaple}
          title={item.isStaple ? 'מצרך קבוע' : 'סמן כמצרך קבוע'}
          className={`rounded-lg p-1.5 ${item.isStaple ? 'text-amber-600 dark:text-amber-400' : 'text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400'}`}
        >
          <Pin className="size-4" />
        </button>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            title="מחק"
            className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400"
          >
            <Trash2 className="size-4" />
          </button>
        )}
      </div>
    </li>
  )
}
