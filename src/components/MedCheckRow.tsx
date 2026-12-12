import { Check } from 'lucide-react'
import type { MedItem } from '../utils/meds'
import IconBadge from './IconBadge'

interface Props {
  item: MedItem
  taken: boolean
  onToggle: () => void
}

/** One item on the daily checklist: the whole row is a toggle between "נלקח" and not taken. */
export default function MedCheckRow({ item, taken, onToggle }: Props) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={taken}
      onClick={onToggle}
      className={`flex w-full items-center gap-3 rounded-2xl p-3 text-start ring-1 transition-colors active:scale-[0.99] ${
        taken
          ? 'bg-emerald-50 ring-emerald-300 dark:bg-emerald-950/40 dark:ring-emerald-800'
          : 'bg-white ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:ring-slate-700 dark:hover:bg-slate-800'
      }`}
    >
      <IconBadge icon={item.icon} size="md" />
      <span className="min-w-0 flex-1">
        <span className={`block truncate font-semibold ${taken ? 'text-emerald-800 dark:text-emerald-300' : ''}`}>{item.name}</span>
        {item.dose && <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{item.dose}</span>}
      </span>
      <span className={`text-xs font-medium ${taken ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}`}>{taken ? 'נלקח' : 'לא נלקח'}</span>
      <span
        aria-hidden
        className={`flex size-8 shrink-0 items-center justify-center rounded-lg border-2 ${
          taken ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300 dark:border-slate-600'
        }`}
      >
        {taken && <Check className="size-5" strokeWidth={3} />}
      </span>
    </button>
  )
}
