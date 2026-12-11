// Core domain types for BitePlan.

/** Dietary filter tags. UI labels: "נטול לקטוז" / "קיבה רגישה". */
export type DietTag = 'lactose-free' | 'stomach-friendly'

export type IngredientCategory =
  | 'grain'
  | 'dairy'
  | 'protein'
  | 'legume'
  | 'fruit'
  | 'vegetable'
  | 'nut-seed'
  | 'fat'
  | 'sweetener'
  | 'snack'

/** Category shown as its own filter chip in the ingredients view and the meal picker. */
export const SNACK_CATEGORY: IngredientCategory = 'snack'
export const SNACK_LABEL = 'נישנושים'

/** Nutrition values for one `basis` amount (100 g or 100 ml). */
export interface Nutrition {
  calories: number // kcal
  protein: number // g
  carbs: number // g
  fat: number // g
  fiber: number // g
}

/** A typical household unit, e.g. one egg = 50 g. */
export interface IngredientUnit {
  nameHe: string // e.g. "ביצה", "כף", "פרוסה"
  /** Plural for counted units, e.g. "ביצים". */
  pluralHe?: string
  amount: number // grams or ml, same measure as the basis
}

export interface Ingredient {
  id: string
  nameHe: string
  /** Emoji shown next to the name; a category default is used when missing. */
  icon?: string
  nameEn: string
  category: IngredientCategory
  /** Nutrition values are per 100 of this measure. */
  basis: 'g' | 'ml'
  /** State the values refer to, e.g. "raw", "cooked", "dry", "drained". */
  state?: string
  per100: Nutrition
  unit?: IngredientUnit
  /** Measured only in whole units (eggs); amounts stay in grams internally. */
  countOnly?: boolean
  tags: DietTag[]
  isStaple: boolean
  inStock: boolean
  /** Ingredient added by the user (stored in localStorage). */
  isCustom?: boolean
  /** Built-in ingredient whose values the user edited (edits live in localStorage overrides). */
  edited?: boolean
  note?: string
}

export interface RecipeIngredient {
  ingredientId: string
  amount: number // grams or ml
}

export interface Recipe {
  id: string
  title: string
  /** Emoji shown next to the title; a meal-kind default is used when missing. */
  icon?: string
  /** Meal kinds this recipe suits (one or more). */
  meals?: RecipeMeal[]
  /** Legacy single meal kind (older saved recipes); read through recipeMeals(). */
  meal?: RecipeMeal
  prepTimeMinutes: number
  servings: number
  ingredients: RecipeIngredient[]
  steps: string[]
  tags: DietTag[]
  /** Per serving; computed from ingredients when omitted. */
  nutrition?: Nutrition
  source?: 'local' | 'external' | 'custom'
  /** A built-in recipe the user edited; the copy is stored in localStorage under the same id. */
  edited?: boolean
  sourceUrl?: string
}

/** The five daily slots, in chronological order. */
export type MealType = 'breakfast' | 'morningSnack' | 'lunch' | 'afternoonSnack' | 'dinner'

export const MEAL_LABELS: Record<MealType, string> = {
  breakfast: 'ארוחת בוקר',
  morningSnack: 'ארוחת ביניים (בוקר)',
  lunch: 'ארוחת צהריים',
  afternoonSnack: 'ארוחת ביניים (אחה"צ)',
  dinner: 'ארוחת ערב',
}

export const MEAL_SLOTS = Object.keys(MEAL_LABELS) as MealType[]

/**
 * Kind of meal a recipe suits; both snack slots take 'snack' recipes.
 * - breakfast: morning food, ready in about 15 minutes (eggs, dairy, oats, bread, shakes).
 * - snack: light and quick, roughly 300 kcal or less, no full cooked plate.
 * - lunch: the main hot Israeli-style meal: cooked protein + hot carb (rice, potatoes, pasta, buckwheat) + vegetables.
 * - dinner: lighter evening meal: eggs, dairy, bread, tuna, salads, or a light hot dish.
 */
export type RecipeMeal = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export const RECIPE_MEAL_LABELS: Record<RecipeMeal, string> = {
  breakfast: 'ארוחת בוקר',
  lunch: 'ארוחת צהריים',
  dinner: 'ארוחת ערב',
  snack: 'ארוחות ביניים',
}

/** Meal kinds of a recipe; works for both the new list and the legacy single field. */
export const recipeMeals = (r: Pick<Recipe, 'meals' | 'meal'>): RecipeMeal[] => r.meals ?? (r.meal ? [r.meal] : [])

export const slotKind = (slot: MealType): RecipeMeal =>
  slot === 'morningSnack' || slot === 'afternoonSnack' ? 'snack' : slot

/** One planned meal: a saved recipe or a free list of ingredients. */
export interface PlannedMeal {
  id: string
  recipeId?: string
  title?: string
  /** Emoji copied from the recipe or ingredient when planned (older meals look it up). */
  icon?: string
  items?: RecipeIngredient[]
  /** Manual per-serving values (custom recipes); overrides `items` totals. */
  nutrition?: Nutrition
  /** Marked "היה טעים" (eaten) on its day; never copied by paste or quick add. */
  eaten?: boolean
}

export interface DayPlan {
  date: string // ISO date, YYYY-MM-DD
  meals: Record<MealType, PlannedMeal[]>
}

/** Planner view: one of the next three days ('day' = today). Not persisted: the planner always opens on today. */
export type PlannerView = 'day' | 'tomorrow' | 'day-after'

/** Days after today shown (and followed by the profile bar) in each view. */
export const VIEW_OFFSET: Record<PlannerView, number> = { day: 0, tomorrow: 1, 'day-after': 2 }

export interface UserProfile {
  proteinTarget: number // g per day
  /** Legacy field, removed on load (no calorie target any more). */
  calorieTarget?: number
  carbsTarget?: number
  fatTarget?: number
  weightKg?: number
}

/** Daily targets for muscle gain. */
export const DEFAULT_PROFILE = { proteinTarget: 130, carbsTarget: 350 } satisfies UserProfile

export type ActiveFilters = Record<DietTag, boolean>

export const TAG_LABELS: Record<DietTag, string> = {
  'lactose-free': 'נטול לקטוז',
  'stomach-friendly': 'קיבה רגישה',
}
