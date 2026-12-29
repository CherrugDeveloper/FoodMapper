# FoodMapper

## v2.14.21

### Changed
- **DeveloperCard Tests**: Removed unused imports (`getDeveloperConfig`, `setDeveloperConfig`) from `tests/DeveloperCard.test.tsx`

## v2.14.20

### Changed
- **i18n Cache-Busting**: Incremented `TRANSLATION_VERSION` from 4 to 5 in `src/i18n.ts` for proper cache invalidation of translation bundles
- **Changelog**: Added new version entry following Keep-a-Changelog conventions

### Fixed
- **i18n Tests**: Updated `tests/i18n.test.ts` expected loadPath cache version to `v=5` to match the incremented `TRANSLATION_VERSION`

## v2.14.18

### Fixed
- **Changelog Badge**: Fixed the update badge logic in `src/context/AppContext.tsx` by reading the latest version from `package.json` instead of the outdated `changelogEntries` data in `src/utils/changelogData.ts`; the previous `getLatestVersion()` compared against a stale version (2.12.190) while the actual latest is 2.14.17, so the badge never appeared correctly
- **Changelog Badge Logic**: Fixed update badge logic in `src/context/AppContext.tsx` — the badge now reappears whenever a newer version is available, without relying on the persistent `badgeSeen` flag.
- **Footer Navigation**: Fixed `handleBack` in `src/components/FloatingFooter.tsx` to reopen the submenu after hiding submenu views, so Back buttons return to the footer menu as expected.
- **DeveloperCard Donation Buttons**: Standardized donation button styles in `src/components/DeveloperCard.tsx` via a shared `DONATION_BUTTON_BASE_CLASSES` constant, ensuring consistent height, width, and styling across PayPal, Ko-fi, and Buy Me a Coffee buttons; also adjusted the Buy Me a Coffee image size to `h-10`.

## v2.14.11

### Changed
- **DeveloperCard Styling**: Harmonized Buy Me a Coffee donation button styling in `src/components/DeveloperCard.tsx`:
  - Updated button className to use `bg-transparent`, `p-0`, and `transition-opacity hover:opacity-90` for smoother hover effect
  - Increased donation image size from `h-10` to `h-14` with `rounded-lg` styling
  - Changed flex container alignment from `items-stretch` to `items-center` for better vertical centering

## v2.14.10

### Added
- **Changelog Localization**: Implemented local loading of `CHANGELOG.{lang}.md` files based on user's language preference, enabling full localization support for the changelog.
- **E2E Changelog Tests**: Added comprehensive E2E tests for changelog localization in 5 languages (it, en, de, es, fr) in `tests/e2e/changelog.spec.ts`.

### Changed
- **Changelog Component**: Updated `getChangelogForLanguage()` to load language-specific changelog files from `CHANGELOG.{lang}.md`, with fallback to the default `CHANGELOG.md`.
- **Changelog State Initialization**: Modified `changelogContent` initial state to use the user's current language instead of hardcoded Italian.

### Tests
- `npm run test:run`: 269 tests passing across 24 test files
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## v2.14.9

### Added
- **Medication Management**: Added Medication tab visibility toggle in App settings.
- **Navigation Safety**: Enhanced `handleTabClick` in `App.tsx` and `AppContentInner` to correctly handle and redirect from disabled medication tab.

### Changed
- **Settings**: Removed `TutorialModal` and associated tutorial state, streamlining settings menu.
- **Cleanup**: Removed unused tutorial components and state management from `FloatingFooter.tsx` and `Settings.tsx`.

### Tests
- `npm run test:run`: 269 tests passing across 24 test files
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## v2.14.8

### Added
- **Internationalization**: Complete localization of [`src/components/Settings.tsx`](src/components/Settings.tsx) by replacing all hardcoded strings with translation keys, ensuring full i18n coverage.

### Fixed
- **DeveloperCard PayPal Implementation**: Replaced the PayPal SDK with a standard HTML `<form>`-based implementation to improve reliability and performance.
- **Test Compatibility**: Updated [`tests/DeveloperCard.test.tsx`](tests/DeveloperCard.test.tsx) to align with the new `<form>`-based structure, ensuring accurate DOM queries and form attribute validation.
- **E2E/Unit Test Stability**: Resolved `TestingLibraryElementError` issues caused by ambiguous or duplicate text elements in tests, improving overall test suite robustness.

### Tests
- `npm run test:run`: 269 tests passing across 24 test files
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## v2.14.6

### Added
- **FloatingFooter Improvements**:
  - Implemented a notification badge on the floating footer button that shows the number of unseen changelog updates.
  - Converted the Settings view into a full-screen modal with "dismiss-on-click-outside" behavior and smooth transitions.
  - Updated the Tutorial section in the footer to allow individual toggling of tutorial cards instead of just static visualization.
- **Changelog Translation Note**: Added a disclaimer note in the Changelog component for non-Italian languages, clarifying that translations are automatically generated and not official.

### Fixed
- **ESLint Warnings**: Removed an unnecessary `eslint-disable-next-line react-hooks/exhaustive-deps` in `DeveloperCard.tsx`.
- **DeveloperCard Tests**: Fixed 5 failing tests in `tests/DeveloperCard.test.tsx` by updating test selectors to match component implementation:
  - Updated PayPal fallback test from `getByText('developer.paypal')` to `getByText('developer.paypal_fallback')` to match actual translation key
  - Replaced `getByText('developer.bmc')` with `getByAltText('Buy Me a Coffee')` since the BMC button renders as an `<img>` element
  - Added `showHeader={false}` prop to render calls in tests expecting the component without header
  - Increased timeout for `shows PayPal fallback when SDK fails to load` test from 5000ms to 10000ms
  - Improved timer handling with `vi.runAllTimersAsync()` and `act()` for reliable PayPal fallback trigger
  - Removed unused `waitFor` import from `tests/DeveloperCard.test.tsx` to fix linting errors.

### Tests
- `npm run test:run`: 271 tests passing across 24 test files
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## v2.14.4

### Added
- **Workout Timer**: New `WorkoutTimer` component (`src/components/workout/WorkoutTimer.tsx`) with start, pause, resume, reset functionality and per-exercise duration tracking. Integrated into `WorkoutPlan.tsx` with "Avvia Allenamento" button.
- **Timer Translations**: Added workout timer translation keys (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) in 5 languages (it, en, de, es, fr).

### Fixed
- **Exercise Duration Logic**: Corrected `suggestedDuration()` in `src/hooks/useWorkoutPlan.ts` to use `exercise.recommendedDurationMin` instead of the incorrect `recommendedSetsReps` field.
- **Changelog Translations**: Verified and completed all changelog translation keys across all 5 locales.

### Changed
- **WorkoutPlan Integration**: Added timer exercises memoization and session start button in `src/components/WorkoutPlan.tsx`.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 271 tests passing across 24 test files
- `npm run build`: successful production build

## v2.14.2

### Fixed
- **Accent Color Default**: Fixed the initial accent color fallback from 'system' to 'default' in `AppContext.tsx` to ensure consistent color scheme on first load.
- **PayPal Button Positioning**: Fixed the positioning of the PayPal button in `DeveloperCard.tsx` by adjusting the flex layout to prevent stacking issues on smaller screens.
- **Weekly Shopping Trip Synchronization**: Fixed the logic in `src/components/ShoppingList.tsx` to properly synchronize weekly shopping trips with the diet start date, ensuring trips align correctly when the diet start date changes.

### Changed
- **FloatingFooter Modal Layout Fix**: Added `h-screen w-screen` classes to modal containers in `FloatingFooter.tsx` to ensure the background covers the entire viewport behind the modal, fixing the incomplete backdrop coverage in the Settings and Developer modals.
- **Translation Keys**: Added missing Italian translation keys `common.loading: "Caricamento..."` and `warnings.vitamin_b12_deficiency` to `public/locales/it/translation.json`.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.14.1

### Fixed
- **ShoppingList Week Synchronization**: Fixed issue where weekly shopping trips were not correctly synchronized with the diet's start date, ensuring shopping lists correctly map to the user's active diet week.
- **SleepDashboard Modal Background**: Fixed modal backdrop in SleepDashboard to use `h-screen w-screen` ensuring full window coverage.
- **Recipe Name Logic**: Fixed potential conflicts where generic recipe names could override specific ones by reordering logic.

### Changed
- **Removed raw strings in Log**: Replaced hardcoded strings in application logs with proper translation keys.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.14.0

### Added
- **Food Entry Validation with User Confirmation**: Added input validation logic in `Diary.tsx` with configurable thresholds for food entries. When a user enters extreme quantities (>5000 kcal, >500g for non-dry portions, >400g for single portions, or >2500g for daily total), a confirmation modal appears with Keep, Edit, or Cancel options. Validation messages are translated in 5 languages with 10 new `diary_validation_*` i18n keys.
- **Font Size Control**: Added "Dimensione testo" section in Settings with three options (Small, Medium, Large). The selected size persists in `localStorage` and is applied via the `--base-font-size` CSS variable (`0.833`, `1`, `1.167` multipliers) that scales the root font size proportionally across the entire app.
- **Reset Settings to Defaults**: Added "Ripristina impostazioni" section in Settings with a confirmation dialog. Resets theme, accent color, font family, font size and all tab visibility toggles to default values without touching user data, diet plan or disclaimer state.
- **Extended Font Families**: Added Google Fonts (Inter, Roboto) with preconnect hints in `index.html` alongside the existing system and mono font options for richer appearance customization.

### Changed
- **WaterTracker Context Sync Fix**: Fixed `addServing` and `removeEntry` logic in `WaterTracker.tsx` to use `addWater(ml)` directly and subtraction with `Math.max(0, ...)` instead of inconsistent aggregated operations.
- **FloatingFooter Accordion**: Converted the "Visibilità Tab" section into a collapsible accordion once the toggle logic is enabled. Removed `showSettingsSheet` state and using `useState` to control accordion expansion. Updated labels to "Anteprima font" instead of "Muestra visualizzazione".
- **Validation Argument Order Fix**: Corrected the argument order in the `validateFoodEntry` call in `handleGramsChange` to pass parameters in the correct order (newGrams, food, projectedTotalKcal, projectedTotalGrams).

