## [2.12.194] - 2026-11-30

### Added
- **IBS-D Fiber Per-Meal Limit**: Added meal-level fiber tracking for IBS-D users with maximum 7.5g fiber per meal. Portion reduction algorithm automatically reduces fiber-rich foods (vegetables, fruits, cereals, seeds) while maintaining minimum 5g portion sizes.
- **Fiber Reduction Algorithm**: Implemented iterative portion reduction that prioritizes low-FODMAP vegetables and distributes fiber across meals to stay within 25g daily target.
- **Portion Validation**: Added safety checks to prevent micro-portions (< 5g) during fiber reduction calculations.

### Fixed
- **nutritionCalculator vitamin_K naming**: Fixed inconsistent naming of `vitamin_K` property to `vitamin_k` in foodsData.ts and nutritionCalculator.ts for consistency across codebase.
- **mealDisplayFormat**: Fixed kcal to calories property access in Diary component for proper TypeScript compilation.

## [2.12.193] - 2026-11-29

### Fixed
- **mealGenerator fiber calculation**: Changed fiber from estimated 5% of carbs to actual values from food database. The previous estimation caused fiber to be ~12g instead of 25g target for IBS-D users, now correctly uses `totals.fiber` which sums the fiber values from each portion.

## [2.12.192] - 2026-11-29

### Fixed
- **mealGenerator IBS-D sodium filtering**: Added sodium >400mg/100g filtering to snack protein pool for IBS-D users, ensuring consistency with breakfast and lunch_dinner sodium filtering.

## [2.12.191] - 2026-11-29

### Fixed
- **mealGenerator IBS-D protein cap with bio-hacking**: Upgraded IBS-D protein cap from 1.4 g/kg to 1.6 g/kg when bio-hacking is enabled, supporting higher protein intake (up to 166g vs 133g for 95kg user) for muscle preservation and satiety.
- **mealGenerator dynamic protein cap**: Both per-meal and total daily protein caps now check `userData.bioHacking` flag to determine the correct protein limit.

## [2.12.190] - 2026-11-29

### Fixed
- **mealGenerator total protein cap**: Applied IBS-D protein cap (1.4 g/kg, max 133g) to total daily protein, not just per-meal — prevents daily protein overshoot (was 161.5g vs 133g target)
- **mealGenerator sodium filtering**: Extended `ibsType` propagation to all `getMealPool` calls (protein, veg/fruit, fat, carb) so high-sodium foods (>400mg/100g) are excluded from every meal role for IBS-D users
- **useDietPlan dailyTotals**: `dailyTotals` now uses normalized values from `generateDayPlan` instead of re-summing raw portions, ensuring IBS-D protein/fiber/calorie caps are respected in displayed totals
- **useDietPlan**: Bumped localStorage cache VERSION from 4 to 5 to force plan regeneration after total protein cap, sodium filtering, and dailyTotals normalization fixes

## [2.12.189] - 2026-11-29

### Fixed
- **mealGenerator protein normalization**: Fixed bug where protein was being scaled back up to results.proteins after IBS-D cap was applied, defeating the 1.4g/kg cap for IBS-D users
- **mealGenerator fiber cap**: Corrected IBS-D fiber cap from 30g to 25g to match nutritionEngine specification
- **mealGenerator sodium filtering**: Extended sodium filtering (>400mg/100g) to all meal roles (not just fat pool) for IBS-D users
- **useDietPlan**: Bumped localStorage cache VERSION from 3 to 4 to force plan regeneration after IBS-D protein/fiber/cap and sodium filtering fixes

## [2.12.188] - 2026-11-29

