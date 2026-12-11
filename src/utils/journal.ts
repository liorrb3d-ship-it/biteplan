import { isISODate } from './dates'

export const JOURNAL_KEY = 'biteplan.journal'

export type RatingKey = 'nutrition' | 'stomach' | 'physical' | 'mood'

/** One day's reflection. Every field is optional; empty days are not stored. */
export interface JournalEntry {
  /** kg, one decimal. */
  weight?: number
  /** 1 (bad) .. 5 (great). */
  ratings?: Partial<Record<RatingKey, number>>
  notes?: Partial<Record<RatingKey, string>>
  text?: string
}

export type Journal = Record<string, JournalEntry>

export interface RatingDef {
  key: RatingKey
  label: string
  short: string
  icon: string
  /** Chart color per series (fixed order, light + dark steps). */
  stroke: string
  fill: string
}

export const RATINGS: RatingDef[] = [
  { key: 'nutrition', label: 'איך הייתה התזונה', short: 'תזונה', icon: '🥗', stroke: 'stroke-[#257de0] dark:stroke-[#338ced]', fill: 'fill-[#257de0] dark:fill-[#338ced]' },
  { key: 'stomach', label: 'איך הבטן', short: 'בטן', icon: '🌿', stroke: 'stroke-[#f47230] dark:stroke-[#e76624]', fill: 'fill-[#f47230] dark:fill-[#e76624]' },
  { key: 'physical', label: 'מצב פיזי / אנרגיה', short: 'מצב פיזי', icon: '⚡', stroke: 'stroke-[#00b894] dark:stroke-[#00a888]', fill: 'fill-[#00b894] dark:fill-[#00a888]' },
  { key: 'mood', label: 'תחושה כללית', short: 'תחושה כללית', icon: '💭', stroke: 'stroke-[#f2a600] dark:stroke-[#d28e05]', fill: 'fill-[#f2a600] dark:fill-[#d28e05]' },
]

/** Scale faces and words for 1..5 (index 0 = 1). */
export const SCALE_FACES = ['😖', '😕', '😐', '🙂', '😊']
export const SCALE_WORDS = ['גרוע', 'לא טוב', 'בסדר', 'טוב', 'מצוין']

export const MIN_WEIGHT = 20
export const MAX_WEIGHT = 400

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const validRating = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 5
export const validWeight = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= MIN_WEIGHT && v <= MAX_WEIGHT

/** Keeps only valid, non-empty fields; returns null when nothing is left. */
export function cleanEntry(v: unknown): JournalEntry | null {
  if (!isObj(v)) return null
  const out: JournalEntry = {}
  if (validWeight(v.weight)) out.weight = Math.round(v.weight * 10) / 10
  const ratings: Partial<Record<RatingKey, number>> = {}
  const notes: Partial<Record<RatingKey, string>> = {}
  for (const { key } of RATINGS) {
    const r = isObj(v.ratings) ? v.ratings[key] : undefined
    if (validRating(r)) ratings[key] = r
    const n = isObj(v.notes) ? v.notes[key] : undefined
    if (typeof n === 'string' && n.trim()) notes[key] = n
  }
  if (Object.keys(ratings).length) out.ratings = ratings
  if (Object.keys(notes).length) out.notes = notes
  if (typeof v.text === 'string' && v.text.trim()) out.text = v.text
  return Object.keys(out).length ? out : null
}

/** Reads the stored journal, dropping bad dates and empty days. */
export function readJournal(raw: unknown): Journal {
  if (!isObj(raw)) return {}
  const out: Journal = {}
  for (const [date, v] of Object.entries(raw)) {
    const e = isISODate(date) ? cleanEntry(v) : null
    if (e) out[date] = e
  }
  return out
}

/** "61.5 ק"ג" */
export const formatKg = (kg: number) => `${(Math.round(kg * 10) / 10).toFixed(1)} ק"ג`
