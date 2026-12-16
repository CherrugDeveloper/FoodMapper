# Project Architecture Rules (Non-Obvious Only)
- `navigateRef` pattern in `src/utils/navigation.ts`: module-level getter/setter for React Router's `navigate` function, set in `AppWithProvider`
- `app-navigation` CustomEvent is the bridge between imperative `navigateTo()` calls and React Router navigation
- `DayNavigator` listens for `app-navigation` event to handle date navigation from external components
- DietPlan state is managed in `useDietPlan` hook; `AppContext` wraps it and persists `calcResults`/`userData` to localStorage
- **React Hooks Rule**: NEVER call hooks inside `useMemo` or other hooks. ALWAYS call hooks directly at the top level of components. This was the root cause of React error #311 (v2.12.287) — `useDietPlan()` must be called directly, not wrapped in `useMemo`.
- `FoodNutrition` interface uses `fat` (singular) — all nutrition objects in `FOODS_DATABASE` must use `fat:` key, not `fats:`
- `NutritionalResults` interface uses `fats` (plural) — `nutritionCalculator.ts` must use `totals.totalFats`
- `mealGenerator.ts` fat portion generation must use `p.nutrition` directly (no re-scaling with `scale()`)
- `MealCard.tsx` `generateRecipeName` uses separate `hasTofu`/`hasTempeh` booleans — tempeh and tofu are distinct protein sources requiring different recipe names
- `mealGenerator.ts` `pickRotating` maps tofu and tempeh to shared "soia" food type for daily deduplication — prevents duplicate soy proteins in same day
- `mealGenerator.ts` IBS-D caps: daily fiber cap (25g) and protein cap (1.4 g/kg) applied before normalization — protein must NOT be scaled back up after capping (v2.12.189)
- `mealGenerator.ts` IBS-D sodium filtering (>400mg/100g) applies to ALL meal roles, not just fat pool (v2.12.189)
- `mealGenerator.ts` IBS-D sodium total cap: implement daily cap at 2000mg/giorno with accumulation tracking, NOT exclusion of foods >400mg/100g; use `SODIUM_DAILY_TARGET = 2000` constant with `Math.min(rawSodium, SODIUM_DAILY_TARGET)` normalization
- `ibsType` is a tri-state discriminator: `'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none'` — all IBS-specific restrictions (FODMAP filtering, sodium exclusion, fiber/protein caps) are gated behind `ibsType === 'IBS-D'` checks, so `'none'` naturally bypasses them (v2.12.188)
- `nutritionEngine.ts` `ibsRecommendationKey` must special-case `'none'` before the `slice(-1)` fallback — `'none'.slice(-1)` would produce `'e'` and break the i18n key lookup
- Calculator submit is the single orchestration point for enabled features: `NutritionalCalculator.tsx` regenerates the personalized workout plan when workout is enabled, then calculates nutritional needs using the fresh calories returned synchronously by `computePersonalizedPlan()`
- `isDietEnabled` and `isWorkoutEnabled` gate calculator behavior; the submit control is disabled only when both are disabled, and `WorkoutSettingsPanel` has no separate plan-generation actions
- **v2.12.287 React Error #311 Fix**: `useDietPlan()` MUST be called directly at the top level of `AppContext.tsx`, NOT wrapped in `useMemo`. The infinite re-render loop was caused by memoized `dietPlan` identity changing every render, triggering `useEffect` that depended on it.

## Critical Non-Obvious Gotchas

- **`useDietPlan()` localStorage cache `VERSION`** MUST be bumped after generation-time fixes to force plan regeneration (currently at 7).
- **`navigateTo()` in `src/utils/navigation.ts`** dispatches `app-navigation` CustomEvent as fallback when `navigateRef` is null (React Router v7 compatibility).
- **`FoodNutrition.sugar`** is declared optional (`sugar?: number`) yet `tsc` strict mode requires it on every `FOODS_DATABASE` nutrition object — always include `sugar` (grams).