### Added
- **IBS "None" Option**: Added `none` as a valid `ibsType` value allowing users to indicate they don't have IBS. This disables all FODMAP restrictions and applies standard dietary recommendations.
- **NutritionalCalculator**: Added "Nessuna IBS" / "No IBS" / "Kein IBS" / "Pas d'IBS" / "Sin IBS" option to IBS type selector.
- **nutritionEngine**: Updated `UserData.ibsType` type to include `'none'` and added logic to use `ibs_rec_none` i18n key when `ibsType === 'none'`.
- **mealGenerator**: Updated `getMealPool` options `ibsType` type to include `'none'` for consistent type handling.
- **i18n**: Added `ibs_rec_none` and `calc_ibs_none` translation keys to all 5 locale files (it, en, de, es, fr).
- **mealCopyFormatter**: Added meal count info to "Copia tutti" output showing number of daily meals (e.g., "Pasti al giorno (5 pasti)").

### Fixed
- **IBS Flow**: Users without IBS now get standard diet recommendations without FODMAP filtering or IBS-specific caps.

## [2.12.187] - 2026-11-29

### Fixed
- **mealGenerator SNACK_CARB_POOL**: Removed riso integrale (ID 94) from snack carbohydrate pool per user request ("no riso integrale spuntino"). Pool now contains gallette di riso (150), lamponi (53), riso soffiato (147).
- **MealCard generateRecipeName (colazione)**: Removed incoherent "Frittata di patate con frutta fresca" branch that mixed cooked frittata with raw fruit (arance, olive) — breakfast with eggs+potatoes+fruit now falls through to "Frittata di patate" + separate fruit handling.
- **MealCard generateRecipeName (pranzo)**: Reordered specific protein branches (tofu/tempeh/turkey + rice + veggies) BEFORE generic "Risotto alle verdure" fallback — prevents generic names overriding specific ones (e.g., "Tofu saltato con verdure e riso" instead of "Risotto alle verdure").
- **MealCard ensureInstructionCoverage**: Added special handling for riso soffiato/crackers (ready-to-eat, no cooking) and tofu/tempeh (specific "Tagliare a cubetti e dorare in padella" instruction instead of generic "Preparare").
- **MealCard generateInstructions**: Removed duplicate tofu/tempeh/turkey branches in lunch section (now handled by earlier specific branches).

## [2.12.186] - 2026-11-29

### Fixed
- **mealGenerator SNACK_CARB_POOL**: Removed white rice (ID 2) from snack carbohydrate pool — too starchy for IBS-D. Pool now contains only riso integrale (94), lamponi (53), riso soffiato (147).
- **mealGenerator**: Reduced snack fruit portion from 100g to 80g to prevent oversized, hypercaloric snacks.
- **mealGenerator**: Added IBS-D per-meal protein cap at 1.4 g/kg (max 133g for 95kg user) — prevents daily protein overshoot (was 179.3g vs 133g target).
- **mealGenerator**: Limited tofu (ID 35) to 150g (1 panetto) per meal — prevents excessive portions (2 panetti = 300g were too protein/calorie dense for a single meal).
- **MealCard generateRecipeName**: Separated `hasChicken` and `hasTurkey` booleans — turkey meals now correctly named "Tacchino arrosto con patate e verdure" instead of "Pollo al forno".
- **MealCard generateInstructions**: Added `poultryProtein` variable for correct protein name in instructions ("Tagliare il tacchino a cubetti" instead of "Tagliare il pollo a cubetti").
- **useDietPlan**: Bumped localStorage cache `VERSION` from `2` to `3` — forces plan regeneration applying all IBS-D caps and snack fixes.

## [2.12.185] - 2026-11-29

