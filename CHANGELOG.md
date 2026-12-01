## [2.12.206] - 2026-12-01

### Fixed
- Removed unused variable `SNACK_PROTEIN_POOL` in mealGenerator.ts to resolve ESLint error
- Changed `let carbCaloriesNeeded` to `const` in mealGenerator.ts (line 1804) to resolve ESLint error

All 212 tests passing.

## [2.12.205] - 2026-12-01

### Fixed
- Removed unused variable `isIbsNone` in mealGenerator.ts to resolve ESLint error
- Removed unused variables `isIBSC` and `isIBSM` in nutritionEngine.ts to resolve ESLint error

All 212 tests passing.


## [2.12.204] - 2026-12-01

### Fixed
- **CRITICAL FIX**: Bumped `useDietPlan` localStorage cache VERSION from 12 to 13 to force complete diet plan regeneration after IBS-D protein/fiber cap fix
- **CRITICAL FIX**: IBS-D protein cap now correctly applied - normalized `ibsType` comparison to handle case-insensitive matching (e.g., 'IBS-D', 'ibs-d', 'Ibs-D')
- **CRITICAL FIX**: IBS-D fiber cap (25g daily) now properly checked with normalized `ibsType` matching
- Added NaN/undefined validation for carbs calculation in nutritionEngine.ts when fiber exceeds IBS-D limits
- All IBS-D checks now use normalized `ibsType` for consistent behavior across mealGenerator.ts and nutritionEngine.ts

### Changed
- Updated `ibsRecommendationKey` logic in nutritionEngine.ts to handle normalized IBS type matching
- Updated all `userData?.ibsType === 'IBS-D'` comparisons to use normalized comparison via `isIBSD` variable

All 211 tests passing.


## [2.12.203] - 2026-12-01

### Fixed
- **CRITICAL FIX**: Bumped `useDietPlan` localStorage cache VERSION from 7 to 12 to force complete diet plan regeneration after fiber limit fix
- IBS-D fiber cap corrected to 25g daily total (was 30g), now properly distributed per meals
- Added arances (id '27') to snack carb pool for breakfast compatibility
- Excluded potatoes (patate) from breakfast pool to prevent repetition in meal generation
- Added NaN/undefined validation for carbs calculation when fiber exceeds IBS-D limits
- Fixed `regenerateDays()` to sync `mealCount` from `newUserData?.mealCount` to `userPreferences.mealCount`

### Changed
- Updated carbs calculation in mealGenerator.ts to handle edge cases with fiber limits gracefully
- Updated test suite to reflect VERSION=12 localStorage caching behavior

All 211 tests passing.


## [2.12.202] - 2026-12-01

### Fixed
- Pesche (ID 134) portion display now shows whole-unit count with expected weight (150g each), matching other fruits like arance and banane
- Removed unused `withRetry` import from `tests/e2e/diet-plan.spec.ts`

### Added
- Support for pesche (peaches) whole-unit display in `mealCopyFormatter.ts` and `mealGenerator.ts`
- Test coverage for pesche portion display in multiple weight scenarios (150g, 200g, 45g)


## [2.12.201] - 2026-12-01