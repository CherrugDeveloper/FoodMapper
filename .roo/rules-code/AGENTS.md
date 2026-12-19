# Project Coding Rules (Non-Obvious Only)

## React Hooks Rules (v2.12.287)

⚠️ **CRITICAL**: Hooks MUST be called directly at the top level of components. NEVER wrap hooks in `useMemo`, `useCallback`, or any other wrapper function. This was the root cause of React error #311 ("Rendered fewer hooks than expected") in v2.12.287.

### useDietPlan() Rule Changes

**v2.12.287 FIX**: `useDietPlan()` in `src/context/AppContext.tsx` MUST be called directly:
```tsx
const dietPlan = useDietPlan(calcResults, userData, dietStartDate ?? '', handleDietPlanStartDateChange);
```

Never wrap it in `useMemo`. Doing so causes variable hook counts between renders.

## Component-Specific Rules

### ExerciseDetailModal.tsx
- `safeT`/`getTranslationWithFallback` helper functions used in `filteredExercises` filter MUST be declared BEFORE `const exercise = getExerciseById(selectedExerciseId)` — otherwise temporal dead zone causes "Cannot access 'safeT' before initialization" errors.
- Category `MultiSelect` `onChange` prop MUST use `setCategoryFilter` (local state setter), NOT `handleCategoryChange` which is undefined in this component.
- Exercise names in add-exercise modal `{ex.name}` MUST use `safeT(\`workout_${ex.id}_name\`, { defaultValue: ex.name })` for proper translation display.

### MealCard.tsx
- `generateRecipeName`: specific name branches must come BEFORE the generic `mainIngredientCount >= 3` fallback, otherwise generic names override specific ones
- `ensureInstructionCoverage`: must respect `recipe ⊆ meal` constraint — not all meal foods need to be in the recipe, but all recipe ingredients must be part of the meal
- `ensureInstructionCoverage` skip list: mais, fruit, nuts, seeds, olives, chocolate, yogurt should not get forced "preparare X" steps
- Italian grammar: articles must match gender/number of food names (e.g., "la Aranges" is wrong, use "Arances"; "i Mais dolce" is wrong, use "Mais dolce")
- Italian grammar: possessive "suo/sua" must match the gender of the owner noun — "dal suo panetto di tofu" refers to tofu (masculine), so use "suo"
- `findOrCreateRecipeForMeal`: MUST apply `Math.round(p.grams)` when creating recipe portions — eliminates floating-point gram output

### mealGenerator.ts
- `snapToWholeUnits`: foods without unitMap entries (e.g., chicken breast ID 33) MUST return `units: 0` (not `Math.round(grams)`) so callers apply `roundToPracticalGrams`
- `isFoodFodmapCompatible`: Phase 0 MUST exclude `fodmapLevel === 'medium'` and `'high'` foods (e.g., mais dolce ID 234b, cavolino di Bruxelles ID 232b)
- `pickRotating`: fallback logic MUST handle exhausted pools (same food type) to prevent duplicate ingredients
- `pickRotating`: map tofu and tempeh to shared "soia" food type for daily deduplication
- IBS-D protein cap at 1.4 g/kg — do NOT scale capped protein back up
- IBS-D fiber cap is 25g (not 30g)
- tofu (ID 35) limited to 150g (1 panetto) per meal
- snack fruit is 80g, `SNACK_CARB_MIN_GRAMS = 30`
- `scale()` and `add()` functions must include `sugar` field

### mealCopyFormatter.ts
- `FOOD_SPECIFIC_WEIGHTS.mandorle` MUST be `1` (not `5`)
- tofu panetto weight MUST be `150g` in `getSpecialUnitDisplay`, `formatPortionDisplay`, and `WHOLE_UNIT_WEIGHTS`
- `getSpecialUnitDisplay`: name matching for mais/polenta MUST exclude `dolce`/`fresco` variants

### nutritionEngine.ts
- `UserData.ibsType` and `getMealPool` options `ibsType` include `'none'` — users without IBS get standard diet recommendations
- `ibsRecommendationKey` logic: `ibsType === 'none' ? 'ibs_rec_none' : \`ibs_rec_${ibsType === 'unknown' ? 'unknown' : ibsType.slice(-1).toLowerCase()}\``

### FloatingFooter.tsx
- Modal component MUST include `backdrop-blur-sm` class for consistent modal backdrop styling across all modals
- Translation keys for footer buttons must be in `footer_settings_*` format for i18n support through `safeT`

### Changelog.tsx
- Changelog loads from translated markdown files in `CHANGELOG.{lang}.md` format (it, en, de, es, fr)
- Dynamic loading ensures locale-specific changelog content; do not hardcode changelog entries

## I18n Rules

- i18next `HttpBackend` only loads the active language bundle unless `preload: ['it', 'en', 'de', 'es', 'fr']`
- `SettingSelect`, `MultiSelect`, and `CheckboxGroup` treat `option.label` as an i18n translation key rendered through `safeT`; never put raw display text in `label`
- `FoodFilter` / `useFoodSearch` must match both localized names and raw `food.name`
- `recipesData.ts` `createPortion()` must use `food.nutrition.fat` (singular)
- `nutritionCalculator.ts` must use `totals.totalFats` (plural)

## Storage Rules
- `localStorage.ibs_disclaimer_accepted` uses no prefix; all other keys use `foodmapper_` prefix

## Tailwind Rules
- Use logical properties (`margin-block-*`) for vertical spacing instead of `margin-top/bottom`

## Date/Navigation Rules
- `DayNavigator.tsx`: calendar day matching must use `d.dayIndex === currentDayIndex`, never date string comparison
- `navigateTo()` in `src/utils/navigation.ts` dispatches `app-navigation` CustomEvent as fallback when `navigateRef` is null (React Router v7 compatibility)