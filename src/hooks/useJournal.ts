import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { cleanEntry, JOURNAL_KEY, readJournal, type JournalEntry } from '../utils/journal'

/** Daily journal entries (biteplan.journal), saved on every change. Empty days are removed. */
export function useJournal() {
  const [raw, setRaw] = useLocalStorage<unknown>(JOURNAL_KEY, {})
  const journal = readJournal(raw)
  const update = useCallback(
    (date: string, fn: (e: JournalEntry) => JournalEntry) =>
      setRaw((prev: unknown) => {
        const all = readJournal(prev)
        const next = cleanEntry(fn(all[date] ?? {}))
        if (next) all[date] = next
        else delete all[date]
        return all
      }),
    [setRaw],
  )
  const get = (date: string): JournalEntry => journal[date] ?? {}
  return { journal, get, update }
}
