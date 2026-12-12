import { useCallback, useEffect, useState } from 'react'
import BackupControls from './components/BackupControls'
import RemindersButton from './components/RemindersButton'
import IngredientManager from './components/IngredientManager'
import PlannerBoard from './components/PlannerBoard'
import PlannerDnd from './components/PlannerDnd'
import ProfileSummary from './components/ProfileSummary'
import RecipeFinder from './components/RecipeFinder'
import TabBar, { APP_TABS, type AppTab } from './components/TabBar'
import ThemeToggle from './components/ThemeToggle'
import DailyJournal from './components/DailyJournal'
import DrinksTracker from './components/DrinksTracker'
import HistoryDashboard from './components/HistoryDashboard'
import MedsTracker from './components/MedsTracker'
import SmokingTracker from './components/SmokingTracker'
import Toast from './components/Toast'
import { MealInfoContext, mealInfo } from './hooks/useMealInfo'
import { useShakeWater } from './hooks/useShakeWater'
import { MealIconContext } from './hooks/useMealIcon'
import { mealIcon } from './utils/icons'
import { useIngredients } from './hooks/useIngredients'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useRecipeLibrary } from './hooks/useRecipeLibrary'
import { usePlans } from './hooks/usePlans'
import { useReminders } from './hooks/useReminders'
import { useToday } from './hooks/useToday'
import { DEFAULT_PROFILE, VIEW_OFFSET, type ActiveFilters, type PlannerView, type UserProfile } from './types'
import type { RecipeDraft } from './hooks/useRecipeLibrary'
import { dayTotals, recipeToMeal } from './utils/calculations'
import { addDaysISO, relativeDay } from './utils/dates'

const DEFAULT_FILTERS: ActiveFilters = { 'lactose-free': false, 'stomach-friendly': false }

function App() {
  const [profile, setProfile] = useLocalStorage<UserProfile>('biteplan.profile', DEFAULT_PROFILE)
  // Calorie targets are gone: drop the old field from saved profiles.
  useEffect(() => {
    if (profile.calorieTarget !== undefined) setProfile((p) => {
        const next = { ...p }
        delete next.calorieTarget
        return next
      })
  }, [profile.calorieTarget, setProfile])
  const [filters, setFilters] = useLocalStorage('biteplan.filters', DEFAULT_FILTERS)
  const { ingredients, update, addCustom, removeCustom, resetEdits } = useIngredients()
  // The planner always opens on today (the picked day is not saved); drop the old saved view.
  const [view, setView] = useState<PlannerView>('day')
  useEffect(() => localStorage.removeItem('biteplan.plannerView'), [])
  const [storedTab, setStoredTab] = useLocalStorage<AppTab>('biteplan.tab', 'plan')
  const tab = APP_TABS.includes(storedTab) ? storedTab : 'plan'
  const setTab = (t: AppTab) => {
    if (t === 'plan') setView('day')
    setStoredTab(t)
  }
  const today = useToday()
  const { plans, getDay, addMeal, moveMeal, removeMeal, toggleEaten, updateMeal, refreshRecipe } = usePlans(today)
  const [toast, setToast] = useState<string | null>(null)
  const clearToast = useCallback(() => setToast(null), [])
  useShakeWater(plans, ingredients, today, (d) =>
    setToast(d > 0 ? (d === 1 ? 'נוספה כוס מים מהשייק' : `נוספו ${d} כוסות מים מהשייק`) : d === -1 ? 'הופחתה כוס מים (השייק הוסר)' : `הופחתו ${-d} כוסות מים (השייק הוסר)`),
  )
  const reminders = useReminders(getDay)
  const library = useRecipeLibrary()
  /** Recipe edits made from the planner also update that recipe's planned meals from today on. */
  const saveRecipe = (draft: RecipeDraft) => {
    const r = library.save(draft)
    refreshRecipe(r.id, recipeToMeal(r), today)
    return r
  }

  // The profile bar follows the day picked in the planner.
  const focusDate = addDaysISO(today, VIEW_OFFSET[view] ?? 0)
  const totals = dayTotals(getDay(focusDate), ingredients)
  const eatenTotals = dayTotals(getDay(focusDate), ingredients, true)

  const iconOf = (m: Parameters<typeof mealIcon>[0]) => mealIcon(m, library.all, ingredients)
  const infoOf = (m: Parameters<typeof mealIcon>[0]) => mealInfo(m, library.all, ingredients)

  return (
    <MealIconContext.Provider value={iconOf}>
    <MealInfoContext.Provider value={infoOf}>
      <main className="mx-auto min-h-screen max-w-4xl space-y-4 px-3 pt-3 pb-24 text-slate-800 dark:text-slate-100 sm:px-4 md:pb-6">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold">BitePlan</h1>
          <div className="flex items-center gap-2">
            <BackupControls />
            <RemindersButton {...reminders} />
            <ThemeToggle />
          </div>
        </header>
        <TabBar tab={tab} onChange={setTab} />
        <PlannerDnd getDay={getDay} onMove={moveMeal} onAdd={addMeal}>
          {tab === 'plan' && (
            <>
              <ProfileSummary profile={profile} onProfileChange={setProfile} totals={totals} eaten={eatenTotals} dayLabel={relativeDay(focusDate, today)} />
              <PlannerBoard
                today={today}
                view={view}
                onViewChange={setView}
                getDay={getDay}
                ingredients={ingredients}
                recipes={library.all}
                filters={filters}
                onSaveRecipe={saveRecipe}
                onAdd={addMeal}
                onRemove={removeMeal}
                onToggleEaten={toggleEaten}
                onUpdateMeal={updateMeal}
              />
            </>
          )}
          {tab === 'recipes' && (
            <RecipeFinder
              today={today}
              ingredients={ingredients}
              filters={filters}
              onFiltersChange={setFilters}
              onAddMeal={addMeal}
              library={library}
            />
          )}
        </PlannerDnd>
        {tab === 'ingredients' && (
          <IngredientManager
            ingredients={ingredients}
            filters={filters}
            onFiltersChange={setFilters}
            onUpdate={update}
            onReset={resetEdits}
            onAdd={addCustom}
            onRemove={removeCustom}
          />
        )}
        {tab === 'drinks' && <DrinksTracker today={today} />}
        {tab === 'smoking' && <SmokingTracker today={today} />}
        {tab === 'meds' && <MedsTracker today={today} />}
        {tab === 'journal' && <DailyJournal today={today} />}
        {tab === 'history' && <HistoryDashboard today={today} plans={plans} getDay={getDay} ingredients={ingredients} profile={profile} />}
        {toast && <Toast text={toast} onDone={clearToast} />}
      </main>
    </MealInfoContext.Provider>
    </MealIconContext.Provider>
  )
}

export default App
