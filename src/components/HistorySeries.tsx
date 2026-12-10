import type { DayPlan, Ingredient, UserProfile } from '../types'
import { dayTotals } from '../utils/calculations'
import type { HistoryCategory } from '../utils/history'
import { DRINKS, SMOKES, countOf, cupOf, formatVolume, goalOf, limitOf, type CupSizes, type DailyLog, type DrinkGoals, type SmokeLimits } from '../utils/trackers'
import MiniBarChart from './MiniBarChart'

interface Props {
  category: HistoryCategory
  /** Oldest first. */
  dates: string[]
  getDay: (date: string) => DayPlan
  ingredients: Ingredient[]
  profile: UserProfile
  drinks: DailyLog<string>
  smoking: DailyLog<string>
  goals: DrinkGoals
  cups: CupSizes
  limits: SmokeLimits
}

/** The charts for one history category, one small chart per measure. */
export default function HistorySeries({ category, dates, getDay, ingredients, profile, drinks, smoking, goals, cups, limits }: Props) {
  if (category === 'food') {
    const totals = dates.map((d) => dayTotals(getDay(d), ingredients))
    return (
      <>
        <MiniBarChart title="חלבון" icon="💪" unit="ג'" color="emerald" dates={dates} values={totals.map((t) => t.protein)} goal={profile.proteinTarget} />
        <MiniBarChart title="פחמימות" icon="🍚" unit="ג'" color="amber" dates={dates} values={totals.map((t) => t.carbs)} goal={profile.carbsTarget} />
        <MiniBarChart title="קלוריות" icon="🔥" unit='קק"ל' color="sky" dates={dates} values={totals.map((t) => t.calories)} />
      </>
    )
  }
  if (category === 'drinks')
    return (
      <>
        {DRINKS.map((d) => (
          <MiniBarChart key={d.key} title={d.label} icon={d.icon} unit="כוסות" color={d.color} dates={dates} values={dates.map((date) => countOf(drinks, date, d.key))} goal={goalOf(goals, d.key) || undefined} extra={(v) => formatVolume(v * cupOf(cups, d.key))} />
        ))}
      </>
    )
  return (
    <>
      {SMOKES.map((s) => (
        <MiniBarChart key={s.key} title={s.label} icon={s.icon} unit="ביום" color={s.color} dates={dates} values={dates.map((date) => countOf(smoking, date, s.key))} limit={limitOf(limits, s.key)} />
      ))}
    </>
  )
}
