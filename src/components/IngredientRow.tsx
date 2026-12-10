import { Pin, Trash2 } from 'lucide-react'
import { TAG_LABELS, type Ingredient } from '../types'
import { nutritionFor } from '../utils/calculations'
import { isCounted } from '../utils/units'

interface Props {
  item: Ingredient
  onToggleStock: () => void
  onToggleStaple: () => void
  onRemove?: () => void
}

export default function IngredientRow({ item, onToggleStock, onToggleStaple, onRemove }: Props) {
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
        <span className="font-medium">{item.nameHe}</span>
      </label>
      <span className="text-xs text-slate-500">
        {counted ? 'ל' : 'ל-'}{per}: {p.protein} ג' חלבון · {p.calories} קק"ל
      </span>
      <div className="flex gap-1">
        {item.tags.map((t) => (
          <span key={t} className="rounded-full bg-sky-50 px-2 py-0.5 text-xs text-sky-700">
            {TAG_LABELS[t]}
          </span>
        ))}
      </div>
      <div className="ms-auto flex items-center gap-1">
        <button
          type="button"
          onClick={onToggleStaple}
          aria-pressed={item.isStaple}
          title={item.isStaple ? 'מצרך קבוע' : 'סמן כמצרך קבוע'}
          className={`rounded-lg p-1.5 ${item.isStaple ? 'text-amber-600' : 'text-slate-300 hover:text-slate-500'}`}
        >
          <Pin className="size-4" />
        </button>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            title="מחק"
            className="rounded-lg p-1.5 text-slate-400 hover:text-red-600"
          >
            <Trash2 className="size-4" />
          </button>
        )}
      </div>
    </li>
  )
}
