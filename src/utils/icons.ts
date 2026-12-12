import baseIngredients from '../data/ingredients.json'
import localRecipes from '../data/recipes.json'
import { FOOD_ICON_KEYS } from '../icons/registry'
import { recipeMeals, type Ingredient, type IngredientCategory, type PlannedMeal, type Recipe, type RecipeMeal } from '../types'

export const DEFAULT_ICON = 'plate'

const CATEGORY_ICON: Record<IngredientCategory, string> = {
  grain: 'grain',
  dairy: 'cheese',
  protein: 'chicken',
  legume: 'beans',
  fruit: 'apple',
  vegetable: 'herb',
  'nut-seed': 'nuts',
  fat: 'oil',
  sweetener: 'honey',
  snack: 'popcorn',
}

const MEAL_ICON: Record<RecipeMeal, string> = { breakfast: 'omelet', lunch: 'pot', dinner: 'salad', snack: 'apple' }

/** Icons of the built-in data, used for older edited copies and planned meals saved without one. */
const BUILTIN_RECIPE = new Map((localRecipes as Recipe[]).map((r) => [r.id, r.icon]))
const BUILTIN_INGREDIENT = new Map((baseIngredients as Ingredient[]).map((i) => [i.id, i.icon]))

/** Themed food icons offered by the icon picker. */
export const ICON_CHOICES = FOOD_ICON_KEYS

export const ingredientIcon = (i: Pick<Ingredient, 'id' | 'icon' | 'category'>) =>
  i.icon || BUILTIN_INGREDIENT.get(i.id) || CATEGORY_ICON[i.category] || DEFAULT_ICON

export const recipeIcon = (r: Pick<Recipe, 'id' | 'icon' | 'meals' | 'meal'>) =>
  r.icon || BUILTIN_RECIPE.get(r.id) || MEAL_ICON[recipeMeals(r)[0]] || DEFAULT_ICON

/** A planned meal's icon: live from its recipe or single ingredient, else the icon saved with it. */
export function mealIcon(meal: PlannedMeal, recipes: Recipe[] = [], ingredients: Ingredient[] = []) {
  const r = meal.recipeId ? recipes.find((x) => x.id === meal.recipeId) : undefined
  if (r) return recipeIcon(r)
  const id = !meal.recipeId && meal.items?.length === 1 ? meal.items[0].ingredientId : undefined
  const ing = id ? ingredients.find((i) => i.id === id) : undefined
  if (ing) return ingredientIcon(ing)
  return meal.icon || (meal.recipeId && BUILTIN_RECIPE.get(meal.recipeId)) || (id && BUILTIN_INGREDIENT.get(id)) || DEFAULT_ICON
}
