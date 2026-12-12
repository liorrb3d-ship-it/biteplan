/** Medications & supplements. Private health data: kept only in this device's localStorage (and backups), never shared. */
import { MED_ICON_KEYS } from '../icons/registry'

export type MedTime = 'morning' | 'noon' | 'evening'

export interface MedItem {
  id: string
  name: string
  /** Optional dosage or note, e.g. "1000mg" or "עם האוכל". */
  dose?: string
  time?: MedTime
  icon: string
  /** First day the item is on the daily list (YYYY-MM-DD). */
  since: string
  /** Set when deleted: the item leaves the list from this day on, past days keep it. */
  archivedOn?: string
}

/** Per date, the ids of items marked as taken. */
export type MedLog = Record<string, string[]>

export const MEDS_KEY = 'biteplan.meds'
export const MED_LOG_KEY = 'biteplan.medLog'

export const MED_TIMES: [MedTime, string, string][] = [
  ['morning', 'בוקר', 'sunrise'],
  ['noon', 'צהריים', 'sun'],
  ['evening', 'ערב', 'moon'],
]
export const MED_TIME_LABEL = Object.fromEntries(MED_TIMES.map(([k, l]) => [k, l])) as Record<MedTime, string>

/** Quick-add chips in the add form; a chip hides while an item with that name is on the list. */
export const MED_PRESETS: { name: string; dose: string; icon: string }[] = [
  { name: 'קריאטין', dose: '5 גרם', icon: 'dumbbell' },
  { name: 'מגנזיום', dose: 'טבליה', icon: 'pill' },
]

/** Themed icons offered for meds and supplements. */
export const MED_ICONS = MED_ICON_KEYS

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const str = (v: unknown) => (typeof v === 'string' ? v : '')

/** Cleans a stored or imported list: drops entries without id/name, fills defaults. */
export function readMeds(raw: unknown, today: string): MedItem[] {
  if (!Array.isArray(raw)) return []
  return raw.filter(isObj).flatMap((m) => {
    const id = str(m.id)
    const name = str(m.name).trim()
    if (!id || !name) return []
    const time = MED_TIMES.some(([k]) => k === m.time) ? (m.time as MedTime) : undefined
    const item: MedItem = { id, name, icon: str(m.icon) || 'pill', since: str(m.since) || today }
    if (str(m.dose)) item.dose = str(m.dose)
    if (time) item.time = time
    if (str(m.archivedOn)) item.archivedOn = str(m.archivedOn)
    return [item]
  })
}

export const readLog = (raw: unknown): MedLog =>
  isObj(raw) ? Object.fromEntries(Object.entries(raw).filter(([, v]) => Array.isArray(v)).map(([d, v]) => [d, (v as unknown[]).filter((x): x is string => typeof x === 'string')])) : {}

/** On the list that day: added on or before it and not yet deleted. */
export const activeOn = (m: MedItem, date: string) => m.since <= date && (!m.archivedOn || date < m.archivedOn)

/**
 * The items that count for a date: the ones on the list that day, plus any item marked taken that day
 * (so a log is never lost). Sorted by time of day, then name.
 */
export function scheduledOn(meds: MedItem[], log: MedLog, date: string): MedItem[] {
  const taken = new Set(log[date] ?? [])
  const order = (m: MedItem) => (m.time ? MED_TIMES.findIndex(([k]) => k === m.time) : 3)
  return meds
    .filter((m) => activeOn(m, date) || taken.has(m.id))
    .sort((a, b) => order(a) - order(b) || a.name.localeCompare(b.name, 'he'))
}

/** Taken / scheduled for a date. */
export function adherence(meds: MedItem[], log: MedLog, date: string) {
  const list = scheduledOn(meds, log, date)
  const taken = new Set(log[date] ?? [])
  return { list, taken, done: list.filter((m) => taken.has(m.id)).length, total: list.length }
}

export const newMedId = () => `med-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
