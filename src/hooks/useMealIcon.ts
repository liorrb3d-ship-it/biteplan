import { createContext, useContext } from 'react'
import type { PlannedMeal } from '../types'
import { mealIcon } from '../utils/icons'

/** Resolves a planned meal's icon against the current recipes and ingredients (provided by App). */
export const MealIconContext = createContext<(meal: PlannedMeal) => string>((m) => mealIcon(m))

export const useMealIcon = () => useContext(MealIconContext)
