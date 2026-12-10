import { useEffect } from 'react'
import BackupControls from './components/BackupControls'
import IngredientManager from './components/IngredientManager'
import PlannerBoard from './components/PlannerBoard'
import PlannerDnd from './components/PlannerDnd'
import ProfileSummary from './components/ProfileSummary'
import RecipeFinder from './components/RecipeFinder'
import TabBar, { type AppTab } from './components/TabBar'
import { useIngredients } from './hooks/useIngredients'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useRecipeLibrary } from './hooks/useRecipeLibrary'
import { usePlans } from './hooks/usePlans'
import { useToday } from './hooks/useToday'
import { DEFAULT_PROFILE, VIEW_OFFSET, type ActiveFilters, type PlannerView, type UserProfile } from './types'
import { dayTotals } from './utils/calculations'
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
  const { ingredients, update, addCustom, removeCustom } = useIngredients()
  const [view, setView] = useLocalStorage<PlannerView>('biteplan.plannerView', 'day')
  const [tab, setTab] = useLocalStorage<AppTab>('biteplan.tab', 'plan')
  const today = useToday()
  const { getDay, addMeal, moveMeal, removeMeal } = usePlans(today)
  // Meal reminders (useMealReminders + MealReminders) are paused for now; the code is kept for later.
  const library = useRecipeLibrary()

  // The profile bar follows the day picked in the planner (3 ימים -> today).
  const focusDate = addDaysISO(today, VIEW_OFFSET[view] ?? 0)
  const totals = dayTotals(getDay(focusDate), ingredients)

  return (
    <main className="mx-auto min-h-screen max-w-4xl space-y-4 px-3 pt-3 pb-24 text-slate-800 sm:px-4 md:pb-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">BitePlan</h1>
        <BackupControls />
      </header>
      <TabBar tab={tab} onChange={setTab} />
      <PlannerDnd getDay={getDay} onMove={moveMeal} onAdd={addMeal}>
        {tab === 'plan' && (
          <>
            <ProfileSummary profile={profile} onProfileChange={setProfile} totals={totals} dayLabel={relativeDay(focusDate, today)} />
            <PlannerBoard
              today={today}
              view={view}
              onViewChange={setView}
              getDay={getDay}
              ingredients={ingredients}
              recipes={library.all}
              filters={filters}
              onAdd={addMeal}
              onRemove={removeMeal}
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
          onAdd={addCustom}
          onRemove={removeCustom}
        />
      )}
    </main>
  )
}

export default App