### Fixed
- **MealCard generateRecipeName**: Separated `hasTofu` and `hasTempeh` booleans — tempeh meals now correctly named "Tempeh saltato con verdure" instead of "Tofu saltato con verdure". Added dedicated tempeh branches for lunch and dinner.
- **MealCard generateRecipeName**: Reordered snack naming branches — carb-based snacks (rice + fruit/seeds) now named before generic "Mix di frutta secca" branch. Added `hasRice && hasFruit` → "Spuntino: Riso con frutta fresca", `hasRice && hasSeeds` → "Spuntino: Riso e semi", `hasRice` → "Spuntino: Riso in bianco".
- **MealCard generateInstructions**: Added `soyProtein` variable for correct protein name in instructions ("Tagliare il tempeh a cubetti" instead of "Tagliare il tofu a cubetti").
- **MealCard ensureInstructionCoverage**: Ready-to-eat foods (olives, nuts, seeds, fruit, yogurt, chocolate) now generate explicit composition steps ("Aggiungere ... a fine preparazione, senza cottura.") instead of being silently skipped. All prep steps now start with uppercase and end with period. Steps pushed individually instead of semicolon-concatenated.
- **mealGenerator**: Added `SNACK_CARB_MIN_GRAMS = 30` (reduced from 60g) and applied for snacks to prevent oversized snacks (444 kcal → ~174 kcal target). Reduced snack fruit from 130g to 100g.
- **mealGenerator**: Added IBS-D daily fiber cap at 30g and protein cap at 1.4 g/kg (for 95kg user: 133g max vs 158g generated).
- **mealGenerator pickRotating**: Mapped tofu and tempeh to shared "soia" food type for daily deduplication — prevents duplicate soy proteins (tofu lunch + tempeh dinner) in same day.

## [2.12.184] - 2026-11-29

### Fixed
- **useDietPlan**: Fixed missing 5° pasto (spuntinoPomeriggio) — changed hardcoded `mealCount: 4` to `userData?.mealCount ?? 4` in all 3 state initialization locations, with proper type cast `as 1 | 2 | 3 | 4 | 5 | 6 | 7`.
- **mealGenerator**: Rebalanced MEAL_PROTEIN_SHARES[5] from `[0.18, 0.07, 0.30, 0.05, 0.40]` to `[0.20, 0.08, 0.28, 0.07, 0.37]` for better macro distribution (protein +14%, carbs -34%, fat +18%).
- **mealGenerator**: Added IBS-D sodium filtering — excludes high-sodium foods (>400mg/100g) from protein pool and fat pool (sardines, olives) for IBS-D users.
- **mealGenerator**: Removed gallette di riso (ID 150) and crackers (ID 151) from SNACK_CARB_POOL to reduce sodium in snacks.
- **MealCard**: Added deduplication of instruction steps via `uniqueSteps` before `ensureInstructionCoverage` to prevent duplicate recipe text.
- **foodsData**: Fixed typo "Spinaci fresci" → "Spinaci freschi".
- **mealCopyFormatter**: Fixed typo "PASTI GIORNADIARIO" → "PASTI GIORNALIERI".
- **nutritionEngine**: Added IBS-D fiber target cap at 25g (reduced from default 30g+).
- **mealGenerator**: Fixed TypeScript `food.micronutrients` → `food.nutrition.micronutrients` for proper nested property access.

## [2.12.183] - 2026-11-29

### Fixed
- **mealCopyFormatter getSpecialUnitDisplay**: Fixed "Mais dolce" (FODMAP medium, ID 234b) being mislabeled as "porzioni di polenta di mais" — added exclusion for `dolce`/`fresco` variants in the mais/polenta name matching.
- **MealCard findOrCreateRecipeForMeal**: Recipe portions now apply `Math.round(p.grams)` — eliminates floating-point gram output (e.g., `185.1851851851852g`) in auto-generated recipe ingredients.

### Fixed
- **useDietPlan**: Bumped localStorage cache `VERSION` from `1` to `2` — forces plan regeneration, applying Phase 0 FODMAP medium/high exclusion and corrected instruction generation.

### Fixed
- **mealGenerator pickRotating**: Fixed fallback logic when all foods in pool are exhausted (same food type) — prevents duplicate ingredients (e.g., gallette di riso in both snacks).

### Changed
- **mealGenerator SNACK_CARB_POOL**: Expanded from 4 to 6 items (added ID 2 Riso Bianco, ID 94 Riso Integrale) for greater variety in snack carbohydrate selection.

