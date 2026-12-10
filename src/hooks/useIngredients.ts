import { useMemo } from 'react'
import baseData from '../data/ingredients.json'
import type { Ingredient } from '../types'
import { useLocalStorage } from './useLocalStorage'

/** Fields the user can edit on an ingredient (the id never changes, so recipes and plans keep working). */
export type IngredientEdit = Pick<Ingredient, 'nameHe' | 'icon' | 'unit' | 'per100' | 'tags'>
const EDIT_KEYS = ['nameHe', 'icon', 'unit', 'per100', 'tags'] as const
type Override = Partial<Pick<Ingredient, 'inStock' | 'isStaple'> & IngredientEdit>

const BASE = baseData as Ingredient[]

/** Alphabetical order in Hebrew, used by the manager and every ingredient picker. */
const byHebrewName = (a: Ingredient, b: Ingredient) => a.nameHe.localeCompare(b.nameHe, 'he')

/**
 * Built-in ingredients merged with the user's stock/staple toggles and edits,
 * plus custom ingredients. All user changes live in localStorage.
 */
export function useIngredients() {
  const [overrides, setOverrides] = useLocalStorage<Record<string, Override>>(
    'biteplan.ingredientOverrides',
    {},
  )
  const [custom, setCustom] = useLocalStorage<Ingredient[]>('biteplan.customIngredients', [])

  const ingredients = useMemo(
    () =>
      [
        ...BASE.map((i) => {
          const o = overrides[i.id]
          return o ? { ...i, ...o, edited: EDIT_KEYS.some((k) => k in o) } : i
        }),
        ...custom,
      ].sort(byHebrewName),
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

  /** Restores a built-in ingredient's original values (keeps the stock/staple toggles). */
  const resetEdits = (id: string) =>
    setOverrides((o) => {
      const rest = { ...o[id] }
      EDIT_KEYS.forEach((k) => delete rest[k])
      return { ...o, [id]: rest }
    })

  const removeCustom = (id: string) => setCustom((list) => list.filter((i) => i.id !== id))

  return { ingredients, update, addCustom, removeCustom, resetEdits }
}
