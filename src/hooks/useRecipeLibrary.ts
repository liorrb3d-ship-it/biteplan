import localRecipes from '../data/recipes.json'
import { recipeMeals, type Recipe } from '../types'
import { useCustomRecipes } from './useCustomRecipes'
import { useSavedRecipes } from './useSavedRecipes'

const LOCAL = localRecipes as Recipe[]
export type RecipeDraft = Omit<Recipe, 'id'> & { id?: string }

/** Built-in + user recipes (+ legacy offline-saved copies), with edits of built-in recipes applied. */
export function useRecipeLibrary() {
  const { saved, isSaved, refresh } = useSavedRecipes()
  const { custom, saveRecipe, removeRecipe } = useCustomRecipes()

  // Edits saved before multi-meal tagging carry one `meal`; use the audited built-in meal list instead.
  const withMeals = custom.map((c) => (c.meals ? c : { ...c, meals: LOCAL.find((r) => r.id === c.id)?.meals ?? recipeMeals(c) }))
  const base = [...withMeals, ...LOCAL.filter((r) => !custom.some((c) => c.id === r.id))]
  // Saved copies keep working offline even if a recipe is not in the local DB.
  const all = [...base, ...saved.filter((s) => !base.some((r) => r.id === s.id))]

  /** Saves a new recipe, or an edit. Editing a built-in recipe stores an edited copy. */
  const save = (draft: RecipeDraft) => {
    const builtIn = !!draft.id && LOCAL.some((r) => r.id === draft.id)
    const entry = saveRecipe(builtIn ? { ...draft, source: 'local', edited: true } : draft)
    if (isSaved(entry.id)) refresh(entry)
    return entry
  }

  /** Deletes a user recipe or restores a built-in one to its original values. */
  const remove = (r: Recipe) => {
    removeRecipe(r.id)
    const original = LOCAL.find((x) => x.id === r.id)
    if (original && isSaved(r.id)) refresh(original)
  }

  return { all, save, remove }
}

export type RecipeLibrary = ReturnType<typeof useRecipeLibrary>
