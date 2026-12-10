import type { Recipe } from '../types'
import { useLocalStorage } from './useLocalStorage'

/** Legacy offline-saved recipe copies (the save button is gone); read so nothing disappears. */
export function useSavedRecipes() {
  const [saved, setSaved] = useLocalStorage<Recipe[]>('biteplan.savedRecipes', [])

  const isSaved = (id: string) => saved.some((r) => r.id === id)

  /** Keeps an offline copy in step after the recipe is edited. */
  const refresh = (recipe: Recipe) => setSaved((list) => list.map((r) => (r.id === recipe.id ? recipe : r)))

  return { saved, isSaved, refresh }
}
