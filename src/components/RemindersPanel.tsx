import { Bell, CalendarPlus, X } from 'lucide-react'
import type { useReminders } from '../hooks/useReminders'
import { activeMedNames } from '../hooks/useReminders'
import { MEAL_LABELS, MEAL_SLOTS } from '../types'
import { buildIcs, downloadIcs } from '../utils/ics'
import { KIND_LABELS, reminderEvents } from '../utils/reminders'
import ReminderSection from './ReminderSection'
import ReminderTimeList from './ReminderTimeList'

type Props = ReturnType<typeof useReminders> & { onClose: () => void; onSaved: () => void }

const PERM_TEXT = {
  denied: 'ההתראות חסומות בדפדפן. אפשרו אותן בהגדרות האתר.',
  unsupported: 'הדפדפן הזה לא תומך בהתראות.',
  default: 'נבקש אישור להתראות כשתפעילו.',
  granted: '',
}

/** "תזכורות" modal: daily times for meds, drinks and meals; .ics export for the phone calendar; optional in-app notifications. */
export default function RemindersPanel({ config, update, perm, setInApp, onClose, onSaved }: Props) {
  const events = reminderEvents(config, activeMedNames())
  const exportIcs = () => {
    downloadIcs(buildIcs(events))
    onSaved()
  }
  const input = 'min-h-9 w-full rounded-lg border border-slate-300 bg-white px-2 text-sm dark:border-slate-600 dark:bg-slate-900'

  return (
    <div role="dialog" aria-modal="true" aria-label="תזכורות" className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4 dark:bg-black/60" onClick={onClose}>
      <div className="flex max-h-[92dvh] w-full max-w-lg flex-col rounded-t-2xl bg-white shadow-xl sm:rounded-2xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center gap-2 border-b border-slate-200 p-3 dark:border-slate-700">
          <h2 className="text-lg font-bold">⏰ תזכורות</h2>
          <button type="button" onClick={onClose} className="ms-auto flex size-9 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="סגור">
            <X className="size-5" />
          </button>
        </header>
        <div className="space-y-3 overflow-y-auto p-3">
          <ReminderSection title={KIND_LABELS.meds} on={config.meds.on} onToggle={(on) => update((c) => ({ ...c, meds: { ...c.meds, on } }))}>
            <ReminderTimeList label={KIND_LABELS.meds} times={config.meds.times} onChange={(times) => update((c) => ({ ...c, meds: { ...c.meds, times } }))} />
          </ReminderSection>
          <ReminderSection title={KIND_LABELS.drinks} on={config.drinks.on} onToggle={(on) => update((c) => ({ ...c, drinks: { ...c.drinks, on } }))}>
            <ReminderTimeList label={KIND_LABELS.drinks} times={config.drinks.times} onChange={(times) => update((c) => ({ ...c, drinks: { ...c.drinks, times } }))} />
          </ReminderSection>
          <ReminderSection title={KIND_LABELS.meals} on={config.meals.on} onToggle={(on) => update((c) => ({ ...c, meals: { ...c.meals, on } }))}>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {MEAL_SLOTS.map((slot) => (
                <label key={slot} className="flex flex-col gap-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {MEAL_LABELS[slot]}
                  <input
                    type="time"
                    value={config.meals.times[slot]}
                    onChange={(e) => update((c) => ({ ...c, meals: { ...c.meals, times: { ...c.meals.times, [slot]: e.target.value } } }))}
                    className={input}
                  />
                </label>
              ))}
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">מחקו שעה כדי לוותר על תזכורת לארוחה.</p>
          </ReminderSection>

          <section className="space-y-2 rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/40">
            <button
              type="button"
              onClick={exportIcs}
              disabled={!events.length}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 font-semibold text-white hover:bg-emerald-800 disabled:opacity-40"
            >
              <CalendarPlus className="size-5" aria-hidden /> הוסף ליומן הטלפון (.ics)
            </button>
            <p className="text-xs text-emerald-900 dark:text-emerald-200">
              {events.length} תזכורות יומיות עם התראה בזמן. מומלץ: היומן מתריע גם כשהאפליקציה סגורה. אחרי שינוי שעות, מחקו את האירועים הישנים ביומן וייבאו מחדש.
            </p>
            <details className="text-xs text-slate-600 dark:text-slate-300">
              <summary className="cursor-pointer font-medium">איך מוסיפים?</summary>
              <ul className="mt-1 list-disc space-y-0.5 ps-4">
                <li>אייפון: פתחו את הקובץ שהורד ובחרו "הוסף הכל". אם לא קורה כלום מהאפליקציה המותקנת, פתחו את האתר בספארי.</li>
                <li>אנדרואיד / Google Calendar: ייבאו את הקובץ ב-calendar.google.com ← הגדרות ← ייבוא. גוגל לא שומר את ההתראה מהקובץ, אז הגדירו התראה "בזמן האירוע" ליומן שבחרתם.</li>
              </ul>
            </details>
          </section>

          <section className="space-y-1 rounded-xl p-3 ring-1 ring-slate-200 dark:ring-slate-700">
            <label className="flex cursor-pointer items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold"><Bell className="size-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} aria-hidden /> התראות בתוך האפליקציה</span>
              <input type="checkbox" checked={config.inApp} disabled={perm === 'unsupported'} onChange={(e) => setInApp(e.target.checked)} className="size-5 accent-emerald-600" />
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {config.inApp && PERM_TEXT[perm] ? PERM_TEXT[perm] : 'עובד רק כשהאפליקציה פתוחה. לתזכורות אמינות כשהיא סגורה, השתמשו ביומן (.ics).'}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