## [2.12.182] - 2026-11-29

### Fixed
- **mealGenerator snapToWholeUnits**: For foods without whole-unit definitions (e.g., chicken breast ID 33), now returns `units: 0` instead of `units: Math.round(grams)`. This ensures callers apply `roundToPracticalGrams`, preventing raw floating-point grams (e.g., `185.1851851851852g`) from appearing in UI output.
- **mealGenerator isFoodFodmapCompatible**: Phase 0 now excludes medium/high FODMAP foods (e.g., mais dolce ID 234b, cavolini di Bruxelles ID 232b). These are properly reintroduced in later phases.
- **mealCopyFormatter FOOD_SPECIFIC_WEIGHTS.mandorle**: Corrected from `5g` to `1g` per almond, aligned with FOODS_DATABASE ID 38 unitWeight.
- **mealCopyFormatter getSpecialUnitDisplay tofu**: Corrected panetto weight from `125g` to `150g` (aligned with FOODS_DATABASE ID 35 unitWeight).
- **mealCopyFormatter getSpecialUnitDisplay mais/polenta**: Fixed typo "2 polenti di mais" → "2 porzioni di polenta di mais".
- **mealCopyFormatter WHOLE_UNIT_WEIGHTS.tofu**: Corrected from `125` to `150` grams.
- **MealCard sodium display**: Added dedicated sodium column with 2000mg target reference in nutritional footer (grid extended from 4 to 5 columns).

## [2.12.181] - 2026-11-29

### Fixed
- **MealCard recipe coherence**: Fixed coherence between recipe names and preparations — recipe names now match the actual cooking instructions
- **MealCard generateRecipeName**: Moved generic `mainIngredientCount >= 3` fallback to AFTER meal-specific name chains, so specific names (e.g., "Frittata di patate con frutta fresca") are no longer overridden by generic "X con Y e Z" names
- **MealCard generateInstructions**: Added specific instruction branches for actual generated meal combinations:
  - Pranzo: `hasChicken && (hasRice || hasBread || hasPasta) && hasVeggies && hasNuts` — coherent single-dish recipe for pollo + mais + broccoli + mandorle
  - Cena: `hasTofu && hasBread && hasNuts && hasVeggies` — coherent recipe for tofu + pane integrale + noci + cavolini di Bruxelles
  - Added `hasCavolini` detection (cavolini di Bruxelles not previously matched by `hasBroccoli`)
- **MealCard ensureInstructionCoverage**: Fixed to respect recipe ⊆ meal constraint — no longer forces all meal ingredients into the recipe. Ingredients eaten as-is (fruit, nuts, seeds, olives, chocolate, yogurt) are skipped. Fixed grammar errors (removed incorrect articles: "la Arance" → "Arance", "i Mais dolce" → "Mais dolce", "la Noci" → "Noci", "la Mandorle" → "Mandorle")
- **MealCard generateRecipeName**: Added `hasMais` detection and specific lunch branch `hasChicken && hasMais && hasVeggies` → "Petto di pollo con mais e verdure"
- **MealCard generateInstructions**: Added `hasMais` detection and specific branch for pollo + carboidrato + verdure + frutta secca
- **MealCard generateRecipeName**: Added specific snack branch `hasBread && hasFruit && hasSeeds` → "Spuntino: Gallette con frutta e semi"
- **MealCard generateInstructions**: Added specific snack branch `hasBread && hasFruit && hasSeeds` for coherent instructions
- **MealCard generateRecipeName**: Added specific dinner branch `hasTofu && hasVeggies && hasNuts && hasBread` → "Tofu saltato con pane, noci e verdure"
- **MealCard ensureInstructionCoverage**: Added skip for `mais` (Mais dolce si mangia tal quale, non richiede preparazione dedicata)

## [2.12.180] - 2026-11-29
- **MealCard ensureInstructionCoverage**: Added lenient coverage check — generic "verdure"/"contorno" mentions now cover all vegetable ingredients in the meal

