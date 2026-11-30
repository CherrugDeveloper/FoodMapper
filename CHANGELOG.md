## [2.12.199] - 2026-11-30

### Fixed
- Fixed unit-to-gram conversion for portion editing - when editing "1" for foods like arance (150g) or lattina di tonno (165g), the system now correctly converts to grams instead of treating as 1g
- Fixed Effect A in `DayNavigator.tsx` to sync `viewDate` from `state.startDate` instead of `currentDay?.date`, resolving calendar synchronization issues
- Fixed double-clicking day cells test failures in `uiChanges.test.tsx` by using fixed dates instead of dynamic `todayStr`

### Added
- Added `src/utils/portionConversion.ts` module with `WHOLE_UNITS`, `WHOLE_UNIT_WEIGHTS`, `FOOD_SPECIFIC_WEIGHTS` constants and `convertUnitsToGrams()` and `getUnitNameForFood()` helper functions

## [2.12.198] - 2026-11-30

### Fixed
- Fixed zero portion display issue in meal plan interface - portions with 0 cucchiai, 0 fette, 0 uova no longer shown
- Fixed `snapToWholeUnits()` to round grams instead of returning `units: 0` for foods below minimum threshold
- Added `isZeroPortion()` helper function to consistently filter zero-value portions across meal generator, copy formatter, and MealCard components
- Updated meal plan filtering to exclude portions with grams < 5 (IRRELEVANT_THRESHOLD)

## [2.12.197] - 2026-11-30

### Changed
- **mealGenerator SNACK_PROTEIN_POOL**: Added ID 168 (Tonno in scatola) — snack proteico pratico, idrocolla
- **mealGenerator SNACK_CARB_POOL**: Added IDs 151 (Crackers di riso) e 29 (Banana) per maggiore varietà negli snack
- **mealGenerator unitMap**: Updated comments with food names for clarity (e.g., ID 15 è Quinoa, non Arance)
- Bumped version in package.json from 2.12.196 to 2.12.197

## [2.12.196] - 2026-11-30

### Fixed
- WebKit E2E compatibility: resolved element detachment and navigation timing issues in tests/e2e/diet-plan.spec.ts, tests/e2e/diary.spec.ts, tests/e2e/i18n.spec.ts, and tests/e2e/fixtures.ts

### Changed
- Bumped version in package.json from 2.12.195 to 2.12.196