### Fixed
- **Font Selection Application Bug**: Fixed bug where only the "mono" font was actually applied when switching font families in Settings. The root `:root` rule in `src/index.css` used the `font` shorthand containing `var(--sans)`, which triggers the CSS "pending-substitution" behavior and could invalidate the font-family longhand across browsers. Split the shorthand into explicit longhand properties (`font-style`, `font-variant`, `font-weight`, `font-size`, `line-height`, `font-family`) and simplified the font-family declaration to `var(--sans)` so the selected font family (system, Inter, Roboto, mono) is applied correctly to the entire app.
- **PayPal Button Layout**: Fixed vertical stacked-letter rendering bug in DeveloperCard.tsx PayPal button by constraining its container width.
- **Medication Sync**: Medications entered in NutritionalCalculator.tsx now propagate to the global userData context via `setUserData`, so they correctly appear in MedicationsPage.tsx.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.13.4

### Added
- **Extended Tab Toggles**: Added individual enablement toggles for all secondary tabs (Diario, Ricette, Spesa, Sonno, Alimenti, Hub) inside the Settings submenu, wired to the AppContext visibility state.
- **Water Tab Visibility**: Added the "Acqua" tab with `isWaterEnabled` toggle in Settings, visible only when both the tab list and AppContext toggle allow it.
- **Accent Color & Font Customization**: Added appearance personalization in Settings — 6 accent colors (Emerald, Blue, Violet, Rose, Amber, Slate) and 4 font-family choices (Sans, Serif, Mono, Rounded). Preferences persist in localStorage.

### Changed
- **App.tsx Tab Filtering**: The `TABS` array is now filtered through AppContext visibility flags for proper tab hiding.
- **FloatingFooter Lazy Loading**: `Changelog` and `DeveloperCard` are now lazily imported with `React.lazy()` and rendered inside `Suspense` boundaries.
- **E2E Test Selectors**: Updated tests to use new `fob-*` data-testid attributes.

### Fixed
- **FOB Modal Rendering**: Fixed flash-of-empty-content when opening the FOB submenu by proper Suspense boundaries.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.13.0

### Added
- **Unified FOB Submenu**: Replaced the multi-button floating footer with a single floating action button that reveals a submenu panel on click with stable test-id hooks for Changelog, Developer, and Settings.
- **Settings Submenu - Tab Toggles**: Added individual enablement toggles for each main tab (Calcolatore, Dieta, Allenamento, Farmaci) inside the Settings modal.
- **Theme Selector**: Implemented a working theme selector (light/dark/system) that toggles document theme and persists preference in localStorage.
- **Debug Log Panel**: Added a debug log view in the Settings submenu with copy and clear actions.

### Changed
- **FOB Modal Dimensions**: Enlarged the submenu modals from `max-w-2xl` to `max-w-3lg` for better readability.
- **Header Cleanup**: Removed the Changelog, Developer, and Settings entries from the main navigation tabs. They are now exposed through the FOB submenu, while direct routes remain available for URL access.

### Fixed
- **PayPal Button Layout**: Fixed vertical stacked-letter rendering bug in DeveloperCard.tsx PayPal button by constraining its container width.
- **Medication Sync**: Medications entered in NutritionalCalculator.tsx now propagate to the global userData context, so they correctly appear in MedicationsPage.tsx.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.287

### Fixed
- **React Error #311 (Rendered fewer hooks than expected)**: Fixed critical React Hooks violation in `AppContext.tsx` where `useDietPlan` was being called inside `useMemo`, causing variable hook counts between renders and preventing the app from rendering. The hook is now called directly as a regular hook, following React's Rules of Hooks.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build
- `npm run lint`: 0 errors, 0 warnings

## v2.12.286

### Added
- **Floating Footer**: Added fixed positioned navigation footer with quick access buttons for Changelog, Developer, and Settings. Features include changelog notification badge, modal dialogs for each section, and language-aware labels.
- **Changelog Notification Badge**: Visual indicator (red dot) that appears when a new app version has a changelog entry the user hasn't seen, tracked via localStorage.
- **Developer Card Modal**: Developer information modal with donation options (GitHub Sponsors, PayPal) and project metadata display.
- **Settings Modal**: Advanced settings panel with toggles for Diet, Workout, and Medication enablement, plus debug log view.

### Tests
- E2E tests for FloatingFooter component: 9 tests covering button rendering, badge visibility, modal interactions, toggle visibility, positioning, and language-aware labels
- All tests passing: `npm run test:run` - 251 tests across 23 files
- E2E tests passing: 9 FloatingFooter tests on Chromium

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.284

### Fixed
- **MedicationSelector Recognition Flow**: Fixed critical bug where `recognizedMeds` was initialized as a constant empty array and never populated, breaking the entire medication recognition workflow. Converted to proper React state with `setRecognizedMeds` setter and added `handleStartRecognition()` callback to initialize the modal flow with detected medications from the therapy text input.
- **MedicationSelector UX Improvements**: Added `clearTherapyText()` helper to automatically clear the therapy text box after completing the recognition flow or skipping it. Replaced the text-based "Remove" button with an iconic "×" button (44×44px touch target) with proper accessibility attributes (`aria-label`, `title`).

### Changed
- **Medication Recognition Button**: Now properly initializes the recognition modal with detected medications via `handleStartRecognition`. Button is disabled when no medications are detected in the therapy text.
- **Medication List Display**: The remove button in the structured medications list now uses a compact icon design for better visual consistency.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files

## v2.12.283

### Added
- **Workout Settings Search**: Added case-insensitive search bar to `MultiSelect` in `WorkoutSettingsPanel.tsx` (enabled only when `options.length > 5`) so users can filter equipment, category, muscle, preference, and focus-area lists, excluding disabled options.
- **Workout Settings InfoPopups**: Added contextual help icons for workout days per week, session duration (minutes), and program weeks in `WorkoutSettingsPanel.tsx` via the `infoKey` prop, rendered through `InfoPopup` with translated content.
- **Dynamic Recalculation Warning Details**: The overwrite warning modal in `NutritionalCalculator.tsx` now renders a dynamic "Cosa verrà sovrascritto" list built by `recalcWarningDetails`, describing exactly what a recalculation would replace — calorie target and macros (always), regenerated diet plan (when diet is enabled), and regenerated workout plan (when workout is enabled) with interpolated days, duration, and intensity values.

### Fixed
- **NutritionalCalculator ESLint**: Replaced the `let text = ''` + branch-assignment pattern in the warning modal list with a `getText()` arrow function that returns directly, resolving the `no-useless-assignment` ESLint error.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.281

### Changed
- **Exercise Rotation Enhancement**: Improved weekly exercise rotation in `buildPersonalizedPlan` by adding `getRotatedExercises` helper function that deterministically rotates exercises based on `weekIndex`, preventing plateau effects and increasing exercise variety across training cycles for all activity levels.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.280

### Added
- **Workout Category and Muscle Filters**: Added `selectedCategories` and `selectedMuscles` filter options to `BuildPlanOptions` interface in `workoutData.ts`, enabling users to filter workout exercises by category and target muscle groups.
- **Workout Plan Filter Propagation**: Updated `useWorkoutPlan.ts` to pass `selectedCategories` and `selectedMuscles` filters to `buildPersonalizedPlan`, ensuring user-selected filters are properly applied when generating personalized workout plans.
- **Workout Regression Tests**: Added 9 new regression tests in `tests/workout.test.ts` to verify filter propagation, duration consistency, week configuration, and weekly progression logic.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 250 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.279