## [2.12.178] - 2026-11-28

### Fixed
- **mealGenerator**: Fixed breakfast fat pool - removed aglio (238b) and cipolla (239b) which are condiments/spices, not actual fats. Breakfast fat pool now contains only: mandorle (38), semi chia (39), semi zucca (40), noci (68), olive (72), sesamo/tahina (83)
- **mealGenerator**: Fixed breakfast fat portion generation to properly select from the filtered pool and generate valid portions
- **breakfastRealism.test**: Updated test expectations to match corrected breakfast fat pool

## [2.12.177] - 2026-11-28

### Added
- **Copy recipe button**: Added `handleCopyRecipe` callback in `RecipeDetail.tsx` using Clipboard API to copy recipe to clipboard with toast notification feedback
- **Improved recipe names**: Enhanced `generateRecipeName` in `MealCard.tsx` with more descriptive, real recipe names including:
  - Colazione: "Frittata di patate con frutta fresca" for eggs + potatoes + fruit
  - Pranzo: "Petto di pollo alla piastra con zucchine e pane" for chicken + zucchini + bread + nuts
  - Cena: "Tofu saltato con carote, noci e patate" for tofu + carrots + nuts + potatoes
- **Improved recipe instructions**: Enhanced `generateInstructions` in `MealCard.tsx` with more cohesive, real recipe steps:
  - Breakfast: Composite instructions for eggs + potatoes + fruit combinations
  - Snacks: Chocolate-based instructions for gallette with cioccolato + nuts/seeds
  - Dinner: Specific tofu + carrots + nuts + potatoes cooking instructions
  - Fixed composite breakfast / detailed instructions duplication issue
- **TypeScript**: Fixed unused variable errors and clean compile

### Fixed
- **TypeScript**: Fixed unused `food` variable in `RecipeDetail.tsx` line 188
- **TypeScript**: Added missing `hasCarrots` variable to `generateRecipeName` and removed unused `hasZucchini`

## [2.12.177] - 2026-11-28

### Fixed
- **MealCard**: `generateInstructions` now generates composite instructions for breakfast meals with 3+ main ingredients (e.g., eggs + potatoes + fruit + olives) instead of stopping at the first if/else match — all ingredients are now included in the preparation steps
- **FoodFilter**: InfoPopup now correctly shows `fodmap_medium` description for medium-FODMAP foods (previously defaulted to `fodmap_low`)
- **FodmapDetails**: InfoPopup now correctly shows `fodmap_medium` description for medium-FODMAP foods (previously defaulted to `fodmap_low`)

### Added
- **Three-tier FODMAP system**: Complete low/medium/high classification across the entire application
- **Translations**: Added `filter_badge_medium` and `fodmap_medium` keys in all 5 languages (it, en, de, es, fr)
- **infoPopups**: Added `'fodmap_medium'` to `INFO_KEYS` array
- **recipesData**: New `isRecipeFodmapSafe(recipe, allowMedium)` function — allows medium-FODMAP ingredients when `allowMedium=true`, otherwise requires all-low
- **foodsData**: Added 10 new medium-FODMAP foods with detailed `fodmapDetails` (Monash thresholds): Broccoli, Cavolfiore, Cavolini di Bruxelles, Piselli freschi, Mais dolce, Pesche, Prugne, Ciliegie, Aglio, Cipolla
- **breakfastRealism.test**: Updated Tofu comment (removed stale "sodo" reference)

## [2.12.176] - 2026-11-28

