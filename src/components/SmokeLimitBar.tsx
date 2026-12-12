import { fmt1 } from '../utils/trackers'
import { Check, TriangleAlert } from 'lucide-react'

interface Props {
  label: string
  count: number
  limit: number
}

/** Today's count against the daily limit: green at or under it, red with a warning once exceeded. */
export default function SmokeLimitBar({ label, count, limit }: Props) {
  const over = count > limit
  const pct = limit > 0 ? Math.min(100, (count / limit) * 100) : count > 0 ? 100 : 0
  const status = over
    ? `חריגה של ${fmt1(count - limit)} מהמגבלה`
    : count === limit
      ? limit === 0
        ? 'ללא עישון'
        : 'בדיוק במגבלה'
      : `נותרו ${fmt1(limit - count)} עד המגבלה`
  return (
    <div className="mt-3">
      <div
        className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={count}
        aria-label={`${label}: ${fmt1(count)} מתוך מגבלה של ${fmt1(limit)}`}
      >
        <div className={`h-full rounded-full transition-all ${over ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${pct}%` }} />
      </div>
      <p className={`mt-1 flex items-center gap-1 text-xs font-medium ${over ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}`} aria-live="polite">
        {over ? <TriangleAlert className="size-3.5" strokeWidth={2} aria-hidden /> : <Check className="size-3.5" strokeWidth={2.25} aria-hidden />}
        {status}
      </p>
    </div>
  )
}
