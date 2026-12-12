import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { DayPlan, Ingredient, UserProfile } from '../types'
import { CATEGORY_ICONS, CATEGORY_LABELS, RANGE_LABELS, rangeDates, type HistoryCategory, type HistoryRange } from '../utils/history'
import { CUP_SIZES_KEY, DEFAULT_CUP_SIZES, DEFAULT_DRINK_GOALS, DEFAULT_SMOKE_LIMITS, DRINK_GOALS_KEY, DRINKS_KEY, SMOKE_LIMITS_KEY, SMOKING_KEY } from '../utils/trackers'
import type { CupSizes, DailyLog, DrinkGoals, SmokeLimits } from '../utils/trackers'
import { JOURNAL_KEY, readJournal } from '../utils/journal'
import { MED_LOG_KEY, MEDS_KEY, adherence, readLog, readMeds } from '../utils/meds'
import { Glyph } from './IconBadge'
import FoodStatsSummary from './FoodStatsSummary'
import HistoryLog from './HistoryLog'
import JournalLog from './JournalLog'
import HistorySeries from './HistorySeries'
import MedsHistoryLog from './MedsHistoryLog'
import MiniBarChart from './MiniBarChart'
import WeightChart from './WeightChart'
import WellbeingChart from './WellbeingChart'

interface Props {
  today: string
  plans: Record<string, DayPlan>
  getDay: (date: string) => DayPlan
  ingredients: Ingredient[]
  profile: UserProfile
}

const PILL = 'min-h-9 flex-1 rounded-lg px-2 text-sm font-medium transition-colors'
const ON = 'bg-white text-emerald-700 shadow-sm dark:bg-slate-700 dark:text-emerald-300'
const OFF = 'text-slate-600 dark:text-slate-300'

const asLog = (v: unknown): DailyLog<string> => (v && typeof v === 'object' && !Array.isArray(v) ? (v as DailyLog<string>) : {})

/** "היסטוריה" tab: category + range filters, small charts per measure, then the detailed day log. */
export default function HistoryDashboard({ today, plans, getDay, ingredients, profile }: Props) {
  const [category, setCategory] = useState<HistoryCategory>('food')
  const [range, setRange] = useState<HistoryRange>('7')
  const [drinksRaw] = useLocalStorage<DailyLog<string>>(DRINKS_KEY, {})
  const [smokingRaw] = useLocalStorage<DailyLog<string>>(SMOKING_KEY, {})
  const [goals] = useLocalStorage<DrinkGoals>(DRINK_GOALS_KEY, DEFAULT_DRINK_GOALS)
  const [cups] = useLocalStorage<CupSizes>(CUP_SIZES_KEY, DEFAULT_CUP_SIZES)
  const [limits] = useLocalStorage<SmokeLimits>(SMOKE_LIMITS_KEY, DEFAULT_SMOKE_LIMITS)
  const [medsRaw] = useLocalStorage<unknown>(MEDS_KEY, [])
  const [medLogRaw] = useLocalStorage<unknown>(MED_LOG_KEY, {})
  const [journalRaw] = useLocalStorage<unknown>(JOURNAL_KEY, {})
  const journal = readJournal(journalRaw)
  const drinks = asLog(drinksRaw)
  const smoking = asLog(smokingRaw)
  const meds = readMeds(medsRaw, today)
  const medLog = readLog(medLogRaw)
  const stored =
    category === 'meds'
      ? [...Object.keys(medLog), ...meds.map((m) => m.since)]
      : Object.keys(category === 'food' ? plans : category === 'drinks' ? drinks : category === 'journal' ? journal : smoking)
  const dates = rangeDates(range, today, stored)
  const medDays = category === 'meds' ? dates.map((d) => adherence(meds, medLog, d)) : []

  return (
    <section className="space-y-3" aria-label="היסטוריה וגרפים">
      <h2 className="text-lg font-semibold">היסטוריה</h2>
      <div role="tablist" aria-label="קטגוריה" className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 sm:grid-cols-5 dark:bg-slate-800">
        {(Object.keys(CATEGORY_LABELS) as HistoryCategory[]).map((c) => (
          <button key={c} type="button" role="tab" aria-selected={category === c} onClick={() => setCategory(c)} className={`${PILL} last:col-span-2 sm:last:col-span-1 ${category === c ? ON : OFF}`}>
            <span className="inline-flex items-center gap-1.5"><Glyph icon={CATEGORY_ICONS[c]} className="size-4" toned={category !== c} />{CATEGORY_LABELS[c]}</span>
          </button>
        ))}
      </div>
      <div role="group" aria-label="טווח זמן" className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {(Object.keys(RANGE_LABELS) as HistoryRange[]).map((r) => (
          <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)} className={`${PILL} ${range === r ? ON : OFF}`}>
            {RANGE_LABELS[r]}
          </button>
        ))}
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">{category === 'journal' ? 'הקישו על הגרף' : 'הקישו על עמודה'} כדי לראות את הערך של אותו יום. היום הכי חדש משמאל.</p>
      {category === 'journal' ? (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            <WeightChart dates={dates} journal={journal} />
            <WellbeingChart dates={dates} journal={journal} />
          </div>
          <JournalLog dates={[...dates].reverse()} journal={journal} />
        </>
      ) : category === 'meds' ? (
        <>
          <MiniBarChart title="היענות יומית" icon="pill" unit="נלקחו" color="emerald" dates={dates} values={medDays.map((a) => a.done)} totals={medDays.map((a) => a.total)} />
          <p className="flex gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span><span aria-hidden className="inline-block size-2.5 rounded-sm bg-emerald-500" /> נלקחו</span>
            <span><span aria-hidden className="inline-block size-2.5 rounded-sm bg-slate-200 dark:bg-slate-700" /> מתוכננים</span>
          </p>
          <MedsHistoryLog dates={[...dates].reverse()} meds={meds} log={medLog} />
        </>
      ) : (
        <>
          {category === 'food' && <FoodStatsSummary dates={dates} getDay={getDay} ingredients={ingredients} profile={profile} />}
          <div className="grid gap-3 md:grid-cols-2">
            <HistorySeries category={category} dates={dates} getDay={getDay} ingredients={ingredients} profile={profile} drinks={drinks} smoking={smoking} goals={goals} cups={cups} limits={limits} />
          </div>
          <HistoryLog category={category} dates={[...dates].reverse()} getDay={getDay} ingredients={ingredients} drinks={drinks} smoking={smoking} goals={goals} cups={cups} limits={limits} />
        </>
      )}
    </section>
  )
}
