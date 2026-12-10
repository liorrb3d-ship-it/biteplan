import { Bell, BellOff } from 'lucide-react'
import { MEAL_LABELS, type MealType } from '../types'
import { notify, type MealTimes, type PermissionState } from '../hooks/useMealReminders'

interface Props {
  times: MealTimes
  onTimeChange: (slot: MealType, time: string) => void
  enabled: boolean
  onToggle: (on: boolean) => void
  perm: PermissionState
}

const STATUS: Partial<Record<PermissionState, string>> = {
  denied: 'ההתראות חסומות בדפדפן. אפשרו אותן בהגדרות האתר.',
  unsupported: 'הדפדפן הזה לא תומך בהתראות.',
  default: 'נבקש אישור להתראות כשתפעילו.',
}

/** Meal time per slot and the "notify 1 hour before" toggle. */
export default function MealReminders({ times, onTimeChange, enabled, onToggle, perm }: Props) {
  const active = enabled && perm === 'granted'
  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 p-3 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
      <div className="flex flex-wrap items-center gap-3">
        {active ? <Bell className="size-5 text-emerald-600 dark:text-emerald-400" aria-hidden /> : <BellOff className="size-5 text-slate-400 dark:text-slate-500" aria-hidden />}
        <h2 className="text-lg font-semibold">שעות ארוחות</h2>
        <label className="ms-auto flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={enabled}
            disabled={perm === 'unsupported'}
            onChange={(e) => onToggle(e.target.checked)}
            className="size-4 accent-emerald-600"
          />
          התראה שעה לפני הארוחה
        </label>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(Object.keys(MEAL_LABELS) as MealType[]).map((slot) => (
          <label key={slot} className="flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
            {MEAL_LABELS[slot]}
            <input
              type="time"
              value={times[slot]}
              onChange={(e) => onTimeChange(slot, e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-600 px-2 py-1 text-sm"
            />
          </label>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {enabled && STATUS[perm] ? STATUS[perm] : 'ההתראה כוללת את שם המנה המתוכננת ונשלחת כשהאפליקציה פתוחה.'}
        {active && (
          <button
            type="button"
            onClick={() => notify('BitePlan', 'כך תיראה תזכורת לארוחה').catch(() => {})}
            className="ms-2 text-emerald-700 dark:text-emerald-400 underline"
          >
            שלח התראת בדיקה
          </button>
        )}
      </p>
    </section>
  )
}