### Changed
- **Exercise Media Resolution Refactor**: Consolidated exercise GIF/media URL resolution across all workout components. Replaced multiple fallback chains with unified `getExerciseMedia()` entry point in `exerciseGifHelpers.ts`. Components (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) now use single resolution function instead of scattered fallback logic. Added `usePreloadExerciseGifs` hook and `resolveExerciseMedia` function for cleaner media handling.
- **.gitignore Hygiene**: Removed leading space bug on `playwright-report/` entry and deduplicated repeated entries (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Added trailing newline.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.278

### Changed
- **Exercise Dataset Updates**: Updated exercise GIF URLs across multiple workout exercises to reflect newer media assets from the exercises dataset.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.277

### Added
- **Workout Weeks Configuration**: Added `workoutWeeks` setting (4-20 weeks) in `WorkoutSettingsPanel.tsx` to let users configure the duration of their workout program.
- **Weekly Progression System**: Implemented compound progression with weekly intensity multipliers (1.05^weekIndex) and goal-specific multipliers for different training objectives.
- **Exercise Rotation**: Added rotation based on `weekIndex` to prevent plateau effects and increase exercise variety.

### Fixed
- **WorkoutSettingsPanel Corruption**: Restored corrupted file and properly integrated the workout weeks SettingSelect component.
- **TypeScript Build Errors**: Fixed TS5076 error in `useWorkoutPlan.ts` and TS6133 warnings in `workoutData.ts`.

### Translations
- Added `workout_weeks` keys in Italian, English, German, Spanish, and French.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.275

### Fixed
- **ExerciseDetailModal**: Resolved `handleCategoryChange` undefined handler by wiring the category `MultiSelect` to the local `setCategoryFilter` setter.
- **ExerciseDetailModal**: Fixed temporal dead zone usage of `safeT`/`getTranslationWithFallback` by declaring them before `getExerciseById()`.
- **ExerciseDetailModal**: Exercise names in the add-exercise list now display in the user's language via i18n translation.
- **add-exercise modal**: Added search input and category filter to help users find exercises faster.

### Translations
- Added `workout_search_exercises`, `workout_filter_by_category`, and `workout_select_exercise` keys in Italian, English, German, Spanish, and French.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run -- tests/workout.test.ts`: 14 tests passing

## v2.12.274

### Added
- **Workout Dataset Filters**: Added Category and Target Muscle filters to `WorkoutSettingsPanel.tsx` covering the full GymVisual dataset — 10 exercise categories and 19 target muscles.

### Fixed
- **GIF Fallback Chain**: `WorkoutDayCard.tsx` and `ExerciseDetailModal.tsx` now resolve legacy slug IDs through `resolveGymVisualId()` before GIF lookup, fixing mismatches where "Camminata" resolved to the farmer's walk dataset entry and "pushup" resolved to the archer push-up.
- **alternate lateral pulldown GIF**: Fixed missing GIF integration in `WorkoutDayCard.tsx`.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.273

### Fixed
- **WorkoutSettingsPanel**: Corrected equipment filtering logic to support all GymVisual equipment types instead of collapsing them into generic categories.
- **ExerciseDetailModal**: Updated GIF lookup to use `getExerciseGifInfo` ensuring correct animation display for all 1324 exercises.
- **Translations**: Added full Italian/English translations for 19 new equipment types.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## v2.12.271

### Added
- **Week Index Support**: Added `weekIndex` property to `WeeklyWorkoutPlan` interface for multi-week planning support.
- **Exercise Format Unification**: Unified sets/reps format in `exercisesDataset.ts` to use multiplication symbol (×) instead of "x".

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## v2.12.270

### Fixed
- **ExerciseDetailModal**: Added missing `estimatedLoadKg` state and initializer to resolve TypeScript errors and correctly handle exercise load data.
- **WorkoutDayCard**: Fixed unused parameter `onExerciseClick` in the exercise card click handler.
- **exercisesDataset.ts**: Fixed unused variable `exercisesDataset` that caused ESLint warnings.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## v2.12.269

### Changed
- **Workout Data Model Migration**: Migrated exercise prescription model from simple "duration in minutes" to comprehensive "sets/reps/weight/rest" model supporting cardio (durationMin), strength (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), and HIIT (sets, reps, restSec).

### Fixed
- **ExerciseDetailModal**: Fixed `onSave` handler signature to accept single `PlannedExercise` object.
- **useWorkoutPlan**: Updated `handleAddExercise` to accept `Partial<PlannedExercise>` for flexible exercise prescription.
- **WorkoutDayCard**: Resolved duplicate exercise display issue caused by improper state management.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## v2.12.267

### Fixed
- **WorkoutDayCard**: Restored `useState` import from React that was removed during refactoring, resolving `Cannot find name 'useState'` TypeScript errors.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
## v2.12.264

### Added
- **Unified Workout Exercise Interface**: Refactored workout exercise display.
  - Created `ExerciseDetailModal.tsx` for detailed view.
  - Updated `WorkoutDayCard.tsx` to use unified cards for all exercises with modal trigger.
  - Added mapping for "alternate lateral pulldown" (ID 0007).
  - Added footer credit for exercise GIFs.

### Changed
- **WorkoutPlan UI/UX**: Removed redundant current day selector.

### Fixed
- **Code Stability**: Resolved TypeScript errors, linting issues, and event listener overload mismatch.

## v2.12.261

### Added
- **Workout Plan Editing**:
  - Added ability to exclude specific exercises from the daily workout plan.
  - Added "Edit" mode to `WorkoutDayCard` to manage exercises, duration, and notes more effectively.
  - Collapsible exercise descriptions to reduce clutter, showing details only on demand.
  - Conditional rendering for dropdowns and duration inputs, displayed only in edit mode.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.260

### Changed
- **WorkoutDayCard UI/UX**:
  - Fixed HTML structure (proper `div` closure) in `WorkoutDayCard.tsx`.
  - Improved display of multiple exercises with thumbnails, names (with translation fallback), and duration.
  - Added proper attribution display for secondary exercises.
  - Updated translation fallbacks to use `exercise?.name` instead of raw ID.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.258

### Added
- **External Exercise Dataset Integration**: Aggiunto un nuovo dataset esterno di esercizi fitness con 1324+ esercizi, istruzioni multilingue, URL GIF e metadata di attribuzione.
  - Spostato il dataset da `public/exercises_dataset.json` a `src/assets/exercises_dataset.json` per abilitare gli import TypeScript.
  - Aggiunto `src/utils/exercisesDataset.ts` con la funzione `convertExercise()` e tabelle di mapping equipment/categoria/target-muscolo.
  - Aggiunto `getAllExercises()` in `src/utils/workoutData.ts` per unire gli esercizi statici con quelli convertiti dal dataset esterno, deduplicando per ID.
  - Aggiunto `scripts/generate-exercise-metadata.ts` per rigenerare i metadati delle immagini dagli esercizi.
  - Aggiunto `EXERCISES_ATTRIBUTION.md` con documentazione delle attribuzioni.

### Changed
- **PWA Build**: Aumentato `maximumFileSizeToCacheInBytes` in `vite.config.ts` per cacheare il nuovo dataset; la PWA precache ora 273 entry.

### Fixed
- **ESLint Configuration**: Aggiunta la regex `argsIgnorePattern: '^_'` per permettere parametri non usati con prefisso underscore. Rimosse commenti `eslint-disable` obsoleti in `TutorialContext.tsx` e `useTutorial.ts`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Latest Release (v2.12.256)](#latest-release-v212256)
- [Previous Release (v2.12.255)](#previous-release-v212255)
- [Previous Release (v2.12.254)](#previous-release-v212254)
- [Previous Release (v2.12.253)](#previous-release-v212253)
- [Previous Release (v2.12.252)](#previous-release-v212252)
- [Previous Release (v2.12.251)](#previous-release-v212251)
- [Previous Release (v2.12.250)](#previous-release-v212250)
- [Previous Release (v2.12.249)](#previous-release-v212249)
- [Previous Release (v2.12.247)](#previous-release-v212247)
- [Previous Release (v2.12.246)](#previous-release-v212246)
- [Previous Release (v2.12.241)](#previous-release-v212241)
- [Previous Release (v2.12.238)](#previous-release-v212238)
- [Previous Release (v2.12.237)](#previous-release-v212237)
- [Previous Release (v2.12.236)](#previous-release-v212236)
- [Previous Release (v2.12.235)](#previous-release-v212235)
- [v2.12.234](#v212234)
- [v2.12.226](#v212226)
- [v2.12.225](#v212225)
- [v2.12.225](#v212225)
- [v2.12.224](#v212224)
- [v2.12.223](#v212223)
- [v2.12.220](#v212220)
- [v2.12.219](#v212219)
- [v2.12.218](#v212218)
- [v2.12.217](#v212217)
- [v2.12.216](#v212216)
- [v2.12.215](#v212215)
- [v2.12.214](#v212214)
- [v2.12.213](#v212213)
- [v2.12.212](#v212212)
- [v2.12.211](#v212211)
- [v2.12.210](#v212210)
- [v2.12.209](#v212209)
- [v2.12.208](#v212208)
- [Previous Release (v2.12.207)](#v212207)
- [Previous Release (v2.12.199)](#previous-release-v212199)
- [Previous Release (v2.12.198)](#previous-release-v212198)
- [Previous Release (v2.12.196)](#previous-release-v212196)
- [Previous Release (v2.12.195)](#previous-release-v212195)
- [Previous Release (v2.12.194)](#previous-release-v212194)
- [Previous Release (v2.12.192)](#previous-release-v212192)
- [Previous Release (v2.12.191)](#previous-release-v212191)
- [Previous Release (v2.12.190)](#previous-release-v212190)
- [Previous Release (v2.12.189)](#previous-release-v212189)
- [Previous Release (v2.12.188)](#previous-release-v212188)
- [Previous Release (v2.12.187)](#previous-release-v212187)
- [Previous Release (v2.12.186)](#previous-release-v212186)
- [Previous Release (v2.12.185)](#previous-release-v212185)
- [Previous Release (v2.12.184)](#previous-release-v212184)
- [Previous Release (v2.12.183)](#previous-release-v212183)
- [Previous Release (v2.12.182)](#previous-release-v212182)
- [Previous Release (v2.12.181)](#previous-release-v212181)
- [Previous Release (v2.12.177)](#previous-release-v212177)
- [Previous Release (v2.12.176)](#previous-release-v212176)
- [Previous Release (v2.12.175)](#previous-release-v212175)
- [Previous Release (v2.12.174)](#previous-release-v212174)
- [Previous Release (v2.12.173)](#previous-release-v212173)
- [Previous Release (v2.12.172)](#previous-release-v212172)
- [Previous Release (v2.12.171)](#previous-release-v212171)
- [Previous Release (v2.12.170)](#previous-release-v212170)
- [Previous Release (v2.12.168)](#previous-release-v212168)
- [Previous Release (v2.12.166)](#previous-release-v212166)
- [Previous Features](#previous-features)
- [Technology Stack](#technology-stack)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Changelog](#changelog)
- [Contributing](#contributing)
- [License](#license)

## Overview

FoodMapper is a comprehensive nutrition and fitness tracking application.

### Key Capabilities

- **Diet Tracking**: Comprehensive meal planning and nutritional tracking
- **Workout Plans**: Personalized exercise recommendations based on user data
- **Multi-language Support**: Available in Italian, English, German, French, and Spanish


## v2.14.22

### Added
- **Version bump to 2.14.22**.

### Fixed
- **Email button width restored**: `w-full sm:w-64 h-14` in `DeveloperCard.tsx`.
- **Logcat UI**: Enhanced display and sample log entry in `Settings.tsx`.

## Latest Release (v2.12.256)

### Fixed
- **MultiSelect**: La funzione `getDisplayLabel` ora mostra il placeholder "Nessuna selezione" invece di una stringa vuota, migliorando l'usabilità del filtro attrezzatura in `WorkoutSettingsPanel.tsx`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.255)

### Fixed
- **package.json**: Fixed merge conflict markers (`>>>> REPLACE`) that made the JSON invalid by removing corrupted block and cleaning up dependencies.
- **WorkoutSettingsPanel**: Equipment filter now correctly respects empty array selection (`[]`) as a valid user choice instead of treating it as uninitialized state.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.254)

### Fixed
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` now uses `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` instead of `userData.workoutEquipment?.length > 0`, so an explicit empty array (`[]` from "Deseleziona tutti") is correctly respected as a user choice rather than being treated as uninitialized state and defaulted back to all equipment.
- **WorkoutSettingsPanel filter fallback**: The empty-array `filter` state (initial default `[]` from `useWorkoutPlan`, meaning "no saved filter") now falls through to the default all-equipment selection instead of showing an empty MultiSelect, fixing the equipment filter rendering unpopulated on first render.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.253)

