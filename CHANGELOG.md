## [2.12.202] - 2026-12-01

### Fixed
- Pesche (ID 134) portion display now shows whole-unit count with expected weight (150g each), matching other fruits like arance and banane
- Removed unused `withRetry` import from `tests/e2e/diet-plan.spec.ts`

### Added
- Support for pesche (peaches) whole-unit display in `mealCopyFormatter.ts` and `mealGenerator.ts`
- Test coverage for pesche portion display in multiple weight scenarios (150g, 200g, 45g)


## [2.12.201] - 2026-12-01

### Fixed
- PWA icon not loading in Chrome — manifest only declared SVG icons which Chrome doesn't support; added PNG raster icons (192×192, 512×512) as primary with SVG fallback
- Updated `apple-touch-icon` in `index.html` to reference PNG icons instead of SVG
- Tuna can weight corrected from 165g to 80g across `mealCopyFormatter.ts`, `portionConversion.ts` and all related display/conversion logic
- Orange portion display no longer shows raw grams (e.g., "1 arancia (da ~127g)") — now shows clean unit count only ("1 arancia" / "2 arance")
- IBS-D protein target distribution now correctly applies per-meal caps (1.4 g/kg without biohacking, 1.6 g/kg with biohacking)
- Users without IBS (ibsType === 'none') now use calculated protein targets (1.6-2.2 g/kg) instead of being incorrectly capped at 1.4 g/kg

### Added
- Zucchine portion display with whole-unit count and expected weight (150g each)
- Gallette di riso portion display with whole-unit count (10g each)
- Avena portion display rounded to nearest 5g multiple

### Changed
- `useDietPlan` localStorage cache VERSION bumped from 9 to 11 to force plan regeneration after protein target fixes

## [2.12.200] - 2026-12-01

### Fixed
- PWA Icon: added PNG versions (192x192, 512x512) for Chrome compatibility
- Tonno weight: updated standard lattina weight from 165g to 80g
- Portion display: added specific rules for zucchine, gallette di riso, avena; removed gram display for arance
- Language: fixed "lattite" plural typo for tuna cans

### Added
- None

### Changed
- Bumped version in package.json from 2.12.199 to 2.12.200

## [2.12.199] - 2026-11-30

### Fixed
- Fixed unit-to-gram conversion for portion editing - when editing "1" for foods like arance (150g) or lattina di tonno (80g), the system now correctly converts to grams instead of treating as 1g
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