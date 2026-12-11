import { useEffect, useRef, useState } from 'react'
import type { DayPlan } from '../types'
import { addDaysISO, TIME_ZONE, todayISO } from '../utils/dates'
import { activeOn, readMeds, MEDS_KEY } from '../utils/meds'
import { notify, notifyPermission, requestNotifyPermission, type PermissionState } from '../utils/notify'
import { readReminders, reminderEvents, REMINDERS_KEY, REMINDERS_SENT_KEY, type ReminderConfig } from '../utils/reminders'
import { useLocalStorage } from './useLocalStorage'

/** Names of the medications on today's list (read straight from storage). */
export function activeMedNames(today = todayISO()) {
  try {
    return readMeds(JSON.parse(localStorage.getItem(MEDS_KEY) ?? '[]'), today).filter((m) => activeOn(m, today)).map((m) => m.name)
  } catch {
    return []
  }
}

const nowHHMM = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())

const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))

/** Reminder settings (localStorage) plus in-app notifications while the app is open. */
export function useReminders(getDay: (date: string) => DayPlan) {
  const [raw, setRaw] = useLocalStorage<ReminderConfig>(REMINDERS_KEY, readReminders(null))
  const config = readReminders(raw)
  const [perm, setPerm] = useState<PermissionState>(notifyPermission)

  const update = (fn: (c: ReminderConfig) => ReminderConfig) => setRaw((c) => fn(readReminders(c)))
  const setInApp = async (on: boolean) => {
    if (on && notifyPermission() === 'default') setPerm(await requestNotifyPermission())
    else setPerm(notifyPermission())
    update((c) => ({ ...c, inApp: on }))
  }

  const dayRef = useRef(getDay)
  useEffect(() => {
    dayRef.current = getDay
  })
  const active = config.inApp && perm === 'granted'
  const key = JSON.stringify(config)
  useEffect(() => {
    if (!active) return
    const check = () => {
      const today = todayISO()
      const now = minutes(nowHHMM())
      const sent: string[] = JSON.parse(localStorage.getItem(REMINDERS_SENT_KEY) ?? '[]')
      for (const e of reminderEvents(readReminders(JSON.parse(key)), activeMedNames(today))) {
        const id = `${today}:${e.id}`
        const late = now - minutes(e.time)
        if (sent.includes(id) || late < 0 || late > 10) continue
        const dishes = e.slot ? dayRef.current(today).meals[e.slot].map((m) => m.title ?? 'ארוחה') : []
        notify(e.title, dishes.length ? `מתוכנן: ${dishes.join(', ')}` : e.body, e.id).catch(() => {})
        sent.push(id)
      }
      const keep = addDaysISO(today, -1)
      localStorage.setItem(REMINDERS_SENT_KEY, JSON.stringify(sent.filter((k) => k >= keep)))
    }
    check()
    const id = window.setInterval(check, 30_000)
    return () => window.clearInterval(id)
  }, [active, key])

  return { config, update, perm, setInApp }
}