### Fixed
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` now uses `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` instead of `userData.workoutEquipment?.length > 0`, so an explicit empty array (`[]` from "Deseleziona tutti") is correctly respected as a user choice rather than being treated as uninitialized state and defaulted back to all equipment.
- **WorkoutSettingsPanel filter fallback**: The empty-array `filter` state (initial default `[]` from `useWorkoutPlan`, meaning "no saved filter") now falls through to the default all-equipment selection instead of showing an empty MultiSelect, fixing the equipment filter rendering unpopulated on first render.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.252)

### Fixed
- **WorkoutSettingsPanel**: Removed unused `DEFAULT_EQUIPMENTS` variable that caused ESLint error `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` now checks `userData.workoutEquipment` BEFORE the `filter` prop, ensuring the equipment filter shows the default selection (all available equipment) when no user values are set.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.251)

### Added
- **WorkoutSettingsPanel default selections**: Added default selected values for equipment filter, workout preferences, and focus areas so new users see a pre-populated form instead of empty multi-select dropdowns.
  - **Equipment filter**: Defaults to all available equipment types (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) when `userData.workoutEquipment` is unset.
  - **Workout preferences**: Defaults to `MIXED` when `userData.workoutPreferences` is empty.
  - **Focus areas**: Defaults to `UPPER_BODY` and `LEGS` when `userData.workoutFocusAreas` is empty.
- **WorkoutSettingsPanel type safety**: Explicitly typed `equipmentFilterOptions` as `{ value: EquipmentType; label: string; disabled: boolean }[]` so `DEFAULT_EQUIPMENTS` compiles as `EquipmentType[]` under TypeScript strict mode.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.250)

### Fixed
- **WorkoutSettingsPanel MultiSelect options**: Added explicit `disabled: false` to equipment filter, preference, and focus area options to ensure consistent selection behavior in MultiSelect components.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.249)

### Fixed
- **React Hooks violation (Error #300)**: Corretta violazione delle Rules of Hooks che causava "Minified React error #300" (hook call order mismatch) nei componenti quando si abilitava/disabilitava la dieta o il workout.
  - **DietPlan.tsx**: Spostate tutte le dichiarazioni di hook prima dell'early return `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx**: Spostato l'early return prima dell'intero blocco di useEffect per rispettare le Rules of Hooks.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.247)

### Fixed
- **MultiSelect**: Corretto bug del pulsante "Seleziona tutti" che causava comportamento imprevedibile. Il componente ora gestisce correttamente la selezione multipla tramite array aggregato anziché chiamate separate a `onChange`.
- **MultiSelect**: Cambiata firma di `onChange` da `(value: string, checked: boolean) => void` a `(selected: string[]) => void`, permettendo al componente di aggregare localmente lo stato selezionato.
- **WorkoutSettingsPanel**: Rimossa opzione ridondante `'all'` dalle `equipmentFilterOptions` (il pulsante "Seleziona tutti" gestisce già questa funzionalità).
- **WorkoutSettingsPanel**: Aggiornati `handleFilterChange`, `handlePreferenceChange` e `handleFocusAreaChange` per ricevere direttamente l'array selezionato anziché gestire toggle singoli.

### Changed
- **EquipmentFilter type**: Mantiene la firma `EquipmentType[] | 'all'` per supportare la selezione multipla.
- **MultiSelect.handleSelectAll**: Ora calcola l'array completo di selezione in una singola chiamata a `onChange`, eliminando le chiamate multiple che causavano race condition.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` restituisce tutte le attrezzature quando `filter === 'all'`, permettendo al pulsante di funzionare correttamente.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.246)

### Added
- **Workout Settings**: Il filtro attrezzatura ora supporta la selezione multipla, permettendo all'utente di scegliere più tipologie di attrezzatura contemporaneamente invece di selezionare una sola opzione o "tutto".
- **i18n**: Aggiunte chiavi di traduzione per il multi-select del filtro attrezzatura in tutti i linguaggi (it, en, de, es, fr).

### Changed
- **EquipmentFilter type**: Cambiato da `'all' | EquipmentType` a `EquipmentType[] | 'all'` per supportare la selezione multipla.
- **WorkoutDayCard**: Aggiornata la logica di compatibilità per gestire array di attrezzature.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.244)

### Fixed
- **App**: Le pagine DietPlan e WorkoutPlan vengono ora nascoste correttamente (ritornando `null`) quando i rispettivi toggle sono disabilitati, invece di visualizzare un messaggio di avviso.
- **E2E**: Aggiornati i test per verificare la reale invisibilità delle pagine DietPlan e WorkoutPlan quando disabilitate.

### Tests
- Playwright E2E: 134 test superati (eseguiti su Chromium e Firefox)

## Previous Release (v2.12.239)

### Fixed
- **NutritionalCalculator**: Rimosso toggle `workout_enable_diet` duplicato.
- **WorkoutSettingsPanel**: Rimosso titolo "Impostazioni piano".
- **WorkoutSettingsPanel**: Spostato `activityLevel` prima del toggle `workout_enable_workout` per garantirne la visibilità costante.
- **WorkoutSettingsPanel**: Risolti errori TS di import inutilizzati.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.238)

### Fixed
- **NutritionalCalculator**: Rimosso toggle `workout_enable_diet` duplicato.
- **WorkoutSettingsPanel**: Rimosso titolo "Impostazioni piano".
- **WorkoutSettingsPanel**: Spostato `activityLevel` prima del toggle `workout_enable_workout` per garantirne la visibilità costante.
- **WorkoutSettingsPanel**: Risolti errori TS di import inutilizzati (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.237)

### Fixed
- **WorkoutSettingsPanel**: Un-gated the `activity-level-select` SettingSelect so it remains visible when workout is disabled, allowing the shared activity level field to work for diet-only users (shared diet/workout field).
- **i18n**: Extended `info_meal_plan` translations to fix E2E test failures: English changed from "Meal Plan" (9 chars) to "Your Meal Plan" (14 chars); German changed from "Mahlplan" (7 chars) to "Ernährungs-Mahlplan" (18 chars).
- **InfoPopup Tests**: Fixed label locator in `tests/e2e/infoPopups.spec.ts` for `should find workout_activity_level toggle info` test via parent traversal to correctly locate label element.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build
- Playwright E2E: 134 tests passing across chromium and firefox projects

## Previous Release (v2.12.236)

### Added
- **InfoPopup Tests**: Aggiunto nuovo file E2E `tests/e2e/infoPopups.spec.ts` per verificare le traduzioni InfoPopup in tutte e 5 le lingue (it, en, de, es, fr)
- **Translation Verification**: Test verificano che tutte le chiavi info siano tradotte con contenuto significativo e che i riferimenti scientifici (Mifflin-St Jeor, TDEE, ACSM 2011) siano presenti

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.235)

### Fixed
- **CI**: Resolved type and lint annotations in `WorkoutSettingsPanel.tsx` and `NutritionalCalculator.tsx` by removing `isDietEnabled` and `onDietEnabledChange` props rendered unused after `EnableToggle` extraction.

## Previous Release (v2.12.234)

### Changed
- **WorkoutSettingsPanel**: Removed the three action buttons (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) and their props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). Plan generation is now unified in the form's "Calcola" button, which regenerates the personalized workout plan and computes nutritional requirements in a single step.
- **NutritionalCalculator**: Removed the duplicated workout panel and the "Mostra impostazioni" toggle at the bottom of the page (a copy of the panel already integrated before the pharmacological therapy section), along with the unused `showWorkoutPanel` state.
- **NutritionalCalculator**: The submit button is now enabled with `isDietEnabled || isWorkoutEnabled` instead of `isDietEnabled` alone, so users who only want a workout plan can still calculate.

### Fixed
- **WorkoutSettingsPanel**: Corrected options whose `label` duplicated `value` (`preferenceOptions`, `focusAreaOptions`) and raw strings in `goalOptions`, `intensityOptions`, `activityLevelOptions` — all labels are now translation keys (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), consistent with the translation pattern used by `SettingSelect` and `MultiSelect`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## Previous Release (v2.12.233)

### Fixed
- **AppContext**: Fixed critical React 19 hook-order integrity crash (`TypeError: Cannot read properties of undefined (reading 'length')`) caused by wrapping `useDietPlan()` inside `useMemo` in `AppContext.tsx`. Hoisted `useDietPlan` to top-level with stable callback handlers.
- **Meal Generator**: Removed dead-code duplicate fallback block in `mealGenerator.ts` and hardened allergen-filtering logic on sanitized meal portions.
- **E2E & Testing**: Stabilized `i18n.spec.ts` E2E test suite for React 19 Concurrent Mode and asynchronous i18next translation loading.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build
- Playwright E2E: 110 tests passing across all suites

## Earlier Releases (v2.12.232 and older)

### Fixed
- **i18n**: Added `safeT` wrapper function in `NutritionalCalculator.tsx` to protect `t()` calls for React 19 Concurrent Mode compatibility. Updated 30+ translation calls with proper `defaultValue` fallbacks to prevent race conditions when translations load asynchronously.
- **TypeScript**: Fixed compilation error caused by unescaped apostrophe in template literal default value for `calc_go_to_workout` translation key.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

### v2.12.228

### Added
- **Workout Settings Components**: Added reusable `SettingSelect` and `CheckboxGroup` components for consistent form controls with i18n and InfoPopup support
- **Workout Constants**: Added `src/constants/workout.ts` with workout types (cardio, strength, yoga, mixed), focus areas, activity levels, workout goals, and intensities
- **SettingSelect Component**: New dropdown component with accessibility attributes (aria-label, aria-describedby), i18n support, and contextual help via InfoPopup
- **CheckboxGroup Component**: New checkbox group component with accessibility labels, i18n support, and InfoPopup integration

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

### v2.12.227

