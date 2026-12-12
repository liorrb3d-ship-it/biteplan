/** Daily counters for drinks and smoking. Kept only in this device's localStorage (and backups). */
export type DrinkKey = 'water' | 'coffee' | 'tea'
export type SmokeKey = 'cigarettes' | 'weed'
export type DailyCounts<K extends string> = Partial<Record<K, number>>
export type DailyLog<K extends string> = Record<string, DailyCounts<K>>

export interface CounterDef<K extends string> {
  key: K
  label: string
  /** Themed icon key. */
  icon: string
  /** Bar color (Tailwind fill/bg classes are picked from this in the components). */
  color: 'sky' | 'amber' | 'emerald' | 'slate' | 'lime'
}

export const DRINKS: CounterDef<DrinkKey>[] = [
  { key: 'water', label: 'מים', icon: 'water', color: 'sky' },
  { key: 'coffee', label: 'קפה', icon: 'coffee', color: 'amber' },
  { key: 'tea', label: 'תה', icon: 'tea', color: 'emerald' },
]

export const SMOKES: CounterDef<SmokeKey>[] = [
  { key: 'cigarettes', label: 'סיגריות', icon: 'cigarette', color: 'slate' },
  { key: 'weed', label: 'וויד', icon: 'cannabis', color: 'lime' },
]

export type DrinkGoals = Record<DrinkKey, number>
export const DEFAULT_DRINK_GOALS: DrinkGoals = { water: 8, coffee: 2, tea: 2 }

export const DRINKS_KEY = 'biteplan.drinks'
export const SMOKING_KEY = 'biteplan.smoking'
export const DRINK_GOALS_KEY = 'biteplan.drinkGoals'

/** Highest count a day can hold (typed or tapped). */
export const MAX_COUNT = 99

/** Items counted in halves (0.5 steps); everything else is whole numbers. */
export const HALF_KEYS: ReadonlySet<string> = new Set<SmokeKey>(['weed'])
export const stepOf = (key: string) => (HALF_KEYS.has(key) ? 0.5 : 1)

/** Snaps to the item's step: halves round to the nearest 0.5 (exact in binary, so sums never drift), others floor. */
export const snap = (key: string, v: number) => (HALF_KEYS.has(key) ? Math.round(v * 2) / 2 : Math.floor(v))

/** A safe count (bad imported values read as 0). Old whole-number weed counts read unchanged. */
export const countOf = <K extends string>(log: DailyLog<K>, date: string, key: K) => {
  const v = log?.[date]?.[key]
  return typeof v === 'number' && Number.isFinite(v) && v > 0 ? snap(key, v) : 0
}

/** Daily smoking limits (a ceiling, not a goal). */
export type SmokeLimits = Record<SmokeKey, number>
export const DEFAULT_SMOKE_LIMITS: SmokeLimits = { cigarettes: 10, weed: 1 }
export const SMOKE_LIMITS_KEY = 'biteplan.smokeLimits'

export const limitOf = (limits: Partial<SmokeLimits> | undefined, key: SmokeKey) => {
  const v = limits?.[key]
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.min(MAX_COUNT, snap(key, v)) : DEFAULT_SMOKE_LIMITS[key]
}

/** Cup size in ml per drink. */
export type CupSizes = Record<DrinkKey, number>
export const DEFAULT_CUP_SIZES: CupSizes = { water: 250, coffee: 200, tea: 250 }
export const CUP_SIZES_KEY = 'biteplan.cupSizes'
export const MAX_CUP_ML = 2000

export const cupOf = (cups: Partial<CupSizes> | undefined, key: DrinkKey) => {
  const v = cups?.[key]
  return typeof v === 'number' && Number.isFinite(v) && v >= 1 ? Math.min(MAX_CUP_ML, Math.round(v)) : DEFAULT_CUP_SIZES[key]
}

/** "750 מ״ל" under a liter, "1 ליטר" / "1.25 ליטר" from a liter up. */
export const formatVolume = (ml: number) => {
  const n = Math.round(ml)
  return n < 1000 ? `${n.toLocaleString('he-IL')} מ"ל` : `${Number((n / 1000).toFixed(2))} ליטר`
}

/** Goal for a drink, falling back to the default for missing or bad values. */
export const goalOf = (goals: Partial<DrinkGoals> | undefined, key: DrinkKey) => {
  const v = goals?.[key]
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : DEFAULT_DRINK_GOALS[key]
}

/** Mean of daily values (days without entries are passed in as 0). */
export const average = (values: number[]) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0)

/** Up to one decimal, no trailing zero: 0.5, 1, 1.5, 2. */
export const fmt1 = (n: number) => (Math.round(n * 10) / 10).toString()

/** Tailwind classes per color (listed in full so Tailwind keeps them). */
export const BAR_BG: Record<CounterDef<string>['color'], string> = {
  sky: 'bg-sky-500',
  amber: 'bg-amber-500',
  emerald: 'bg-emerald-500',
  slate: 'bg-slate-500 dark:bg-slate-400',
  lime: 'bg-lime-600 dark:bg-lime-500',
}
export const BAR_FILL: Record<CounterDef<string>['color'], string> = {
  sky: 'fill-sky-500',
  amber: 'fill-amber-500',
  emerald: 'fill-emerald-500',
  slate: 'fill-slate-500 dark:fill-slate-400',
  lime: 'fill-lime-600 dark:fill-lime-500',
}
