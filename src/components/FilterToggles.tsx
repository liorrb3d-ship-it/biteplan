import { TAG_LABELS, type ActiveFilters, type DietTag } from '../types'

interface Props {
  filters: ActiveFilters
  onChange: (f: ActiveFilters) => void
}

export default function FilterToggles({ filters, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="סינון תזונתי">
      {(Object.keys(TAG_LABELS) as DietTag[]).map((tag) => {
        const on = filters[tag]
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={on}
            onClick={() => onChange({ ...filters, [tag]: !on })}
            className={`rounded-full px-3 py-1 text-sm font-medium ring-1 transition ${
              on
                ? 'bg-sky-600 text-white ring-sky-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 ring-slate-300 dark:ring-slate-600 hover:bg-slate-50 dark:hover:bg-slate-950'
            }`}
          >
            {TAG_LABELS[tag]}
          </button>
        )
      })}
    </div>
  )
}