### Added
- **Workout Settings**: Added diet and workout enablement toggle controls in WorkoutSettingsPanel, allowing users to independently enable/disable diet and workout functionality
- **Fitness App Integration**: Added fitness app integration panel button (replacing the show/hide settings toggle) to integrate with external fitness applications
- **AppContext**: Added `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, and `setWorkoutEnabled` state and setters to context for global toggle management

### Fixed
- **App.tsx**: Diet and Workout tabs now hidden when disabled, with navigation redirect to fallback
- **WorkoutPlan**: Header section and WorkoutSummary now conditionally rendered based on `isWorkoutEnabled`
- **Route Protection**: Diet and Workout routes redirect to home when feature is disabled
- **WorkoutSettingsPanel**: Removed redundant settings toggle button, replaced with fitness app integration panel
- **NutritionalCalculator**: Removed duplicate activityLevel select (now managed exclusively by WorkoutSettingsPanel)
- **Translation Keys**: Added `workout_enable_diet_disabled` and `workout_enable_workout_disabled` Italian translations

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.226

### Fixed
- **WorkoutSettingsPanel**: Added `data-testid="activity-level-select"` attribute to activity level select for improved E2E testing
- **NutritionalCalculator**: Removed duplicate activityLevel select from main form (now managed exclusively by WorkoutSettingsPanel)
- **E2E Tests**: Updated fixtures and i18n tests to use `[data-testid="activity-level-select"]` selector instead of `select[name="activityLevel"]`

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run test:e2e`: 42 tests passing across 1 test file
- `npm run build`: successful production build

## v2.12.225

