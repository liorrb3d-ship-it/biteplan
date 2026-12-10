import { useMemo } from 'react'
import baseData from '../data/ingredients.json'
import type { Ingredient } from '../types'
import { useLocalStorage } from './useLocalStorage'

type Override = Partial<Pick<Ingredient, 'inStock' | 'isStaple'>>

const BASE = baseData as Ingredient[]

/** Alphabetical order in Hebrew, used by the manager and every ingredient picker. */
const byHebrewName = (a: Ingredient, b: Ingredient) => a.nameHe.localeCompare(b.nameHe, 'he')

/**
 * Built-in ingredients merged with the user's stock/staple toggles,
 * plus custom ingredients. All user changes live in localStorage.
 */
export function useIngredients() {
  const [overrides, setOverrides] = useLocalStorage<Record<string, Override>>(
    'biteplan.ingredientOverrides',
    {},
  )
  const [custom, setCustom] = useLocalStorage<Ingredient[]>('biteplan.customIngredients', [])

  const ingredients = useMemo(
    () => [...BASE.map((i) => ({ ...i, ...overrides[i.id] })), ...custom].sort(byHebrewName),
    [overrides, custom],
  )

  const update = (id: string, patch: Override) => {
    if (custom.some((i) => i.id === id)) {
      setCustom((list) => list.map((i) => (i.id === id ? { ...i, ...patch } : i)))
    } else {
      setOverrides((o) => ({ ...o, [id]: { ...o[id], ...patch } }))
    }
  }

  const addCustom = (item: Omit<Ingredient, 'id' | 'isCustom'>) =>
    setCustom((list) => [...list, { ...item, id: `custom-${Date.now()}`, isCustom: true }])

  const removeCustom = (id: string) => setCustom((list) => list.filter((i) => i.id !== id))

  return { ingredients, update, addCustom, removeCustom }
}
