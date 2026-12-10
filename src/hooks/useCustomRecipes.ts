import type { Recipe } from '../types'
import { useLocalStorage } from './useLocalStorage'

/** Recipes the user created, plus edited copies of built-in recipes (same id), in localStorage. */
export function useCustomRecipes() {
  const [custom, setCustom] = useLocalStorage<Recipe[]>('biteplan.customRecipes', [])

  /** Adds a new recipe (no id) or replaces the stored copy with the same id. */
  const saveRecipe = (r: Omit<Recipe, 'id'> & { id?: string }) => {
    const entry = { ...r, id: r.id ?? `custom-${Date.now()}`, source: r.source ?? 'custom' } as Recipe
    setCustom((list) =>
      list.some((x) => x.id === entry.id) ? list.map((x) => (x.id === entry.id ? entry : x)) : [...list, entry],
    )
    return entry
  }

  /** Deletes a user recipe, or drops the edits of a built-in one (restoring the original). */
  const removeRecipe = (id: string) => setCustom((list) => list.filter((r) => r.id !== id))

  return { custom, saveRecipe, removeRecipe }
}