### Fixed
- **MealCard**: `generateRecipeName` no longer incorrectly includes "frutta secca" when meal contains only seeds (e.g., "semi di zucca") — separated `hasSeeds` from `hasNuts`; `hasNuts` now only matches true nuts (mandorle, noci, nocciole, anacardi, pistacchi)
- **MealCard**: `generateRecipeName` no longer triggers fruit-based names from "banana verde" alone — removed `'banana'` from `hasFruit` detection
- **MealCard**: `generateInstructions` no longer references hardcoded ingredients not in the meal (removed "salsa di soia e zenzero" from tofu instructions)
- **MealCard**: Removed redundant "Consumare subito per massimizzare freschezza e digeribilità" appended to every auto-generated recipe
- **RecipeDetail**: "Torna al pasto" button now navigates back to the specific MealCard in DietPlan (via `scrollToMeal` state) instead of always going to DietPlan top
- **RecipeDetail**: Removed non-functional "Salva al pasto" button and `handleSaveToMealPlan` (recipe is already part of the meal)

### Added
- **DietPlan**: Added `useLocation` hook and scroll-to-meal logic — when navigating back from RecipeDetail, the page smoothly scrolls to the originating MealCard
- **MealCard**: Added optional `id` prop applied to root div for scroll targeting

## [2.12.175] - 2026-11-28

### Fixed
- **MealCard**: `generateInstructions` now uses meal-type-specific blocks (COLAZIONE, SPUNTINI, PRANZO/CENA) instead of duplicate conditions — previously SPUNTINI conditions were duplicated from COLAZIONE section
- **MealCard**: `generateInstructions` now accepts `mealKey` parameter to enable proper meal-type routing
- **MealCard**: `generateRecipeName` now produces creative, meal-type-specific names (e.g., "Frittata di verdure con pane tostato", "Pasta con pesce e verdure", "Porridge di avena con frutta e frutta secca") instead of generic ingredient lists
- **MealCard**: Strict recipe matching logic — only returns predefined recipes when ALL recipe ingredients are in the meal (recipe ⊆ meal), otherwise auto-generates recipe from meal's actual ingredients

### Added
- **MealCard**: `findMatchingRecipe` now requires `recipePurity >= 1.0` (ALL recipe ingredients must be in the meal), with meal coverage not required
- **MealCard**: `generateRecipeName` produces creative names based on meal type and ingredient combinations
- **MealCard**: `generateInstructions` produces cohesive, ingredient-specific cooking sequences for each meal type

## [2.12.174] - 2026-11-28

### Fixed
- **MealCard**: `findMatchingRecipe` returned predefined recipes with ingredients not in the current meal (e.g., "spaghetti alle zucchine e menta" for a meal with petto di pollo, zucchine, pane integrale, mandorle) — added `mealCoverage >= 0.75` and `recipePurity >= 0.7` thresholds to require good ingredient overlap
- **RecipeDetail**: Inconsistent number rounding across nutritional displays — added `roundNutrition()` utility for consistent precision: calories/sodium as integers, macros at 1 decimal, micros at 2 decimals when < 1

### Added
- **MealCard**: Strict recipe matching logic — only returns predefined recipes when meal ingredients are well-represented AND recipe doesn't introduce many foreign ingredients; otherwise auto-generates recipe from meal's actual ingredients
- **RecipeDetail**: `roundNutrition()` function applied to Macro Summary Cards, Tab Nutrition, Macro Totali, Lista Ingredienti, FoodDetailModal Nutrition Details and Portion Info

## [2.12.173] - 2026-11-27

### Fixed
- **WorkoutDayCard**: Exercise names displayed in English due to non-existent i18n keys `workout_${id}_name` — fixed to use existing `workout_${id}` keys in both select options and alt text
- **WorkoutPlan**: Workout plan proposed only one exercise type per day — `planToDayPlans` now preserves all exercises from `buildPersonalizedPlan` output; `buildSuggestedPlan` and `handleExerciseChange` now populate the `exercises` array
- **MealCard**: `handleViewIngredientRecipe` navigated to any recipe containing the ingredient regardless of meal context — now only navigates if the clicked food is part of the current meal's recipe (`currentRecipe`); no navigation otherwise

### Added
- **WorkoutDayCard**: Multi-exercise list UI displaying all exercises for a day when `plan.exercises.length > 1`, with per-exercise duration

## [2.12.172] - 2026-11-27