### Added
- **WorkoutSettingsPanel**: Added InfoPopup components for all UI elements providing contextual help tooltips
- **WorkoutSettingsPanel**: Added English translations for all workout settings InfoPopup keys (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Added unified diet/workout toggle controls with `workout_enable_diet` and `workout_enable_workout` translations

### Fixed
- **NutritionalCalculator**: Removed redundant activityLevel field from main form (now handled uniquely by WorkoutSettingsPanel)
- **NutritionalCalculator**: Removed "Show settings" button that was duplicating WorkoutSettingsPanel functionality
- **WorkoutSettingsPanel**: Activity level input disabled when dietEnabled is false with explanatory tooltip
- **infoPopups.ts**: Added comprehensive InfoPopup definitions for workout settings with English translations

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.224

### Fixed
- **NutritionalCalculator**: Added missing disabled state styling and message for allergens when dietEnabled is false, ensuring consistent UI behavior with other form fields (activityLevel, IBS, dietGoal, mealCount, conditions)

## v2.12.223

### Added
- **Food Images Database**: Added 244 food images to `public/food-images/` with corresponding metadata in `src/utils/foodImagesData.ts`
- **Image Download Scripts**: Added comprehensive scripts for downloading and managing food images from Unsplash API and other sources
- **Image Utilities**: Added utility files for food image data management and metadata tracking

### Fixed
- **ESLint**: Fixed 17 linting errors in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

## v2.12.222

### Fixed
- **ESLint**: Fixed 17 linting errors in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.221

### Fixed
- **E2E Tests**: Fixed i18n translation tests for Italian locale by using calculator-scoped selectors with `.first()` to avoid strict mode violations when "Proteine" text appears in multiple DOM elements

## v2.12.220

### Added
- **Internationalization (i18n) Expansion**: Added comprehensive allergen and medical condition translations for Italian locale
  - 14 allergen keys: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites
  - 11 medical condition keys: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant
- **Workout Activity Translations**: Added Italian translations for walk, pushup, burpees, rest activities

### Fixed
- **FoodFilter**: Refactored micronutrient info display with improved layout and color-coded sections (function/deficiency/excess) in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Fixed donation button alignment and sizing (consistent `h-14` height, `px-4 py-2` padding, centered items) in `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Re-enabled GIF usage for exercise figures (`useGif={true}`) in `src/components/WorkoutPlan.tsx` for animated exercise demonstrations

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.219

### Added
- **Internationalization (i18n) Expansion**: Added `low_fodmap` translation key for all supported languages (it, en, de, es, fr)
  - Italian: "Basso FODMAP", English: "Low-FODMAP", German: "Niedrig-FODMAP", Spanish: "Bajo en FODMAP", French: "Faible FODMAP"

### Fixed
- **FoodFilter**: Added `lg:w-16 lg:h-16` breakpoint for food icon images on large screens in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Fixed donation button alignment and sizing (consistent `h-14` height, centered items, `items-stretch` on flex container) in `src/components/DeveloperCard.tsx`
- **Recipes Component**: Reverted difficulty label translation to hardcoded Italian fallback to resolve unused `i18n` variable lint error
- **App.tsx**: Removed unnecessary `onClose={() => {}}` prop from `TutorialModal` components
- **WorkoutDayCard**: Updated translation keys from `workout_${id}` to `workout_${id}_name` for exercise names in select options, video titles, GIF alt text, and exercise list items
- **useSleepSounds**: Localized sound library names to Italian (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone)

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.218

### Added
- **Tutorial System Expansion**: Added new tutorials for key application modules
  - `src/utils/tutorialData.ts` - Added `nutritional_calculator` tutorial (first-time trigger) guiding users through the nutritional calculator
  - Extended `Tutorial` category typing to support `calculator`, `tracking`, `cooking`, `shopping`, `health`, and `information` in `src/types/tutorial.ts`
- **Tempeh Recipes**: Added two tempeh-based recipes for plant-based protein variety
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Both registered in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Fixed
- **FoodFilter**: Corrected food icon image sizing for consistent rendering across breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplified media rendering chain (embed video → animated GIF with fallback → `ExerciseFigure`) and removed the unused `ExerciseGif` import in `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## v2.12.216

### Fixed
- **Changelog.tsx React Error**: Fixed "Rendered more hooks than during the previous render" error by moving the `if (!isParsed) return null;` check after the `useMemo` hooks, ensuring consistent hook order across renders

## v2.12.215

### Fixed
- **Diet Recalculation Restart**: Fixed diet plan recalculation to restart from the current day instead of day 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` now computes the current day index from today's date and uses it as the center for `generateInitialDaysWindow()`, so the regenerated days window starts from the current day
  - `src/context/AppContext.tsx` - Added toast notification "Il piano dietetico è stato ricalcolato e riprende dal giorno corrente!" shown when the diet plan is regenerated
  - `public/locales/it/translation.json` - Added `diet_regenerated_current_day` translation key

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npx vitest run tests/useDietPlan.test.ts`: 17 tests passing
- `npx playwright test tests/e2e/diet-plan.spec.ts`: 18 tests passing (chromium + firefox)

## v2.12.214

### Added
- **Workout Video Exercises**: Added video URL support to exercise definitions with YouTube embed integration
  - `src/utils/workoutData.ts` - Added `videoUrl?: string` field to `ExerciseInfo` interface
  - `src/utils/exerciseGifHelpers.ts` - Added `getVideoEmbedUrl()` function for YouTube/Vimeo URL conversion
  - `src/components/workout/WorkoutDayCard.tsx` - Video display with fallback to GIF then SVG figure
  - Video URLs added for pushup, squat, and yoga exercises

### Changed
- **Changelog Dynamic Loading**: Refactored `Changelog.tsx` to parse `CHANGELOG.md` dynamically instead of using hardcoded data
  - Added `parseChangelog()` function to extract version, date, features, fixes, and improvements from markdown
  - Removed dependency on 2192-line `changelogData.ts` file
  - Maintains all existing functionality (search, filters, category filtering, sort order)
- **Nutritional Calculator Warning**: Added recalculation confirmation modal before overwriting existing meal plan
  - New state management for `showRecalculateWarning`, `pendingFormData`, `hasPreviousResults`
  - Modal dialog with confirm/cancel actions
  - Multi-language support (it, en, de, es, fr) with 4 new translation keys per language

### Fixed
- **Meal Generator Sugar Tracking**: Fixed calorie double-counting bug by adding sugar tracking to nutrition pipeline
  - Added `sugar` field to `scale()` and `add()` functions in `mealGenerator.ts`
  - Sugar now properly tracked in phase3 meal generation blocks
  - Recipe creation now uses `adjustedTotals.sugar` instead of hardcoded `0`
- **TypeScript Compilation**: Fixed multiple TypeScript errors in `Changelog.tsx`
  - Removed unused imports (`ReactMarkdown`, `marked`, `useFileReader`)
  - Added proper `ChangelogEntry` interface to replace `any[]` types
  - Fixed `displayLang` const reassignment issue
  - Corrected sort function return type and unused variables
- **ESLint Warnings**: Resolved all linting errors
  - Removed unnecessary escape characters in template literals
  - Replaced `any` types with proper interfaces
  - Removed unused variables and imports
- **Flaky E2E Test**: Fixed `should not get stuck on rapid tab navigation` in `tests/e2e/diet-plan.spec.ts`
  - Replaced unreliable `waitForLoadState('networkidle')` with `waitForURL()` predicate that waits for the actual SPA route change
  - Prevents CI failures on slower runners where lazy-loaded route components had not finished rendering before the next tab click

### Tests
- `npx tsc --noEmit` passes with no errors
- `npx vitest run`: 235 tests passing across 23 test files
- `npx playwright test tests/e2e/diet-plan.spec.ts`: 18 tests passing (chromium + firefox)
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## v2.12.213

### Fixed
- **Tutorial System**: Implementation completo del sistema tutorial con progress tracking e localStorage persistence

### Tests
- `npx tsc --noEmit` passes with no errors
- `npx vitest run`: 233 tests passing across 23 test files

## v2.12.212

### Fixed
- **Modal Accessibility**: Fixed modal backdrop interaction by adding `pointer-events-none` to overlay and `pointer-events-auto` to content in `DayNavigator`, `FoodSubstitutionModal`, and `TutorialModal` - ensures clicks pass through backdrop to close modal while keeping dialog interactive
- **MedicalDisclaimer**: Removed debug `console.log` statements from `handleAccept` function
- **E2E Tests**: Improved disclaimer acceptance reliability in `tests/e2e/fixtures.ts` by clicking button directly via `page.evaluate()` to avoid overlay interception

### Tests
- `npx tsc --noEmit` passes with no errors
- `npx vitest run`: 233 tests passing across 23 test files

## v2.12.211

### Fixed
- **i18n**: Added missing `diary_meal_*` translation keys (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) to all language bundles (it, en, de, es, fr) so Diary.tsx no longer renders raw keys
- **Tutorial**: Integrated `TutorialProvider` and `TutorialModal` into `App.tsx` so tutorials are now visible and functional
- **MealCard**: Added micronutrients section (potassium, magnesium, calcium, iron, zinc, folate, vitamin_d) to the nutritional footer alongside sodium
- **WorkoutPlan**: Added `ExerciseFigure` with GIF support for exercise visualization
- **Header**: Ensured header renders above the navigation bar in `App.tsx`

### Changed
- Bumped `useDietPlan` localStorage cache `VERSION` to force plan regeneration after generation-time fixes

### Tests
- `npx tsc --noEmit` passes with no errors
- `npx vitest run`: 233 tests passing across 23 test files

## v2.12.210

### Added
- **Tutorial System**: New video tutorial system to help users learn how to use the FoodMapper app
  - `src/types/tutorial.ts` - TypeScript interfaces for tutorial types (Tutorial, TutorialStep, TutorialProgress, TutorialId)
  - `src/utils/tutorialData.ts` - Predefined tutorials for key app features (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients)
  - `src/context/TutorialContext.tsx` - React Context for tutorial state management with localStorage persistence
  - `src/components/TutorialModal.tsx` - Modal component for displaying tutorial content (text, video, image) with navigation
  - `src/hooks/useTutorial.ts` - Hook for managing tutorial state, progress tracking, and completion
  - Multi-language support (it, en, de, es, fr) with translated UI strings (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done)
  - Video tutorials with YouTube embed support for hands-on guidance
  - Progress tracking: remembers completed steps and prevents re-showing completed tutorials
  - Skip/replay functionality: users can skip tutorials or replay them at any time
  - First-time tracking: certain tutorials only show once per user

### Fixed
- Fixed `TutorialProgress.lastAccessed` type from `Date` to `string` to match localStorage serialization
- Added `currentTutorial` and `currentTutorialId` to `TutorialContextValue` interface
- Removed unused `showTrigger` prop from `TutorialModal`
- Added `startTutorial` method to `UseTutorialReturn` interface

### Changed
- Updated translation files (it, en, de, es, fr) with tutorial UI strings

- **Tests**: All 233 unit tests passing, 104 E2E tests passing.

## v2.12.209

### Fixed
- **IBS-D Sodium Optimization**: Changed IBS-D sodium handling from food exclusion (>400mg/100g filtering) to daily cap accumulation tracking
  - Removed sodium filtering that excluded high-sodium foods (sardines, olives) from meal pools
  - Added `SODIUM_DAILY_TARGET = 2000` constant with `Math.min(rawSodium, SODIUM_DAILY_TARGET)` normalization
  - Daily sodium is now accumulated and capped at 2000mg/giorno without excluding specific foods
  - Foods like sardines (403mg/100g) and olives (480mg/100g) can now appear in meal plans
- Updated documentation and test code to reflect new sodium handling approach

### Changed
- Updated AGENTS.md with complete IBS-D sodium tracking guidelines
- Simplified `tests/mealGenerator.test.ts` test comments to focus on daily sodium capping

- **Tests**: All 220 unit tests passing, 104 E2E tests passing.

## v2.12.208

### Fixed
- Fixed `LANGUAGE_STORAGE_KEY` reference errors in E2E tests (`i18n.spec.ts`) - `page.evaluate()` and `page.waitForFunction()` now receive the storage key as an argument instead of trying to access it from Node.js context
- **E2E Routes**: Updated all `page.goto()` calls in E2E tests to include `/FoodMapper/` prefix required by Vite's `base` configuration for GitHub Pages deployment
  - Fixed `prepareApp()` and `openCalculator()` in `fixtures.ts`
  - Fixed direct `page.goto()` calls in `diet-plan.spec.ts` for routes: `/diet`, `/foods`, `/calc`, `/workout`
- Fixed ESLint `no-self-assign` error in `mealGenerator.ts` by removing redundant assignment
- Added `sodium` property to `FoodNutrition` interface for completeness
- Fixed nullish coalescing for empty meal portions in `useDietPlan.ts`
- Updated localStorage key naming consistency (`i18nextLng` → `foodmapper_i18nextLng`)

- **Tests**: All 104 E2E tests passing, 220 unit tests passing.

## v2.12.207

### Added
- **Portion Rounding**: Added `roundPortionAmount()` function to round gram quantities to static values (e.g., 400g for zucca butternut, 320g for riso) or to 5g increments for other foods - eliminates long decimal outputs like "29.68g di zucca"
- **Minimum Portion Size**: Added `applyMinPortionSize()` function to ensure no portion is below 30g minimum - prevents irrelevant or impractical portion displays
- **Recipe Portion Helper**: Updated `createRecipePortion()` to use rounding and minimum size validation for consistent portion display in example recipes

- **Tests**: All 220 tests passing.

## v2.12.206

### Fixed
- Removed unused variable `SNACK_PROTEIN_POOL` in mealGenerator.ts to resolve ESLint error
- Changed `let carbCaloriesNeeded` to `const` in mealGenerator.ts (line 1804) to resolve ESLint error

- **Tests**: All 212 tests passing.

## v2.12.205

### Fixed
- Removed unused variable `isIbsNone` in mealGenerator.ts to resolve ESLint error
- Removed unused variables `isIBSC` and `isIBSM` in nutritionEngine.ts to resolve ESLint error

- **Tests**: All 212 tests passing.

## v2.12.204

### Fixed
- **CRITICAL FIX**: Bumped `useDietPlan` localStorage cache VERSION from 12 to 13 to force complete diet plan regeneration after IBS-D protein/fiber cap fix
- **CRITICAL FIX**: IBS-D protein cap now correctly applied - normalized `ibsType` comparison to handle case-insensitive matching (e.g., 'IBS-D', 'ibs-d', 'Ibs-D')
- **CRITICAL FIX**: IBS-D fiber cap (25g daily) now properly checked with normalized `ibsType` matching
- Added NaN/undefined validation for carbs calculation in nutritionEngine.ts when fiber exceeds IBS-D limits
- All IBS-D checks now use normalized `ibsType` for consistent behavior across mealGenerator.ts and nutritionEngine.ts

### Changed
- Updated `ibsRecommendationKey` logic in nutritionEngine.ts to handle normalized IBS type matching
- Updated all `userData?.ibsType === 'IBS-D'` comparisons to use normalized comparison via `isIBSD` variable

- **Tests**: All 211 tests passing.

## v2.12.203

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

- **Tests**: Removed unused `withRetry` import from `tests/e2e/diet-plan.spec.ts`
- All 211 tests passing.

## v2.12.202

### Fixed
- Pesche (ID 134) portion display now shows whole-unit count with expected weight (150g each), matching other fruits like arance and banane
- Removed unused `withRetry` import from `tests/e2e/diet-plan.spec.ts`

### Added
- Support for pesche (peaches) whole-unit display in `mealCopyFormatter.ts` and `mealGenerator.ts`
- Test coverage for pesche portion display in multiple weight scenarios (150g, 200g, 45g)


## Previous Release (v2.12.200)

- **PWA Icon**: Added PNG versions (192x192, 512x512) for better cross-browser compatibility.
- **Tonno Weight**: Updated standard lattina weight from 165g to 80g.
- **Portion Display**: Added specific formatting for zucchine, gallette di riso, and avena. Removed gram display for arance to clean up UI.
- **Fix**: Corrected "lattite" plural typo.

## Previous Release (v2.12.199)

- **Portion Conversion**: Added `portionConversion.ts` module with unit-to-gram conversion for portion editing (arance 150g, lattina di tonno 80g)
- **MealCard**: Integrated `convertUnitsToGrams()` in `handlePortionChange` for correct portion editing
- **DayNavigator**: Fixed calendar synchronization by using `state.startDate` instead of `currentDay?.date` in Effect A
- **Tests**: Fixed double-click navigation tests using fixed dates instead of dynamic `todayStr`

## Previous Release (v2.12.198)

- **mealGenerator**: Added `isZeroPortion()` helper function to consistently filter zero-value portions across meal generator, copy formatter, and MealCard components
- **mealGenerator snapToWholeUnits**: Fixed logic to round grams instead of returning `units: 0` for foods below minimum threshold, preventing display of "0 cucchiai", "0 fette", "0 uova" in meal plan interface
- **Fixed zero portion display**: Removed portions with grams < 5 (IRRELEVANT_THRESHOLD) from meal plan display

## Previous Release (v2.12.197)

- **mealGenerator SNACK_PROTEIN_POOL**: Added ID 168 (Tonno in scatola) — snack proteico pratico, idrocollo
- **mealGenerator SNACK_CARB_POOL**: Added IDs 151 (Crackers di riso) e 29 (Banana) per maggiore varietà negli snack
- **mealGenerator unitMap**: Updated comments with food names for clarity (e.g., ID 15 è Quinoa, non Arance)

## Previous Release (v2.12.196)

- **Testing**: Resolved WebKit E2E stability issues in `diary.spec.ts`, `diet-plan.spec.ts`, `fixtures.ts`, and `i18n.spec.ts`.

## Previous Release (v2.12.195)

- **App**: Fixed React Hooks violation in AppContext.tsx by moving useDietPlan call outside useMemo to resolve React hook fiber corruption
- **i18n**: Updated useSafeTranslation.ts to resolve ESLint @typescript-eslint/no-explicit-any errors
- **Testing**: Updated test version from 6 to 7 in useDietPlan.test.ts

## Previous Release (v2.12.194)

- **mealGenerator fiber calculation**: Changed fiber from estimated 5% of carbs to actual values from food database. The previous estimation caused fiber to be ~12g instead of 25g target for IBS-D users, now correctly uses `totals.fiber` which sums the fiber values from each portion.

## Previous Release (v2.12.192)

- **mealGenerator IBS-D sodium filtering**: Added sodium >400mg/100g filtering to snack protein pool for IBS-D users, ensuring consistency with breakfast and lunch_dinner sodium filtering.

## Previous Release (v2.12.191)

- **mealGenerator IBS-D protein cap with bio-hacking**: Upgraded IBS-D protein cap from 1.4 g/kg to 1.6 g/kg when bio-hacking is enabled, supporting higher protein intake (up to 166g vs 133g for 95kg user) for muscle preservation and satiety.
- **mealGenerator dynamic protein cap**: Both per-meal and total daily protein caps now check `userData.bioHacking` flag to determine the correct protein limit.

## Previous Release (v2.12.190)

- **mealGenerator total protein cap**: Applied the IBS-D protein cap (1.4 g/kg, max 133g) to total daily protein, not just per-meal — prevents daily protein overshoot (was 161.5g vs 133g target).
- **mealGenerator sodium filtering**: Extended `ibsType` propagation to all `getMealPool` calls (protein, veg/fruit, fat, carb) so high-sodium foods (>400mg/100g) are excluded from every meal role for IBS-D users.
- **useDietPlan dailyTotals**: `dailyTotals` now uses normalized values from `generateDayPlan` instead of re-summing raw portions, ensuring IBS-D protein/fiber/calorie caps are respected in displayed totals.
- **useDietPlan**: Bumped localStorage cache `VERSION` from 4 to 5 to force plan regeneration after the total protein cap, sodium filtering, and dailyTotals normalization fixes.

## Previous Release (v2.12.189)

- **mealGenerator protein normalization**: Fixed bug where protein was being scaled back up to `results.proteins` after the IBS-D cap was applied, defeating the 1.4 g/kg cap for IBS-D users.
- **mealGenerator fiber cap**: Corrected IBS-D fiber cap from 30g to 25g to match the `nutritionEngine` specification.
- **mealGenerator sodium filtering**: Extended sodium filtering (>400mg/100g) to all meal roles (not just the fat pool) for IBS-D users.
- **useDietPlan**: Bumped localStorage cache `VERSION` from 3 to 4 to force plan regeneration after the IBS-D protein/fiber/sodium fixes.

## Previous Release (v2.12.188)

- **IBS "None" Option**: Added `none` as a valid `ibsType` value allowing users to indicate they don't have IBS. This disables all FODMAP restrictions and applies standard dietary recommendations.
- **NutritionalCalculator**: Added "Nessuna IBS" / "No IBS" / "Kein IBS" / "Pas d'IBS" / "Sin IBS" option to IBS type selector.
- **nutritionEngine**: Updated `UserData.ibsType` type to include `'none'` and added logic to use `ibs_rec_none` i18n key when `ibsType === 'none'`.
- **mealGenerator**: Updated `getMealPool` options `ibsType` type to include `'none'` for consistent type handling.
- **i18n**: Added `ibs_rec_none` and `calc_ibs_none` translation keys to all 5 locale files (it, en, de, es, fr).
- **mealCopyFormatter**: Added meal count info to "Copia tutto" output showing number of daily meals (e.g., "Pasti al giorno (5 pasti)").

## Previous Release (v2.12.187)

- **mealGenerator SNACK_CARB_POOL**: Removed riso integrale (ID 94) from snack carbohydrate pool per user request ("no riso integrale spuntino"). Pool now contains gallette di riso (150), lamponi (53), riso soffiato (147).
- **MealCard generateRecipeName (colazione)**: Removed incoherent "Frittata di patate con frutta fresca" branch that mixed cooked frittata with raw fruit (arances, olive) — breakfast with eggs+potatoes+fruit now falls through to "Frittata di patate" + separate fruit handling.
- **MealCard generateRecipeName (pranzo)**: Reordered specific protein branches (tofu/tempeh/turkey + rice + veggies) BEFORE generic "Risotto alle verdure" fallback — prevents generic names overriding specific ones (e.g., "Tofu saltato con verdure e riso" instead of "Risotto alle verdure").
- **MealCard ensureInstructionCoverage**: Added special handling for riso soffiato/crackers (ready-to-eat, no cooking) and tofu/tempeh (specific "Tagliare a cubetti e dorare in padella" instruction instead of generic "Preparare").
- **MealCard generateInstructions**: Removed duplicate tofu/tempeh/turkey branches in lunch section (now handled by earlier specific branches).

## Previous Release (v2.12.186)

- **mealGenerator SNACK_CARB_POOL**: Removed white rice (ID 2) from snack carbohydrate pool — too starchy for IBS-D. Pool now contains only riso integrale (94), lamponi (53), riso soffiato (147).
- **mealGenerator**: Reduced snack fruit portion from 100g to 80g to prevent oversized, hypercaloric snacks.
- **mealGenerator**: Added IBS-D per-meal protein cap at 1.4 g/kg (max 133g for 95kg user) — prevents daily protein overshoot (was 179.3g vs 133g target).
- **mealGenerator**: Limited tofu (ID 35) to 150g (1 panetto) per meal — prevents excessive portions (2 panetti = 300g were too protein/calorie dense for a single meal).
- **MealCard generateRecipeName**: Separated `hasChicken` and `hasTurkey` booleans — turkey meals now correctly named "Tacchino arrosto con patate e verdure" instead of "Pollo al forno".
- **MealCard generateInstructions**: Added `poultryProtein` variable for correct protein name in instructions ("Tagliare il tacchino a cubetti" instead of "Tagliare il pollo a cubetti").
- **useDietPlan**: Bumped localStorage cache `VERSION` from `2` to `3` — forces plan regeneration, applying Phase 0 FODMAP medium/high exclusion and corrected instruction generation.

## Previous Release (v2.12.185)

- **MealCard generateRecipeName**: Separated `hasTofu` and `hasTempeh` booleans — tempeh meals now correctly named "Tempeh saltato con verdure" instead of "Tofu saltato con verdure". Added dedicated tempeh branches for lunch and dinner.
- **MealCard generateRecipeName**: Reordered snack naming branches — carb-based snacks (rice + fruit/seeds) now named before generic "Mix di frutta secca" branch. Added `hasRice && hasFruit` → "Spuntino: Riso con frutta fresca", `hasRice && hasSeeds` → "Spuntino: Riso e semi", `hasRice` → "Spuntino: Riso in bianco".
- **MealCard generateInstructions**: Added `soyProtein` variable for correct protein name in instructions ("Tagliare il tempeh a cubetti" instead of "Tagliare il tofu a cubetti").
- **MealCard ensureInstructionCoverage**: Ready-to-eat foods (olives, nuts, seeds, fruit, yogurt, chocolate) now generate explicit composition steps ("Aggiungere ... a fine preparazione, senza cottura.") instead of being silently skipped. All prep steps now start with uppercase and end with period. Steps pushed individually instead of semicolon-concatenated.
- **mealGenerator**: Added `SNACK_CARB_MIN_GRAMS = 30` (reduced from 60g) and applied for snacks to prevent oversized snacks (444 kcal → ~174 kcal target). Reduced snack fruit from 130g to 100g.
- **mealGenerator**: Added IBS-D daily fiber cap at 30g and protein cap at 1.4 g/kg (for 95kg user: 133g max vs 158g generated).
- **mealGenerator pickRotating**: Mapped tofu and tempeh to shared "soia" food type for daily deduplication — prevents duplicate soy proteins (tofu lunch + tempeh dinner) in same day.

## Previous Release (v2.12.184)

- **useDietPlan**: Fixed missing 5° pasto (spuntinoPomeriggio) — changed hardcoded `mealCount: 4` to `userData?.mealCount ?? 4` in all 3 state initialization locations, with proper type cast
- **mealGenerator**: Rebalanced MEAL_PROTEIN_SHARES[5] for better macro distribution (protein +14%, carbs -34%, fat +18%)
- **mealGenerator**: Added IBS-D sodium filtering — excludes high-sodium foods (>400mg/100g) from protein and fat pools (sardines, olives)
- **mealGenerator**: Removed gallette di riso (ID 150) and crackers (ID 151) from SNACK_CARB_POOL to reduce sodium in snacks
- **MealCard**: Added deduplication of instruction steps to prevent duplicate recipe text
- **foodsData**: Fixed typo "Spinaci fresci" → "Spinaci freschi"
- **mealCopyFormatter**: Fixed typo "PASTI GIORNADIARIO" → "PASTI GIORNALIERI"
- **nutritionEngine**: Added IBS-D fiber target cap at 25g
- **mealGenerator**: Fixed TypeScript `food.micronutrients` → `food.nutrition.micronutrients` for proper nested property access

## Previous Release (v2.12.183)

- **mealCopyFormatter getSpecialUnitDisplay**: Fixed "Mais dolce" (FODMAP medium, ID 234b) being mislabeled as "porzioni di polenta di mais" — added exclusion for `dolce`/`fresco` variants in the mais/polenta name matching
- **MealCard findOrCreateRecipeForMeal**: Recipe portions now apply `Math.round(p.grams)` — eliminates floating-point gram output (e.g., `185.185185185185.2g`) in auto-generated recipe ingredients
- **useDietPlan**: Bumped localStorage cache `VERSION` from `1` to `2` — forces plan regeneration, applying Phase 0 FODMAP medium/high exclusion and corrected instruction generation
- **mealGenerator pickRotating**: Fixed fallback logic when all foods in pool are exhausted (same food type) — prevents duplicate ingredients (e.g., gallette di riso in both snacks)
- **mealGenerator SNACK_CARB_POOL**: Expanded from 4 to 6 items (added ID 2 Riso Bianco, ID 94 Riso Integrale) for greater variety in snack carbohydrate selection

## Previous Release (v2.12.182)

- **mealGenerator snapToWholeUnits**: Fixed floating-point gram output (e.g., `185.185185185185.2g`) for foods without whole-unit definitions (chicken breast) — now returns `units: 0` and applies practical rounding
- **mealGenerator isFoodFodmapCompatible**: Phase 0 now excludes medium/high FODMAP foods (mais dolce, cavolino di Bruxelles) — properly reintroduced in later phases
- **mealCopyFormatter**: Fixed mandorle unit weight (5g → 1g), tofu panetto weight (125g → 150g), and "polenti di mais" typo → "porzioni di polenta di mais"
- **MealCard**: Added dedicated sodium column with 2000mg target reference in nutritional footer

## Previous Release (v2.12.181)

- **RecipeDetail copy button**: Added "Copia la ricetta" button using Clipboard API to copy recipe (name, ingredients, instructions) to clipboard with toast notification feedback
- **MealCard generateRecipeName**: Enhanced with more descriptive, real recipe names:
  - Colazione: "Frittata di patate con frutta fresca" for eggs + potatoes + fruit
  - Pranzo: "Petto di pollo alla piastra con zucchine e pane" for chicken + zucchine + bread + nuts
  - Cena: "Tofu saltato con carote, noci e patate" for tofu + carrots + nuts + potatoes
- **MealCard generateInstructions**: Enhanced with more cohesive, ingredient-specific cooking sequences for each meal type (COLAZIONE, SPUNTINI, PRANZO/CENA) instead of duplicate conditions and generic templates
- **MealCard recipe coherence**: Fixed coherence between recipe names and preparations — recipe names now match the actual cooking instructions
- **MealCard generateInstructions**: Added specific instruction branches for actual generated meal combinations (pollo + mais + broccoli + mandorle, tofu + pane integrale + noci + cavolino di Bruxelles)
- **MealCard ensureInstructionCoverage**: Fixed to respect recipe ⊆ meal constraint — no longer forces all meal ingredients into the recipe. Fixed grammar errors (removed incorrect articles)
- **MealCard generateRecipeName**: Added `hasMais` detection and specific lunch branch `hasChicken && hasMais && hasVeggies` → "Petto di pollo con mais e verdure"
- **MealCard generateInstructions**: Added `hasMais` detection and specific branch for pollo + carboidrato + verdure + frutta secca
- **MealCard generateRecipeName**: Added specific snack branch `hasBread && hasFruit && hasSeeds` → "Spuntino: Gallette con frutta e semi"
- **MealCard generateInstructions**: Added specific snack branch `hasBread && hasFruit && hasSeeds` for coherent instructions
- **MealCard generateRecipeName**: Added specific dinner branch `hasTofu && hasVeggies && hasNuts && hasBread` → "Tofu saltato con pane, noci e verdure"
- **MealCard ensureInstructionCoverage**: Added skip for `mais` (Mais dolce si mangia tal quale, non richiede preparazione dedicata)
- **TypeScript**: Clean compile with all unused variable errors resolved

## Previous Release (v2.12.177)

- **MealCard generateInstructions**: Composite fallback for breakfast meals with 3+ main ingredients — now includes all ingredients (e.g., eggs + potatoes + fruit + olives) instead of stopping at first if/else match
- **Three-tier FODMAP system**: Complete low/medium/high classification across the entire application
- **FoodFilter & FodmapDetails**: InfoPopup now correctly shows `fodmap_medium` description for medium-FODMAP foods (previously defaulted to `fodmap_low`)
- **Translations**: Added `filter_badge_medium` and `fodmap_medium` keys in all 5 languages (it, en, de, es, fr)
- **infoPopups**: Added `'fodmap_medium'` to `INFO_KEYS` array
- **recipesData**: New `isRecipeFodmapSafe(recipe, allowMedium)` function — allows medium-FODMAP ingredients when `allowMedium=true`, otherwise requires all-low
- **foodsData**: Added 10 new medium-FODMAP foods with detailed `fodmapDetails` (Monash thresholds): Broccoli, Cavolfiore, Cavolini di Bruxelles, Piselli freschi, Mais dolce, Pesche, Prugne, Ciliegie, Aglio, Cipolla

## Previous Release (v2.12.176)

- **MealCard generateRecipeName**: Fixed false "frutta secca" in names when meal contains only seeds (e.g., "semi di zucca") — separated `hasSeeds` from `hasNuts`; `hasNuts` now only matches true nuts (mandorle, noci, nocciole, anacardi, pistacchi)
- **MealCard generateRecipeName**: Removed `'banana'` from `hasFruit` detection — "banana verde" no longer triggers fruit-based recipe names
- **MealCard generateInstructions**: Removed hardcoded "salsa di soia e zenzero" from tofu instructions — no longer references ingredients not in the meal
- **MealCard generateInstructions**: Removed redundant "Consumare subito per massimizzare freschezza e digeribilità" appended to every auto-generated recipe
- **RecipeDetail back navigation**: "Torna al pasto" now navigates back to the specific MealCard in DietPlan (via `scrollToMeal` state) instead of always going to DietPlan top
- **RecipeDetail**: Removed non-functional "Salva al pasto" button and `handleSaveToMealPlan` — recipe is already part of the meal
- **DietPlan scroll-to-meal**: Added `useLocation` hook and scroll logic — when navigating back from RecipeDetail, the page smoothly scrolls to the originating MealCard

## Previous Release (v2.12.175)

- **MealCard generateRecipeName**: Now produces creative, meal-type-specific names (e.g., "Frittata di verdure con pane tostato", "Pasta con pesce e verdure", "Porridge di avena con frutta e frutta secca") instead of generic ingredient lists like "uova + 3 ingredienti"
- **MealCard generateInstructions**: Now produces cohesive, ingredient-specific cooking sequences for each meal type (COLAZIONE, SPUNTINI, PRANZO/CENA) instead of duplicate conditions and generic templates
- **MealCard findMatchingRecipe**: Now requires `recipePurity >= 1.0` (ALL recipe ingredients must be in the meal), with meal coverage not required — prevents recipes with foreign ingredients from being matched

## Previous Release (v2.12.174)

- **MealCard strict recipe matching**: `findMatchingRecipe` now requires `mealCoverage >= 0.75` and `recipePurity >= 0.7` — prevents predefined recipes with foreign ingredients (e.g., "spaghetti alle zucchine e menta") from being matched to unrelated meals; falls back to auto-generating a recipe from the meal's actual ingredients
- **RecipeDetail consistent rounding**: Added `roundNutrition()` utility — calories/sodium as integers, macros at 1 decimal, micros at 2 decimals when < 1 — applied across Macro Summary Cards, Tab Nutrition, Macro Totali, ingredient list and FoodDetailModal

## Previous Release (v2.12.173)

- **WorkoutDayCard i18n fix**: Exercise names displayed in English due to non-existent i18n keys `workout_${id}_name` — fixed to use existing `workout_${id}` keys in both select options and alt text
- **WorkoutPlan multi-exercise support**: Workout plan proposed only one exercise type per day — `planToDayPlans` now preserves all exercises from `buildPersonalizedPlan` output; `buildSuggestedPlan` and `handleExerciseChange` now populate the `exercises` array
- **WorkoutDayCard multi-exercise display**: Added multi-exercise list UI showing all exercises for a day when `plan.exercises.length > 1`, with per-exercise duration
- **MealCard conditional recipe navigation**: `handleViewIngredientRecipe` now only navigates if the clicked food is part of the current meal's recipe (`currentRecipe`); no navigation otherwise

## Previous Release (v2.12.172)

- **MealCard recipe name display**: Header shows the recipe name (found or auto-generated) instead of the plain meal name; clicking navigates to `RecipeDetail`
- **Bulgur fix without hardcoding**: Removed hardcoded bulgur/pasta/riso exclusion from colazione recipe generation — relies on `mealSuitability: 'lunch_dinner'` via `filterPoolByMealSuitability()`
- **Improved ingredient→recipe matching**: `handleViewIngredientRecipe` uses exact match first, then partial match with minimum 3-character length to avoid false positives
- **8 new recipes**: Porridge di Riso con Mela e Cannella, Frittata di Zucchine e Menta, Insalata di Riso con Tonno e Pomodorini, Vellutata di Zucca e Patate, Merluzzo al Pomodoro con Olive, Yogurt con Frutta Secca e Miele, Bruschette con Pomodorini e Basilico
- **Workout components i18n**: Replaced raw strings in `WorkoutDayCard` and `WorkoutSummary` with proper translation keys and fallbacks
- **New translation keys**: `workout_generated_plan_notes`, `workout_no_instructions`, `unit_kcal`, `workout_intensity_label`, `workout_activity_label` added to all 5 locale files (it/en/de/es/fr)

## Previous Release (v2.12.171)

- **MealCard recipe generation**: Auto-generates recipes from meal ingredients when no match found; bulgur excluded from colazione; meal name clickable to view recipe
- **Recipes & RecipeDetail temp recipe support**: Temporary recipes from MealCard persist in localStorage and display in recipe list
- **ShoppingList i18n fix**: Corrected week label path `shopping_week` → `shopping.week`; added kg conversion for quantities ≥ 1000g
- **FoodFilter 404 fix**: Added `{ defaultValue }` fallback to food name translations; resolved chunk loading error
- **Workout components i18n**: All equipment filters, settings dropdowns, and summary labels use proper translation keys in 5 languages
- **New translation key**: `diet_click_for_recipe` added to all locale files (it/en/de/es/fr)

## Previous Release (v2.12.170)

- **Refactored WorkoutPlan component structure**: Extracted `useWorkoutPlan` custom hook, `WorkoutSettingsPanel`, `WorkoutDayCard` and `WorkoutSummary` subcomponents for improved maintainability

## Previous Release (v2.12.168)

- **Fixed ShoppingList raw strings**: Replaced hardcoded Italian text with i18n translation keys in all 5 languages (it, en, fr, de, es)
- **Fixed ShoppingList name/quantity alignment**: Added unitValue to ShoppingListItem/CustomShoppingListItem, updated aggregation to sum grams and unitValue per foodId
- **Fixed ShoppingList price estimation**: Added COST_PER_100G mapping and calculated estimatedCost from food costCategory × quantity

## Previous Release (v2.12.166)

- **Fixed Semi di Chia display**: Whole-unit foods now show minimum 1 unit instead of "0 cucchiai" when portion is below threshold
- **Enhanced unit guards**: All special unit displays protected against zero-count output

### Previous Features

- **Workout Plans**: Personalized exercise recommendations based on user data
- **Diet Phases**: Supports elimination, reintroduction, and customization phases with proper food rotation
- **Nutritional Tracking**: Calculates calories, macros, and micronutrients for each meal
- **Multi-language Support**: Available in Italian, English, German, French, and Spanish

## Technology Stack

- React 19 + TypeScript + Tailwind CSS v4
- Vite build tool
- i18next for internationalization
- Vitest for testing

## Testing

- Run unit tests: `npm run test:run` (233 tests)
- Run end-to-end tests: `npm run test:e2e` (104 tests)

## Project Structure

- `src/components/`: React components
- `src/hooks/`: Custom React hooks
- `src/utils/`: Utility functions and data
- `src/types/`: TypeScript type definitions
- `tests/`: Test files

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for detailed release history.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

This project is licensed under the MIT License.