import { MED_LOG_KEY, MEDS_KEY, newMedId, readLog, readMeds, type MedItem, type MedLog } from '../utils/meds'
import { useLocalStorage } from './useLocalStorage'

export type MedDraft = Pick<MedItem, 'name' | 'dose' | 'time' | 'icon'>

/** Medications & supplements list plus the daily "taken" log, both in localStorage. */
export function useMeds(today: string) {
  const [rawMeds, setMeds] = useLocalStorage<MedItem[]>(MEDS_KEY, [])
  const [rawLog, setLog] = useLocalStorage<MedLog>(MED_LOG_KEY, {})
  const meds = readMeds(rawMeds, today)
  const log = readLog(rawLog)

  /** New items start on the day being viewed (or today), so a past day can be filled in. */
  const add = (draft: MedDraft, from: string) =>
    setMeds((prev) => [...readMeds(prev, today), { ...draft, id: newMedId(), since: from < today ? from : today }])

  /** Edits keep the id, so past logs follow the new name. */
  const update = (id: string, draft: MedDraft) =>
    setMeds((prev) => readMeds(prev, today).map((m) => (m.id === id ? { ...m, ...draft } : m)))

  /**
   * Delete = leave the list from today on; past days keep the item (shown by name in history).
   * An item that was never marked taken and was added today is removed outright.
   */
  const remove = (id: string) => {
    const used = Object.values(readLog(rawLog)).some((ids) => ids.includes(id))
    setMeds((prev) =>
      readMeds(prev, today).flatMap((m) => {
        if (m.id !== id) return [m]
        if (!used && m.since >= today) return []
        return [{ ...m, archivedOn: today }]
      }),
    )
  }

  const toggle = (date: string, id: string) =>
    setLog((prev) => {
      const safe = readLog(prev)
      const day = safe[date] ?? []
      const nextDay = day.includes(id) ? day.filter((x) => x !== id) : [...day, id]
      const next = { ...safe, [date]: nextDay }
      if (!nextDay.length) delete next[date]
      return next
    })

  return { meds, log, add, update, remove, toggle }
}
