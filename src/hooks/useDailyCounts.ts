import { countOf, MAX_COUNT, snap, type DailyLog } from '../utils/trackers'
import { useLocalStorage } from './useLocalStorage'

/** Per-date counters (drinks or smoking) stored under one localStorage key, keyed YYYY-MM-DD. */
export function useDailyCounts<K extends string>(storageKey: string) {
  const [raw, setLog] = useLocalStorage<DailyLog<K>>(storageKey, {})
  const log: DailyLog<K> = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}

  const get = (date: string, key: K) => countOf(log, date, key)

  /** Adds `delta` (never below 0); days that drop back to all zeros are removed. */
  const bump = (date: string, key: K, delta: number) => update(date, key, (cur) => cur + delta)

  /** Sets an exact count (typed in); non-numbers are ignored, values clamp to 0..MAX_COUNT (whole numbers, or 0.5 steps for half items). */
  const set = (date: string, key: K, value: number) => {
    if (Number.isFinite(value)) update(date, key, () => Math.min(MAX_COUNT, value))
  }

  const update = (date: string, key: K, calc: (cur: number) => number) =>
    setLog((prev) => {
      const safe = prev && typeof prev === 'object' && !Array.isArray(prev) ? prev : {}
      const value = Math.min(MAX_COUNT, Math.max(0, snap(key, calc(countOf(safe, date, key)))))
      const day = { ...safe[date], [key]: value }
      const next = { ...safe, [date]: day }
      if (Object.values(day).every((v) => !v)) delete next[date]
      return next
    })

  return { log, get, bump, set }
}
