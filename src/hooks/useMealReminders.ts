import { useEffect, useState } from 'react'
import { MEAL_LABELS, type DayPlan, type MealType } from '../types'
import { useLocalStorage } from './useLocalStorage'
import { addDaysISO, todayISO } from './usePlans'

export type MealTimes = Record<MealType, string> // "HH:MM"
export const DEFAULT_TIMES: MealTimes = {
  breakfast: '08:00',
  morningSnack: '10:30',
  lunch: '13:00',
  afternoonSnack: '16:30',
  dinner: '19:30',
}
const LEAD_MS = 60 * 60 * 1000 // remind 1 hour before
const SENT_KEY = 'biteplan.remindersSent'

export type PermissionState = NotificationPermission | 'unsupported'
const permission = (): PermissionState => ('Notification' in window ? Notification.permission : 'unsupported')

/** Shows a notification; uses the service worker when present (required on Android). */
export async function notify(title: string, body: string) {
  const reg = await navigator.serviceWorker?.getRegistration().catch(() => undefined)
  if (reg) return reg.showNotification(title, { body, icon: 'icons/icon-192.png', lang: 'he', dir: 'rtl' })
  new Notification(title, { body, icon: 'icons/icon-192.png', lang: 'he', dir: 'rtl' })
}

const mealDate = (date: string, time: string) => {
  const [y, m, d] = date.split('-').map(Number)
  const [h, min] = time.split(':').map(Number)
  return new Date(y, m - 1, d, h, min)
}

/** Meal times per slot and a "notify 1 hour before" toggle. Checks every 30 s while the app is open. */
export function useMealReminders(getDay: (date: string) => DayPlan) {
  const [times, setTimes] = useLocalStorage<MealTimes>('biteplan.mealTimes', DEFAULT_TIMES)
  const [enabled, setEnabled] = useLocalStorage('biteplan.remindersOn', false)
  const [perm, setPerm] = useState<PermissionState>(permission)

  const toggle = async (on: boolean) => {
    if (on && perm === 'default') setPerm(await Notification.requestPermission().catch(() => permission()))
    setEnabled(on)
  }

  useEffect(() => {
    if (!enabled || perm !== 'granted') return
    const check = () => {
      const now = Date.now()
      const sent: string[] = JSON.parse(localStorage.getItem(SENT_KEY) ?? '[]')
      const today = todayISO()
      for (const date of [today, addDaysISO(today, 1)]) {
        const day = getDay(date)
        for (const slot of Object.keys(times) as MealType[]) {
          const at = mealDate(date, times[slot]).getTime()
          const key = `${date}:${slot}`
          const dishes = day.meals[slot].map((m) => m.title ?? 'ארוחה')
          if (!times[slot] || dishes.length === 0 || sent.includes(key)) continue
          if (now < at - LEAD_MS || now >= at) continue
          notify(`בעוד שעה: ${MEAL_LABELS[slot]} (${times[slot]})`, dishes.join(', ')).catch(() => {})
          sent.push(key)
        }
      }
      // Keep only recent keys.
      localStorage.setItem(SENT_KEY, JSON.stringify(sent.filter((k) => k >= addDaysISO(today, -1))))
    }
    check()
    const id = window.setInterval(check, 30_000)
    return () => window.clearInterval(id)
  }, [enabled, perm, times, getDay])

  const setTime = (slot: MealType, time: string) => setTimes((t) => ({ ...t, [slot]: time }))
  return { times, setTime, enabled, toggle, perm }
}
