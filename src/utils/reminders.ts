import { MEAL_LABELS, MEAL_SLOTS, type MealType } from '../types'

export const REMINDERS_KEY = 'biteplan.reminders'
/** Device-only list of "date:id" reminders already shown in the app (not backed up). */
export const REMINDERS_SENT_KEY = 'biteplan.remindersSent'

export type ReminderKind = 'meds' | 'drinks' | 'meals'

export interface ReminderConfig {
  meds: { on: boolean; times: string[] }
  drinks: { on: boolean; times: string[] }
  /** One time per slot; '' = no reminder for that meal. */
  meals: { on: boolean; times: Record<MealType, string> }
  /** In-app browser notifications while the app is open. */
  inApp: boolean
}

export const DEFAULT_REMINDERS: ReminderConfig = {
  meds: { on: true, times: ['08:00', '20:00'] },
  drinks: { on: true, times: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00', '21:00'] },
  meals: { on: true, times: { breakfast: '08:00', morningSnack: '10:30', lunch: '13:00', afternoonSnack: '16:30', dinner: '19:30' } },
  inApp: false,
}

export const KIND_LABELS: Record<ReminderKind, string> = {
  meds: '💊 תרופות ותוספים',
  drinks: '💧 שתייה',
  meals: '🍽️ ארוחות',
}

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/
export const isTime = (t: unknown): t is string => typeof t === 'string' && TIME_RE.test(t)

/** Any stored value (older or hand-edited) as a full config. */
export function readReminders(raw: unknown): ReminderConfig {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<ReminderConfig>
  const list = (v: { times?: unknown } | undefined, d: string[]) =>
    Array.isArray(v?.times) ? [...new Set(v.times.filter(isTime))].sort() : d
  const mealTimes = { ...DEFAULT_REMINDERS.meals.times }
  for (const s of MEAL_SLOTS) {
    const t = r.meals?.times?.[s]
    if (t === '' || isTime(t)) mealTimes[s] = t
  }
  return {
    meds: { on: r.meds?.on ?? true, times: list(r.meds, DEFAULT_REMINDERS.meds.times) },
    drinks: { on: r.drinks?.on ?? true, times: list(r.drinks, DEFAULT_REMINDERS.drinks.times) },
    meals: { on: r.meals?.on ?? true, times: mealTimes },
    inApp: r.inApp === true,
  }
}

/** One daily reminder. `slot` is set for meal reminders. */
export interface ReminderEvent {
  id: string
  kind: ReminderKind
  time: string
  title: string
  body: string
  slot?: MealType
}

/** Every enabled daily reminder, sorted by time. `medNames` fills the medication text. */
export function reminderEvents(c: ReminderConfig, medNames: string[] = []): ReminderEvent[] {
  const out: ReminderEvent[] = []
  if (c.meds.on)
    for (const time of c.meds.times)
      out.push({
        id: `meds-${time.replace(':', '')}`,
        kind: 'meds',
        time,
        title: '💊 תזכורת: תרופות ותוספים',
        body: medNames.length ? `הגיע הזמן לקחת: ${medNames.join(', ')}` : 'הגיע הזמן לקחת תרופות ותוספים',
      })
  if (c.drinks.on)
    for (const time of c.drinks.times)
      out.push({ id: `drinks-${time.replace(':', '')}`, kind: 'drinks', time, title: '💧 תזכורת: שתייה', body: 'זמן לכוס מים 💧' })
  if (c.meals.on)
    for (const slot of MEAL_SLOTS) {
      const time = c.meals.times[slot]
      if (time)
        out.push({ id: `meal-${slot}`, kind: 'meals', slot, time, title: `🍽️ ${MEAL_LABELS[slot]}`, body: 'פתחו את BitePlan לראות מה מתוכנן' })
    }
  return out.sort((a, b) => a.time.localeCompare(b.time))
}
