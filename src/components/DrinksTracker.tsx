import { PartyPopper, Target } from 'lucide-react'
import { useState } from 'react'
import { useDailyCounts } from '../hooks/useDailyCounts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { cupOf, CUP_SIZES_KEY, DEFAULT_CUP_SIZES, DEFAULT_DRINK_GOALS, DRINK_GOALS_KEY, DRINKS, DRINKS_KEY, formatVolume, goalOf, type CupSizes, type DrinkGoals, type DrinkKey } from '../utils/trackers'
import CounterRow from './CounterRow'
import DateSwitcher from './DateSwitcher'
import DrinkGoalsForm from './DrinkGoalsForm'

/** "שתייה" tab: cups of water, coffee and tea per day against editable daily targets, with volume from per-drink cup sizes. */
export default function DrinksTracker({ today }: { today: string }) {
  const [date, setDate] = useState(today)
  const { get, bump, set } = useDailyCounts<DrinkKey>(DRINKS_KEY)
  const [goals, setGoals] = useLocalStorage<DrinkGoals>(DRINK_GOALS_KEY, DEFAULT_DRINK_GOALS)
  const [cups, setCups] = useLocalStorage<CupSizes>(CUP_SIZES_KEY, DEFAULT_CUP_SIZES)
  const [editing, setEditing] = useState(false)
  const day = date > today ? today : date
  const met = DRINKS.filter((d) => goalOf(goals, d.key) > 0 && get(day, d.key) >= goalOf(goals, d.key)).length
  const withGoal = DRINKS.filter((d) => goalOf(goals, d.key) > 0).length
  const ml = (k: DrinkKey) => get(day, k) * cupOf(cups, k)
  const totalMl = DRINKS.reduce((sum, d) => sum + ml(d.key), 0)

  return (
    <section className="space-y-3" aria-label="מעקב שתייה">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">שתייה</h2>
        <button
          type="button"
          onClick={() => setEditing((e) => !e)}
          aria-expanded={editing}
          className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100 dark:text-slate-300 dark:ring-slate-600 dark:hover:bg-slate-800"
        >
          <Target className="size-4" /> יעדים
        </button>
      </div>
      {editing && (
        <DrinkGoalsForm
          goals={goals}
          cups={cups}
          onSave={(g, c) => {
            setGoals(g)
            setCups(c)
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      )}
      <DateSwitcher date={day} today={today} onChange={setDate} />
      <p className="text-center text-sm text-slate-600 dark:text-slate-300">
        {withGoal > 0 && (met === withGoal ? <><PartyPopper className="me-1 inline size-4 align-[-0.2em] text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} aria-hidden />כל היעדים הושגו</> : `הושגו ${met} מתוך ${withGoal} יעדים`)}
        {withGoal > 0 && ' • '}
        <span className="tabular-nums">סה"כ {formatVolume(totalMl)}</span>
      </p>
      {DRINKS.map((d) => (
        <CounterRow
          key={d.key}
          def={d}
          count={get(day, d.key)}
          goal={goalOf(goals, d.key)}
          unit="כוסות"
          note={
            <>
              <span className="whitespace-nowrap">{get(day, d.key)} כוסות</span> • <span className="whitespace-nowrap">{formatVolume(ml(d.key))}</span>
            </>
          }
          onBump={(n) => bump(day, d.key, n)}
          onSet={(n) => set(day, d.key, n)}
        />
      ))}
    </section>
  )
}
