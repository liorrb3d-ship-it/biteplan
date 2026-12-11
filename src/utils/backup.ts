import { migratePlans } from './planMigration'
import { todayISO } from './dates'

const PREFIX = 'biteplan.'
/** Device-only state that should not travel between devices. */
const SKIP = new Set(['biteplan.remindersSent', 'biteplan.tab', 'biteplan.plannerView'])
const PLANS = 'biteplan.plans'

export interface Backup {
  app: 'biteplan'
  version: 2
  exportedAt: string
  data: Record<string, unknown>
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Every biteplan.* key: profile/targets, custom + edited recipes and ingredients (with icons), plans (meal history), drinks, smoking, drink goals, cup sizes, smoking limits, medications + intake log, daily journal (weight, ratings, notes), reminder times, filters. Eaten ("היה טעים") marks live inside plans. */
export function collectBackup(): Backup {
  const data: Record<string, unknown> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (!key?.startsWith(PREFIX) || SKIP.has(key)) continue
    try {
      data[key] = JSON.parse(localStorage.getItem(key) ?? 'null')
    } catch {
      // Unreadable value: leave it out.
    }
  }
  if (data[PLANS]) data[PLANS] = migratePlans(data[PLANS], todayISO())
  return { app: 'biteplan', version: 2, exportedAt: new Date().toISOString(), data }
}

/** Saves the backup as biteplan-backup-YYYY-MM-DD.json. */
export function downloadBackup() {
  const blob = new Blob([JSON.stringify(collectBackup(), null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = Object.assign(document.createElement('a'), { href: url, download: `biteplan-backup-${todayISO()}.json` })
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Old exports may hold raw localStorage strings; parse them when they are JSON. */
const unwrap = (v: unknown) => {
  if (typeof v !== 'string') return v
  try {
    return JSON.parse(v)
  } catch {
    return v
  }
}

/**
 * Reads any BitePlan backup: the current {app, version, data} file, older {data} files,
 * or a flat object of keys (with or without the "biteplan." prefix). Returns null if nothing usable.
 */
export function parseBackup(text: string): { data: Record<string, unknown>; exportedAt?: string } | null {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    return null
  }
  if (!isObj(raw)) return null
  const source = [raw.data, raw.storage, raw.keys].find(isObj) ?? raw
  const entries = Object.entries(source)
  const data: Record<string, unknown> = {}
  for (const [k, v] of entries) {
    const key = k.startsWith(PREFIX) ? k : PREFIX + k
    if (SKIP.has(key) || ['biteplan.app', 'biteplan.version', 'biteplan.exportedAt'].includes(key)) continue
    data[key] = unwrap(v)
  }
  if (data[PLANS] !== undefined) data[PLANS] = migratePlans(data[PLANS], todayISO())
  const known = ['profile', 'plans', 'customRecipes', 'customIngredients', 'ingredientOverrides', 'drinks', 'smoking', 'drinkGoals', 'smokeLimits', 'cupSizes', 'meds', 'medLog', 'reminders', 'journal'].some((k) => PREFIX + k in data)
  return known ? { data, exportedAt: typeof raw.exportedAt === 'string' ? raw.exportedAt : undefined } : null
}

/** Writes the backup's keys and tells the open hooks to re-read them (no reload needed). */
export function applyBackup(data: Record<string, unknown>) {
  for (const [key, value] of Object.entries(data)) {
    localStorage.setItem(key, JSON.stringify(value))
    window.dispatchEvent(new StorageEvent('storage', { key }))
  }
}