### Changed
- **MealCard**: Header now displays the recipe name (found or auto-generated) instead of the plain meal name; clicking navigates to `RecipeDetail`
- **MealCard**: Removed hardcoded bulgur/pasta/riso exclusion from colazione recipe generation — relies on `mealSuitability: 'lunch_dinner'` via `filterPoolByMealSuitability()` in `mealGenerator.ts`
- **MealCard**: Improved `handleViewIngredientRecipe` matching — exact match first, then partial match with minimum 3-character length to avoid false positives
- **WorkoutDayCard**: Replaced raw strings (`plan.activity`, `🔥 ~{caloriesBurned} kcal`, `'No instructions available'`, category/difficulty/intensity) with i18n keys and fallbacks
- **WorkoutSummary**: Replaced raw strings (`generatedPlan.notes`, `kcal`, intensity) with i18n keys and fallbacks

### Added
- **MealCard**: `findOrCreateRecipeForMeal` creates virtual recipes from meal portions when no predefined recipe matches
- **MealCard**: `generateRecipeName` generates descriptive recipe names from meal ingredients
- **MealCard**: `generateInstructions` generates basic cooking instructions from meal ingredients
- **WorkoutDayCard**: Exercise GIF/Figure display with i18n support
- **WorkoutSummary**: Weekly calorie calculation and display

## [2.12.171] - 2026-11-26

### Fixed
- **i18n**: Missing translation keys for workout exercises, categories, and equipment types
- **WorkoutPlan**: Equipment filter not properly initialized from saved settings
- **MealCard**: Recipe navigation not working for custom/auto-generated recipes

### Added
- **i18n**: Complete translation coverage for all 5 languages (it, en, de, es, fr)
- **WorkoutPlan**: Equipment filter with multi-select support
- **MealCard**: Temp recipe storage pattern for auto-generated recipes

## [2.12.170] - 2026-11-25

### Fixed
- **MealGenerator**: Fat calculation using wrong property name (`fats` vs `fat`)
- **MealGenerator**: Double-scaling bug in fat portion generation
- **NutritionCalculator**: Wrong property name (`totalFat` vs `totalFats`)
- **RecipesData**: `createPortion()` using wrong property name (`fats` vs `fat`)

### Added
- **FoodsData**: New food IDs (43, 44, 60, 65, 66) for recipe compatibility
- **MealGenerator**: Omega-3 recommendations for fish and nuts
- **MealGenerator**: Seasonality filtering for fruits and vegetables

## [2.12.168] - 2026-11-24

### Fixed
- **MealGenerator**: Breakfast fat pool filtering to exclude EVO oil
- **MealGenerator**: Meal suitability filtering for lunch/dinner only foods
- **MealGenerator**: Portion size threshold (IRRELEVANT_THRESHOLD_GRAMS = 5)

### Added
- **MealGenerator**: Unit type support for precise measurements (cucchiaini, cucchiai)
- **MealGenerator**: Food separation for similar items (mais fresco vs polenta)
- **MealGenerator**: Temp recipe pattern for virtual recipes

## [2.12.166] - 2026-11-23

### Fixed
- **Navigation**: React Router v7 compatibility with CustomEvent fallback
- **DayNavigator**: Calendar day matching using dayIndex instead of date string
- **i18n**: HttpBackend loading only active language bundle

### Added
- **Navigation**: `navigateTo()` utility with CustomEvent dispatch
- **DayNavigator**: Double-click to change start date
- **i18n**: Translation version cache-busting

## [2.12.164] - 2026-11-22

### Fixed
- **Tailwind**: Vertical spacing using logical properties (margin-block-*)
- **FoodFilter**: Matching both localized names and raw food names
- **FoodsData**: Missing `sugar` field in nutrition objects

### Added
- **FoodFilter**: Improved search with localized name support
- **FoodsData**: Complete nutrition data for all foods
- **RecipesData**: Recipe database with 50+ predefined recipes