# BitePlan - Nutrition \& Meal Planner App - Project Rules \& Spec

## Token-Saving \& Workflow Rules (STRICT)

* Always keep code modular in small files (<150 lines per component).
* Never rewrite entire files for small edits; apply minimal, targeted diffs only.
* Keep data strictly separated from UI logic (`src/data/ingredients.json`, `src/data/recipes.json`).
* UI Language: Hebrew (`dir="rtl"`). Code, comments, and filenames: English.
* Be concise in chat responses. No long explanations unless asked.

## Tech Stack

* React + Vite + TypeScript + Tailwind CSS (RTL)
* Drag \& Drop: `@dnd-kit/core` (supports mobile/desktop long-press drag to swap meals)
* Icons: `lucide-react`
* Offline Storage: `localStorage` (all plans, custom ingredients, and saved recipes must work offline).

## Core Features

1. **User Profile:** Set daily protein target (and optional calories/macros). Live tracker shows remaining protein and suggests high-protein ingredients from the user's available list to close the gap.
2. **Ingredient Manager:** Manage permanent/staple ingredients + add new ones. Toggle availability ("in stock").
3. **Dietary Filters:**

   * `lactose-free` ("נטול לקטוז")
   * `stomach-friendly` ("קיבה רגישה" - low fat, not spicy, mild seasoning)
   * Active filters strictly filter both ingredients and displayed recipes/meals.
4. **Meal Planner (Daily \& 3-Day View):**

   * Meals divided into: בוקר, צהריים, ערב, ארוחות ביניים.
   * Toggle between 1-Day view and 3-Day forward view.
   * Long-press on any meal slot to drag, drop, or swap meals between slots/days.
5. **Recipes \& Offline Saving:**

   * Search recipes (local DB + external API/web search integration in Phase 4) based on available ingredients \& active filters.
   * Save favorite recipes to `localStorage` for full offline access.
   * **Strict Recipe Card Display Order:** 1. Prep time (זמן הכנה) → 2. Active filter badges ("תואם לקטוז" / "קיבה רגישה") → 3. Title, macros, and ingredients.

## Folder Structure

* `src/types/index.ts`
* `src/data/ingredients.json`
* `src/data/recipes.json`
* `src/utils/calculations.ts`
* `src/hooks/useLocalStorage.ts`
* `src/components/` (`ProfileBar.tsx`, `IngredientManager.tsx`, `PlannerBoard.tsx`, `MealSlot.tsx`, `RecipeCard.tsx`, `RecipeFinder.tsx`)

