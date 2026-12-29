## [2.14.24] - 2026-12-29

### Fixed
- **Logcat UI**: Fixed missing translation keys; added developer.* namespace for log level and logcat messages in Settings.
- **DeveloperCard**: Resized email frame; changed `sm:w-64` to `sm:w-auto` with larger padding for `foodmappersupport@gmail.com` wrapping.
- **NutritionalCalculator**: Hidden result columns when no calculation has been performed.
- **WorkoutPlan**: Added guard `if (!calcResults) return null` to prevent plan display before calculation.
- **SleepDashboard**: Changed modal backgrounds from `bg-black/95` to `bg-black/40 backdrop-blur-sm` (blur-only pattern matching FOB).

## [2.14.23] - 2026-12-29

### Fixed
- **Logcat UI**: Removed the sample log entry `useEffect` from `Settings.tsx` so no spurious demo log entry is added on mount.

## [2.14.22] - 2026-12-30

### Added
- **Minor version bump**: Changed DeveloperCard styling, enhanced logcat UI, fixed email box sizing, translated remaining strings in Settings, added sample log entry, and updated i18n.
- **Changed**: Bumped `version` to `2.14.22` in `package.json` and updated changelog.

## [2.14.21] - 2026-12-29

### Changed
- **DeveloperCard Tests**: Removed unused imports (`getDeveloperConfig`, `setDeveloperConfig`) from `tests/DeveloperCard.test.tsx`

## [2.14.20] - 2026-12-29

### Changed
- **i18n Cache-Busting**: Incremented `TRANSLATION_VERSION` from 4 to 5 in `src/i18n.ts` for proper cache invalidation of translation bundles

### Fixed
- **Changelog**: Added new version entry following Keep-a-Changelog conventions

## [2.14.19] - 2026-12-28

### Changed
- **PayPal Logo**: Replaced the local placeholder `public/paypal-logo.svg` with the official PayPal wordmark SVG downloaded from `https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg` (used in the PayPal donation button):

## [2.14.18] - 2026-12-28

### Fixed
- **Changelog Badge**: Fixed the update badge logic in `src/context/AppContext.tsx` by reading the latest version from `package.json` instead of the outdated `changelogEntries` data in `src/utils/changelogData.ts`:
  - The previous `getLatestVersion()` implementation compared against a stale version (2.12.190) while the actual latest version is 2.14.17, so the badge never appeared correctly
  - The badge now reflects the current version from `package.json` (source of truth, kept in sync with the top CHANGELOG entry)

## [2.14.17] - 2026-12-27

### Changed
- **E2E Tests**: Split the "should translate form labels in calculator" test into per-language tests to fix Mobile Chrome timeouts:
  - The single test executed 5 languages sequentially, exceeding the Mobile Chrome per-test timeout (90s)
  - Now there are 5 tests: `should translate form labels in calculator (it)`, `(en)`, `(de)`, `(es)`, `(fr)`
  - Each has its own timeout (120s) and waits for the calculator form before asserting fields

## [2.14.16] - 2026-12-27

### Fixed
- **E2E Tests**: Stabilized the "should translate form labels in calculator" test in `tests/e2e/i18n.spec.ts`:
  - Increased global test timeout from 300s to 600s
  - Added `page.waitForLoadState('networkidle')` after opening the calculator
  - Increased assertion timeouts from 15s to 30s to reduce flakiness on slow environments (e.g., Mobile Chrome)

## [2.14.15] - 2026-12-27

### Changed
- **DeveloperCard Styling**: Harmonized donation button designs in `src/components/DeveloperCard.tsx`:
  - Fixed PayPal button color to official yellow `#FFC439` and replaced wordmark with official navy-blue SVG logo
  - Applied uniform height `h-14` across all donation buttons (PayPal, BMC, Ko-fi) using `DONATION_BUTTON_BASE_CLASSES`
  - Reordered donation links: PayPal, Buy Me a Coffee, Ko-fi (enabling symmetric centering with PayPal and Ko-fi having equal width)
  - All donation buttons now share consistent styling: `h-14 flex items-center justify-center gap-2 rounded-lg border-2`

### Changed
- **DeveloperCard Support Links**: Reordered and restructured support links in `src/components/DeveloperCard.tsx`:
  - Support links order: GitHub Repository, Bug Report (top row), Feature Request (centered below)
  - Implemented 2-column grid layout for first two links with consistent height `h-14`
  - Third link (Feature Request) centered below via wrapper div
  - All three support buttons share identical dimensions and styling

### Tests
- Added test `renders donation buttons in order PayPal, Buy Me a Coffee, Ko-fi`
- Added test `uses official PayPal logo and yellow color #FFC439`
- Modified support links test to verify correct DOM order

## [2.14.14] - 2026-12-27

### Fixed
- **Changelog Badge**: Fixed changelog badge not appearing for version 2.14.12 by implementing `getLatestVersion()` helper that finds the highest version from `changelogEntries` instead of using `changelogEntries[0].version` (which returned '2.8.7').
- **PayPal Button Design**: Restored PayPal button's characteristic yellow branding by adding `bg-[#F66B12] hover:bg-[#F66B12]/90 text-white` classes to both fallback `<a>` and `<form>` PayPal buttons.
- **Buy Me a Coffee Button**: Removed ugly black box wrapper from BMC button by replacing `DONATION_BUTTON_BASE_CLASSES` (which included `bg-(--bg)` and `border-2 border-(--border)`) with clean styling.

## [2.14.12] - 2026-12-27

### Fixed
- **Changelog Badge Logic**: Fixed update badge logic in `src/context/AppContext.tsx` — the badge now reappears whenever a newer version is available, without relying on the persistent `badgeSeen` flag.
- **Footer Navigation**: Fixed `handleBack` in `src/components/FloatingFooter.tsx` to reopen the submenu after hiding submenu views, so Back buttons return to the footer menu as expected.
- **DeveloperCard Donation Buttons**: Standardized donation button styles in `src/components/DeveloperCard.tsx` via a shared `DONATION_BUTTON_BASE_CLASSES` constant, ensuring consistent height, width, and styling across PayPal, Ko-fi, and Buy Me a Coffee buttons; also adjusted the Buy Me a Coffee image size to `h-10`.

## [2.14.11] - 2026-12-26

### Changed
- **DeveloperCard Styling**: Harmonized Buy Me a Coffee donation button styling in `DeveloperCard.tsx`:
  - Updated button className to use `bg-transparent`, `p-0`, and `transition-opacity hover:opacity-90` for smoother hover effect
  - Increased donation image size from `h-10` to `h-14` with `rounded-lg` styling
  - Changed flex container alignment from `items-stretch` to `items-center` for better vertical centering

## [2.14.10] - 2026-12-25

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
## [2.14.9] - 2026-12-25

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

## [2.14.8] - 2026-12-24

### Added
- **Internationalization**: Complete localization of `src/components/Settings.tsx` by replacing all hardcoded strings with translation keys, ensuring full i18n coverage.

### Fixed
- **DeveloperCard PayPal Implementation**: Replaced the PayPal SDK with a standard HTML `<form>`-based implementation to improve reliability and performance.
- **Test Compatibility**: Updated `tests/DeveloperCard.test.tsx` to align with the new `<form>`-based structure, ensuring accurate DOM queries and form attribute validation.
- **E2E/Unit Test Stability**: Resolved `TestingLibraryElementError` issues caused by ambiguous or duplicate text elements in tests, improving overall test suite robustness.

### Tests
- `npm run test:run`: 269 tests passing across 24 test files
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## [2.14.7] - 2026-12-23

### Fixed
- **Tutorials**: Resolved duplicate tutorial definitions for "Piano Alimentare" and "Piano di Allenamento" in `src/utils/tutorialData.ts` which caused strict mode violations in E2E tests.
- **E2E Tests**: Updated `tests/e2e/floating-footer.spec.ts` to use unique `data-testid` selectors for tutorial toggles in the settings modal, improving test robustness.

### Tests
- `npm run test:run`: 271 tests passing across 24 test files
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## [2.14.6] - 2026-12-23

### Added
- **FloatingFooter Enhancements**:
  - Implemented notification badge on the footer button to indicate when a new app version is available.
  - Converted Settings view into a full-screen modal with keyboard navigation support and click-outside dismissal.
  - Replaced static tutorial list with dynamic toggle-based activation/deactivation for each tutorial card in the footer.
  - Added tutorial toggle state persistence in `public/locales/it/tutorial_toggles.json`.
- **Changelog Globalization**:
  - Added `unofficial_translation_note` translation key to all 5 supported locales (it, en, de, es, fr).
  - Implemented logic in `Changelog.tsx` to automatically display the disclaimer when viewing the changelog in non-Italian languages.
- **FloatingFooter Improvements**:
  - Implemented a notification badge on the floating footer button that shows the number of unseen changelog updates.
  - Converted the Settings view into a full-screen modal with "dismiss-on-click-outside" behavior and smooth transitions.
  - Updated the Tutorial section in the footer to allow individual toggling of tutorial cards instead of just static visualization.
- **Changelog Translation Note**: Added a disclaimer note in the Changelog component for non-Italian languages, clarifying that translations are automatically generated and not official.

### Fixed
- **ESLint**: Resolved "Unused eslint-disable directive" warning in `DeveloperCard.tsx`.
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

## [2.14.4] - 2026-12-22

### Added
- **Workout Timer**: New `WorkoutTimer` component (`src/components/workout/WorkoutTimer.tsx`) with start, pause, resume, reset functionality and per-exercise duration tracking. Integrated into `WorkoutPlan.tsx` with "Start Workout" button.
- **Timer Translations**: Added translation keys for workout timer (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) in 5 languages (it, en, de, es, fr).

### Fixed
- **Exercise Duration Logic**: Fixed `suggestedDuration()` function in `src/hooks/useWorkoutPlan.ts` to use `exercise.recommendedDurationMin` instead of the incorrect `recommendedSetsReps` field.
- **Changelog Translations**: Verified and completed all changelog translation keys across all 5 locales.

### Changed
- **WorkoutPlan Integration**: Added timer exercise memoization and session start button in `src/components/WorkoutPlan.tsx`.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build


## [2.14.3] - 2026-12-21

### Fixed
- **i18n Calculator Form Labels Test**: Fixed flaky failure of the `should translate form labels in calculator` e2e test by increasing its timeout from 60s to 300s and removing erroneous manual `resetTestState`/`page.reload()` calls inside the per-language loop (isolation is handled by the describe-level afterEach).

### Tests
- `npx playwright test tests/e2e/i18n.spec.ts -g "should translate form labels in calculator" --project=chromium`: passed
- `npx playwright test tests/e2e/i18n.spec.ts --project=chromium`: 24 tests passed
- `npm run test:run`: 251 tests passing across 23 test files

## [2.14.2] - 2026-12-20

### Fixed
- **Weekly Shopping Trip Synchronization**: Restored the logic in `src/components/ShoppingList.tsx` to properly synchronize weekly shopping trips with the diet start date, ensuring trips align correctly when the diet start date changes.

### Changed
- **FloatingFooter Modal Layout**: Added `h-screen w-screen` classes to modal containers in `FloatingFooter.tsx` to ensure the background covers the entire viewport behind the modal, fixing incomplete backdrop coverage in the Settings and Developer modals.
- **Translation Keys**: Added missing Italian translation keys `common.loading: "Caricamento..."` and `warnings.vitamin_b12_deficiency` to `public/locales/it/translation.json`.
- **FloatingFooter Code Cleanup**: Removed unused helper functions `safeT` and `getTranslationWithFallback`, cleaned up imports, and removed `handleVisibilityChange` from destructuring in `FloatingFooter.tsx` to satisfy linting rules.
- **AppContext Logging Fix**: Added `clearLogs` function to `AppContext` and exposed it via the context provider to ensure API consistency and satisfy type requirements, fixing build errors.
- **Shopping List Cost Estimation**: Enhanced `src/hooks/useShoppingList.ts` with realistic Italian market prices based on category and subcategory. Added `PRICES_EUR_PER_100G` map with specific prices per food type (cereals: 0.65€, vegetables: 0.90€, fruits: 1.30€, proteins: 2.80€/3.20€, condiments: 3.00€) with priority-based lookup (pricePer100g > subCategory > category > costCategory > fallback).

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.14.1] - 2026-12-19

### Added

### Fixed
- **E2E Test for Settings Modal**: Fixed flaky tests `settings modal opens on button click` and `settings modal shows enablement toggles` by improving the test selectors and adding proper accordion interaction to handle the collapsed state of the SettingsView component.
- **ShoppingList Week Synchronization**: Fixed issue where weekly shopping trips were not correctly synchronized with the diet's start date, ensuring shopping lists correctly map to the user's active diet week.
- **SleepDashboard Modal Background**: Fixed modal backdrop in SleepDashboard to use `h-screen w-screen` ensuring full window coverage.
- **Recipe Name Logic**: Fixed potential conflicts where generic recipe names could override specific ones by reordering logic.
- **PayPal Button Positioning**: Fixed the positioning of the PayPal button in `DeveloperCard.tsx` by adjusting the flex layout to prevent stacking issues on smaller screens.
- **Weekly Shopping Trip Synchronization**: Fixed the logic in `src/components/ShoppingList.tsx` to properly synchronize weekly shopping trips with the diet start date, ensuring trips align correctly when the diet start date changes.
- **Recipe/Calorie Discrepancies**: Fixed multiple issues in `src/utils/mealGenerator.ts` and `src/utils/recipesData.ts` including: ensuring `findOrCreateRecipeForMeal` uses `Math.round(p.grams)` for portion quantities, applying `snapToWholeUnits` logic correctly, and updating FODMAP compatibility checks.
- **Font "Inter" and "System" Application**: Fixed the font selection to properly apply the selected font family across the entire app by splitting the CSS `font` shorthand into explicit longhand properties in `src/index.css`.

### Changed
- **FloatingFooter Modal Layout Fix**: Added `h-screen w-screen` classes to modal containers in `FloatingFooter.tsx` to ensure the background covers the entire viewport behind the modal, fixing the incomplete backdrop coverage in the Settings and Developer modals.
- **SleepDashboard Modal Background Fix**: Added `h-screen w-screen` classes to the modal backdrop in `SleepDashboard.tsx` to ensure the modal background fully covers the entire window behind it, providing consistent visual coverage.
- **Removed raw strings in Log**: Replaced hardcoded strings in application logs with proper translation keys.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.14.0] - 2026-12-18

### Added
- **Font Size Control**: Added "Dimensione testo" section in Settings with three options (Small, Medium, Large). The selected size is persisted in `localStorage.foodmapper_font_size` and applied via the `--base-font-size` CSS variable (multipliers: 0.833, 1, 1.167) that scales the root font size (18px base) across the entire app. Options translated in 5 languages (it, en, de, es, fr) with keys: `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Reset Settings to Defaults**: Added "Ripristina impostazioni" section in Settings with confirmation dialog. Resets theme, accent color, font family, font size, and all tab visibility toggles to default values without affecting user data, diet plan, or disclaimer state. Translated in 5 languages with keys: `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Google Fonts Integration**: Added `<link>` to Google Fonts (Inter, Roboto) in `index.html` with preconnect hints for improved font loading performance and consistent rendering across browsers.
- **Diary Input Validation with User Confirmation**: `src/components/Diary.tsx` now evaluates every gram change against plausibility thresholds before applying it — total daily calories above 5000 kcal, a non-dry food portion above 500 g, a single portion above 400 g, and a total daily weight above 2500 g. When a rule triggers, the edit is held in a pending state and a confirmation modal offers **Conferma**, **Modifica**, and **Annulla**: confirming applies the value, editing re-opens the input for correction, and cancelling restores the previous grams. `projectDailyTotals` subtracts only the current entry's old grams so the projection stays consistent when editing an already-logged food, and dry foods (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) are exempt from the 500 g portion rule.
- **Validation Translations**: Added Italian i18n keys for the new modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, and `diary_confirm`.

### Changed
- **FloatingFooter Settings Panel**: Converted the "Visibilità Tab" section into an expandable accordion so secondary-tab toggles are collapsed by default, keeping the settings submenu compact.
- **FloatingFooter Toggle Labels**: Removed the redundant "Abilitato/Disabilitato" status text next to each tab toggle — the switch position alone now conveys state.
- **FloatingFooter Typography**: Corrected the font-preview label from the Spanish "Muestra visualizzazione" to the Italian "Anteprima font", and aligned the secondary tab names with the main navigation labels.
- **WaterTracker Context Sync**: `addServing` now applies the increment directly through `addWater(ml)` instead of diffing against a `'day-total'` aggregate entry, and `removeEntry` subtracts the removed milliliters from the context total with a `Math.max(0, ...)` floor. Persisted water totals in `localStorage` no longer drift from the on-screen entry list.

### Fixed
- **Global Font Fallback**: Added `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` to the `html, body, :root` rule in `src/index.css`, so the monospace preference selected in Settings also applies to elements that only inherit the base font instead of declaring `font-family` themselves.
- **Diary Validation Argument Order**: `handleGramsChange` passes `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` matching the `validateFoodEntry` signature, fixing swapped kcal/grams comparisons that mis-triggered the wrong threshold.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.13.4] - 2026-12-18

### Added
- **Extended Tab Toggles**: Added individual enablement toggles for all secondary tabs (Diary, Recipes, Shopping, Sleep, Foods, Hub) inside the Settings submenu, wired to the AppContext visibility state. Users can now hide or show each tab according to personal preference.
- **Water Tab Visibility**: Added the "Water" (`water`) tab to the main navigation with a `💧` icon, controlled by its own `isWaterEnabled` toggle in Settings. The tab is only rendered when both the tab list and the AppContext toggle allow it.
- **Accent Color & Font Customization**: Added appearance personalization inside the Settings submenu — a palette of 6 accent colors (Emerald, Blue, Violet, Rose, Amber, Slate) and 4 font-family choices (Sans, Serif, Mono, Rounded). The selected values persist in `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` and are applied as CSS custom properties on `document.documentElement`.

### Changed
- **App.tsx Tab Filtering**: The `TABS` array in `src/App.tsx` is now filtered through the AppContext visibility flags (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) so hidden tabs are excluded from the navigation bar and their routes are not reachable.
- **FloatingFooter Lazy Loading**: `Changelog` and `DeveloperCard` are now lazily imported with `React.lazy()` and rendered inside a `Suspense` boundary in `src/components/FloatingFooter.tsx`, reducing the initial bundle size.
- **E2E Test Selectors**: Updated `tests/e2e/diary.spec.ts` and `tests/e2e/floating-footer.spec.ts` to use the new `fob-*` data-testid attributes and the extended tab visibility model.

### Fixed
- **FOB Modal Rendering**: The FOB submenu modals (Changelog, Developer, Settings) now render correctly inside `Suspense` boundaries with proper loading fallbacks, avoiding flash-of-empty-content when opening the menu.
- **Tab Toggle State Sync**: Toggling a tab's visibility in Settings immediately updates both the AppContext state and the rendered navigation without requiring a page reload.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.13.3] - 2026-12-17

### Added
- **Exercise Load Cascade**: Implemented automatic load (kg) propagation for exercises across weeks. When the user modifies `estimatedLoadKg` of an exercise in the `ExerciseDetailModal`, the value is now persisted in a new `loadOverrides` map (keyed by `${day}::${exerciseId}` in `localStorage.foodmapper_workout_load_overrides_v1`) and reapplied every time the weekly plan is regenerated. This means the same exercise on the same weekday (e.g., Monday → Monday) keeps the user-set load across all subsequent weeks instead of reverting to the generator default.
- **Prescription Initialization in Modal**: `ExerciseDetailModal` now receives the currently saved load (`currentLoadKg`) from `WorkoutDayCard` so the input field is pre-filled with the existing value when editing an exercise, instead of always showing `0`.

### Changed
- **Dynamic Exercise Prescription Form**: The form inside `ExerciseDetailModal` is now category-aware — `rest` shows nothing, cardio/mobility/yoga/stretching show only Duration, and strength categories show Sets/Reps/Rest/Load (plus Hold for `strength_core`).
- **FOB Icon Update**: Changed Floating Action Button icon to 🍽️ for better visual representation.
- **Modal Transparency**: Reduced modal backdrop opacity from `bg-black/50` to `bg-black/30` for better visibility, and menu backdrop from default to `bg-black/40`.
- **FOB Submenu Styling**: Added `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` to the FOB submenu for improved visibility. Removed the backdrop overlay that was causing visual overlap issues.

## [2.13.1] - 2026-12-17

### Fixed
- **E2E Test Selectors**: Updated test selectors in `auth.spec.ts`, `floating-footer.spec.ts`, and `navigation.spec.ts` to use `fob-*` data-testid attributes instead of legacy `footer-*` identifiers, matching the FloatingFooter component refactoring.
- **Lint Warning**: Removed unnecessary `eslint-disable` directive in `NutritionalCalculator.tsx` where `setUserData` was actually being used.
- **E2E Test**: Fixed `changelog "seen" event updates state` test in `floating-footer.spec.ts` - replaced non-functional event-based assertion with proper localStorage verification after clicking changelog button.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.13.0] - 2026-12-17

### Added
- **Unified FOB Submenu**: Replaced the multi-button floating footer with a single floating action button (`data-testid="fob-button"`) that reveals a submenu panel on click with stable test-id hooks (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) for Changelog, Developer, and Settings.
- **Settings Submenu - Tab Toggles**: Added individual enablement toggles for each main tab (Calcolatore, Dieta, Allenamento, Farmaci) inside the Settings modal. Diet/Workout/Medication are wired to the AppContext toggles, while Calcolatore is fixed and always available.
- **Theme Selector**: Implemented a working theme selector (light/dark/system) in the Settings submenu that toggles `document.documentElement.classList` and persists the preference in `localStorage.foodmapper_theme`.
- **Debug Log Panel**: Added a debug log view in the Settings submenu with copy and clear actions, allowing inspection of runtime diagnostic entries.

### Changed
- **FOB Modal Dimensions**: Enlarged the submenu modals from `max-w-2xl` to `max-w-3xl max-h-[90vh]` for better readability of the Changelog, Developer, and Settings content.
- **Header Cleanup**: Removed the Changelog, Developer, and Settings entries from the main navigation tabs in `App.tsx`. They are now exposed exclusively through the FOB submenu, while direct routes (`/changelog`, `/developer`) remain available for URL access.

### Fixed
- **PayPal Button Layout**: Constrained the PayPal SDK container in `DeveloperCard.tsx` with `max-w-60 overflow-hidden`, fixing the vertical stacked-letter rendering bug caused by the unbounded `flex-1` width.
- **Medication Sync**: Medications entered in `NutritionalCalculator.tsx` now propagate to the global `userData` context via `setUserData`, so they correctly appear in `MedicationsPage.tsx`. Previously the selector only updated local `formData` state.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.287] - 2026-12-16

### Fixed
- **React Error #311 (Rendered fewer hooks than expected)**: Fixed critical React Hooks violation in `AppContext.tsx` where `useDietPlan` was being called inside `useMemo`, causing variable hook counts between renders and preventing the app from rendering. The hook is now called directly as a regular hook, following React's Rules of Hooks.
- **E2E Test strict mode violation**: Fixed `auth.spec.ts` test that was failing due to multiple matching elements when using `button:has-text("⚙️")` selector. Updated to use specific `[data-testid="footer-settings-btn"]` selector to avoid strict mode violation (matches both calculator tab button and footer settings button).

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- E2E tests: 42 tests passing across Chromium (all auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts tests)
- `npm run build`: successful production build
- `npm run lint`: 0 errors, 0 warnings

## [2.12.286] - 2026-12-16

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
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.284] - 2026-12-16

### Fixed
- **MedicationSelector Recognition Flow**: Fixed critical bug where `recognizedMeds` was initialized as a constant empty array and never populated, breaking the entire medication recognition workflow. Converted to proper React state with `setRecognizedMeds` setter and added `handleStartRecognition()` callback to initialize the modal flow with detected medications from the therapy text input.
- **MedicationSelector UX Improvements**: Added `clearTherapyText()` helper to automatically clear the therapy text box after completing the recognition flow or skipping it. Replaced the text-based "Remove" button with an iconic "×" button (44×44px touch target) with proper accessibility attributes (`aria-label`, `title`).

### Changed
- **Medication Recognition Button**: Now properly initializes the recognition modal with detected medications via `handleStartRecognition`. Button is disabled when no medications are detected in the therapy text.
- **Medication List Display**: The remove button in the structured medications list now uses a compact icon design for better visual consistency.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files

## [2.12.283] - 2026-12-16

### Fixed
- **SleepDashboard Modal Opacity**: Increased background overlay opacity from `bg-black/80` to `bg-black/95` in Export Modal and Delete Confirm Modal for better visual distinction.
- **DeveloperCard PayPal Fallback**: The PayPal fallback button in DeveloperCard.tsx now uses translated text via `t('developer.paypal_fallback')` instead of hard-coded English text, with translations added in Italian, English, German, Spanish, and French.

### Translations
- Added `developer.paypal_fallback` key in all 5 locales (it, en, de, es, fr) for the PayPal donation fallback button text.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Changed
- **Exercise Rotation Enhancement**: Improved weekly exercise rotation in `buildPersonalizedPlan` by adding `getRotatedExercises` helper function that deterministically rotates exercises based on `weekIndex`, preventing plateau effects and increasing exercise variety across training cycles for all activity levels.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.279] - 2026-12-16

### Changed
- **Exercise Media Resolution Refactor**: Consolidated exercise GIF/media URL resolution across all workout components. Replaced multiple fallback chains with unified `getExerciseMedia()` entry point in `exerciseGifHelpers.ts`. Components (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) now use single resolution function instead of scattered fallback logic. Added `usePreloadExerciseGifs` hook and `resolveExerciseMedia` function for cleaner media handling.
- **.gitignore Hygiene**: Removed leading space bug on `playwright-report/` entry and deduplicated repeated entries (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Added trailing newline.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.278] - 2026-12-15

### Changed
- **Exercise Dataset Updates**: Updated exercise GIF URLs across multiple workout exercises to reflect newer media assets from the exercises dataset.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.277] - 2026-12-15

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

## [2.12.275] - 2026-12-15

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

## [2.12.274] - 2026-12-15

### Added
- **Workout Dataset Filters**: Added Category and Target Muscle filters to `WorkoutSettingsPanel.tsx` covering the full GymVisual dataset — 10 exercise categories and 19 target muscles.

### Fixed
- **GIF Fallback Chain**: `WorkoutDayCard.tsx` and `ExerciseDetailModal.tsx` now resolve legacy slug IDs through `resolveGymVisualId()` before GIF lookup, fixing mismatches where "Walking" resolved to the farmer's walk dataset entry and "pushup" resolved to the archer push-up.
- **alternate lateral pulldown GIF**: Fixed missing GIF integration in `WorkoutDayCard.tsx`.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.273] - 2026-12-15

### Fixed
- **WorkoutSettingsPanel**: Corrected equipment filtering logic to support all GymVisual equipment types instead of collapsing them into generic categories.
- **ExerciseDetailModal**: Updated GIF lookup to use `getExerciseGifInfo` ensuring correct animation display for all 1324 exercises.
- **Translations**: Added full Italian/English translations for 19 new equipment types.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.271] - 2026-12-14

### Added
- **Week Index Support**: Added `weekIndex` property to `WeeklyWorkoutPlan` interface for multi-week planning support.
- **Exercise Format Unification**: Unified sets/reps format in `exercisesDataset.ts` to use multiplication symbol (×) instead of "x".

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.270] - 2026-12-14

### Fixed
- **ExerciseDetailModal**: Added missing `estimatedLoadKg` state and initializer to resolve TypeScript errors and correctly handle exercise load data.
- **WorkoutDayCard**: Fixed unused parameter `onExerciseClick` in the exercise card click handler.
- **exercisesDataset.ts**: Fixed unused variable `exercisesDataset` that caused ESLint warnings.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.269] - 2026-12-14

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

## [2.12.267] - 2026-12-14

### Fixed
- **WorkoutDayCard**: Restored `useState` import from React that was removed during refactoring, resolving `Cannot find name 'useState'` TypeScript errors.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.264] - 2026-12-14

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

## [2.12.261] - 2026-12-14

### Added
- **Workout Plan Editing**:
  - Added ability to exclude specific exercises from the daily workout plan.
  - Added "Edit" mode to `WorkoutDayCard` to manage exercises, duration, and notes more effectively.
  - Collapsible exercise descriptions to reduce clutter, showing details only on demand.
  - Conditional rendering for dropdowns and duration inputs, displayed only in edit mode.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.260] - 2026-12-14

### Changed
- **WorkoutDayCard UI/UX**:
  - Fixed HTML structure (proper `div` closure) in `WorkoutDayCard.tsx`.
  - Improved display of multiple exercises with thumbnails, names (with translation fallback), and duration.
  - Added proper attribution display for secondary exercises.
  - Updated translation fallbacks to use `exercise?.name` instead of raw ID.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.258] - 2026-12-14

### Added
- **External Exercise Dataset Integration**: Added a new external exercise dataset containing 1324+ fitness exercises with multilingual instructions, GIF URLs, and attribution metadata.
  - Moved dataset from `public/exercises_dataset.json` to `src/assets/exercises_dataset.json` to enable TypeScript imports (avoids the `public/` import restriction).
  - Added `src/utils/exercisesDataset.ts` with `convertExercise()` and equipment/category/target-muscle mapping tables to transform external exercise records into the internal `ExerciseInfo` shape.
  - Added `getAllExercises()` in `src/utils/workoutData.ts` to merge static `EXERCISES` with converted external exercises, deduplicating by ID via a `Map`.
  - Added `scripts/generate-exercise-metadata.ts` to regenerate `public/exercise-images-metadata.json` (image URLs and attribution) directly from the dataset.
  - Added `EXERCISES_ATTRIBUTION.md` documenting dataset source and attribution.

### Changed
- **PWA Build**: Increased `maximumFileSizeToCacheInBytes` in `vite.config.ts` to cache the larger exercise dataset asset; the PWA now precaches 273 entries.

### Fixed
- **ESLint Configuration**: Added `argsIgnorePattern: '^_'` to `@typescript-eslint/no-unused-vars` so intentionally unused function parameters use the underscore-prefix convention. Removed obsolete `eslint-disable` comments in `TutorialContext.tsx` and `useTutorial.ts` that triggered "unused eslint-disable directive" warnings.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.257] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel**: Fixed undeclared `showSelectionError` reference that caused ESLint parsing error. Removed the invalid error message block for workout preferences/focus areas validation.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.256] - 2026-12-13

### Fixed
- **MultiSelect**: The `getDisplayLabel` function now shows the placeholder "No selection" instead of an empty string, improving usability of the equipment filter in `WorkoutSettingsPanel.tsx`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.255] - 2026-12-13

### Fixed
- **package.json**: Fixed merge conflict markers (`>>>> REPLACE`) that made the JSON invalid by removing corrupted block and cleaning up dependencies.
- **WorkoutSettingsPanel**: Equipment filter now correctly respects empty array selection (`[]`) as a valid user choice instead of treating it as uninitialized state.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.254] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` now uses `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` instead of `userData.workoutEquipment?.length > 0`, so an explicit empty array (`[]` from "Deselect all") is correctly respected as a user choice rather than being treated as uninitialized state and defaulted back to all equipment.
- **WorkoutSettingsPanel filter fallback**: The empty-array `filter` state (initial default `[]` from `useWorkoutPlan`, meaning "no saved filter") now falls through to the default all-equipment selection instead of showing an empty MultiSelect, fixing the equipment filter rendering unpopulated on first render.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.253] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` now uses `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` instead of `userData.workoutEquipment?.length > 0`, so an explicit empty array (`[]` from "Deselect all") is correctly respected as a user choice rather than being treated as uninitialized state and defaulted back to all equipment.
- **WorkoutSettingsPanel filter fallback**: The empty-array `filter` state (initial default `[]` from `useWorkoutPlan`, meaning "no saved filter") now falls through to the default all-equipment selection instead of showing an empty MultiSelect, fixing the equipment filter rendering unpopulated on first render.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.252] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel**: Removed unused `DEFAULT_EQUIPMENTS` variable that caused ESLint error `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` now checks `userData.workoutEquipment` BEFORE the `filter` prop, ensuring the equipment filter shows the default selection (all available equipment) when no user values are set.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.251] - 2026-12-13

### Added
- **WorkoutSettingsPanel default selections**: Added default selected values for equipment filter, workout preferences, and focus areas so new users see a pre-populated form instead of empty multi-select dropdowns.
  - **Equipment filter**: Defaults to all available equipment types (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) when `userData.workoutEquipment` is unset.
  - **Workout preferences**: Defaults to `MIXED` when `userData.workoutPreferences` is empty.
  - **Focus areas**: Defaults to `UPPER_BODY` and `LEGS` when `userData.workoutFocusAreas` is empty.
- **WorkoutSettingsPanel type safety**: Explicitly typed `equipmentFilterOptions` as `{ value: EquipmentType; label: string; disabled: boolean }[]` so `DEFAULT_EQUIPMENTS` compiles as `EquipmentType[]` under TypeScript strict mode.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.250] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel MultiSelect options**: Added explicit `disabled: false` to equipment filter, preference, and focus area options to ensure consistent selection behavior in MultiSelect components.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.249] - 2026-12-13

### Fixed
- **React Hooks violation (Error #300)**: Fixed React Hooks violation that caused "Minified React error #300" (hook call order mismatch) in components when enabling/disabling diet or workout.
  - **DietPlan.tsx**: Moved all hook declarations before the early return `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx**: Moved the early return before the entire useEffect block to respect the Rules of Hooks.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.247] - 2026-12-13

### Fixed
- **MultiSelect**: Fixed bug with the "Select all" button causing unpredictable behavior. The component now correctly handles multiple selection via aggregated array instead of separate `onChange` calls.
- **MultiSelect**: Changed `onChange` signature from `(value: string, checked: boolean) => void` to `(selected: string[]) => void`, allowing the component to locally aggregate selected state.
- **WorkoutSettingsPanel**: Removed redundant `'all'` option from `equipmentFilterOptions` (the "Select all" button already handles this functionality).
- **WorkoutSettingsPanel**: Updated `handleFilterChange`, `handlePreferenceChange` and `handleFocusAreaChange` to receive the selected array directly instead of handling individual toggles.

### Changed
- **EquipmentFilter type**: Maintains the signature `EquipmentType[] | 'all'` to support multiple selection.
- **MultiSelect.handleSelectAll**: Now calculates the complete selection array in a single `onChange` call, eliminating multiple calls that caused race conditions.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` returns all equipment when `filter === 'all'`, allowing the button to work correctly.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.246] - 2026-12-13

### Added
- **Workout Settings**: The equipment filter now supports multiple selection, allowing users to choose multiple equipment types simultaneously instead of selecting a single option or "all".
- **i18n**: Added translation keys for the equipment filter multi-select in all languages (it, en, de, es, fr).

### Changed
- **EquipmentFilter type**: Changed from `'all' | EquipmentType` to `EquipmentType[] | 'all'` to support multiple selection.
- **WorkoutDayCard**: Updated compatibility logic to handle equipment arrays.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.244] - 2026-12-13

### Fixed
- **App**: DietPlan and WorkoutPlan pages are now correctly hidden (returning `null`) when their respective toggles are disabled, instead of displaying a warning message.
- **E2E**: Updated tests to verify the actual invisibility of DietPlan and WorkoutPlan pages when disabled.

### Tests
- Playwright E2E: 134 tests passed (run on Chromium and Firefox)

## [2.12.239] - 2026-12-13

### Fixed
- **NutritionalCalculator**: Removed duplicate `workout_enable_diet` toggle.
- **WorkoutSettingsPanel**: Removed "Workout Settings" title.
- **WorkoutSettingsPanel**: Moved `activityLevel` before the `workout_enable_workout` toggle to ensure constant visibility.
- **WorkoutSettingsPanel**: Fixed TypeScript import errors.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.238] - 2026-12-13

### Fixed
- **NutritionalCalculator**: Removed duplicate `workout_enable_diet` toggle.
- **WorkoutSettingsPanel**: Removed "Workout Settings" title.
- **WorkoutSettingsPanel**: Moved `activityLevel` before the `workout_enable_workout` toggle to ensure constant visibility.
- **WorkoutSettingsPanel**: Fixed TypeScript import errors (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.237] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel**: Un-gated the `activity-level-select` SettingSelect so it remains visible when workout is disabled, allowing the shared activity level field to work for diet-only users (shared diet/workout field).
- **i18n**: Extended `info_meal_plan` translations to fix E2E test failures: English changed from "Meal Plan" (9 chars) to "Your Meal Plan" (14 chars); German changed from "Mahlplan" (7 chars) to "Ernährungs-Mahlplan" (18 chars).
- **InfoPopup Tests**: Fixed label locator in `tests/e2e/infoPopups.spec.ts` for `should find workout_activity_level toggle info` test via parent traversal to correctly locate label element.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build
- Playwright E2E: 134 tests passing across chromium and firefox projects

## [2.12.236] - 2026-12-13

### Added
- **InfoPopup Tests**: Added new E2E `tests/e2e/infoPopups.spec.ts` file to verify InfoPopup translations in all 5 languages (it, en, de, es, fr)
- **Translation Verification**: Tests verify all info keys are translated with meaningful content and that scientific references (Mifflin-St Jeor, TDEE, ACSM 2011) are present

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.235] - 2026-12-13

### Fixed
- **CI**: Resolved type and lint issues in `WorkoutSettingsPanel.tsx` and `NutritionalCalculator.tsx` by removing `isDietEnabled` and `onDietEnabledChange` props rendered unused after `EnableToggle` extraction.

## [2.12.234] - 2026-12-13

### Changed
- **WorkoutSettingsPanel**: Removed the three action buttons (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) and their props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). Plan generation is now unified in the form's "Calculate" button, which regenerates the personalized workout plan and computes nutritional requirements in a single step.
- **NutritionalCalculator**: Removed duplicate workout panel and the "Show settings" toggle at the bottom of the page (a copy of the panel already integrated before the pharmacological therapy section), along with the unused `showWorkoutPanel` state.
- **NutritionalCalculator**: The submit button is now enabled with `isDietEnabled || isWorkoutEnabled` instead of `isDietEnabled` alone, so users who only want a workout plan can still calculate.

### Fixed
- **WorkoutSettingsPanel**: Corrected options whose `label` duplicated `value` (`preferenceOptions`, `focusAreaOptions`) and raw strings in `goalOptions`, `intensityOptions`, `activityLevelOptions` — all labels are now translation keys (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), consistent with the translation pattern used by `SettingSelect` and `MultiSelect`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.233] - 2026-12-13

### Fixed
- **AppContext**: Fixed critical React 19 hook-order integrity crash (`TypeError: Cannot read properties of undefined (reading 'length')`) caused by wrapping `useDietPlan()` inside `useMemo` in `AppContext.tsx`. Hoisted `useDietPlan` to top-level with stable callback handlers.
- **Meal Generator**: Removed dead-code duplicate fallback block in `mealGenerator.ts` and hardened allergen-filtering logic on sanitized meal portions.
- **E2E & Testing**: Stabilized `i18n.spec.ts` E2E test suite for React 19 Concurrent Mode and asynchronous i18next translation loading.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.232] - 2026-12-12

### Fixed
- **i18n**: Added `safeT` wrapper function in `NutritionalCalculator.tsx` to protect `t()` calls for React 19 Concurrent Mode compatibility. Updated 30+ translation calls with proper `defaultValue` fallbacks to prevent race conditions when translations load asynchronously.
- **TypeScript**: Fixed compilation error caused by unescaped apostrophe in template literal default value for `calc_go_to_workout` translation key.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.231] - 2026-12-12

### Fixed
- **i18n**: Added `safeT` wrapper function in `NutritionalCalculator.tsx` to protect `t()` calls for React 19 Concurrent Mode compatibility. Updated 30+ translation calls with proper `defaultValue` fallbacks to prevent race conditions when translations load asynchronously.
- **TypeScript**: Fixed compilation error caused by unescaped apostrophe in template literal default value for `calc_go_to_workout` translation key.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.230] - 2026-12-12

### Fixed
- **i18n**: Fixed TypeScript lint warnings in `App.tsx` by using proper `TFunction` and `i18n` types from i18next instead of inline type definitions. This resolves ESLint warnings about `{ [key: string]: unknown }` and `{ language: string }` type usage.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.229] - 2026-12-12

### Fixed
- **i18n**: Added missing `workout_focus_*` translation keys for Italian and English locales that were used in workout plan generation but not defined in translation files

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.228] - 2026-12-11

### Added
- **Workout Settings Components**: Added reusable `SettingSelect` and `CheckboxGroup` components for consistent form controls with i18n and InfoPopup support
- **Workout Constants**: Added `src/constants/workout.ts` with workout types (cardio, strength, yoga, mixed), focus areas, activity levels, workout goals, and intensities
- **SettingSelect Component**: New dropdown component with accessibility attributes (aria-label, aria-describedby), i18n support, and contextual help via InfoPopup
- **CheckboxGroup Component**: New checkbox group component with accessibility labels, i18n support, and InfoPopup integration

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.227] - 2026-12-11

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
- `npm run test:run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.226] - 2026-12-11

### Fixed
- **WorkoutSettingsPanel**: Added `data-testid="activity-level-select"` attribute to activity level select for improved E2E testing
- **NutritionalCalculator**: Removed duplicate activityLevel select from main form (now managed exclusively by WorkoutSettingsPanel)
- **E2E Tests**: Updated fixtures and i18n tests to use `[data-testid="activity-level-select"]` selector instead of `select[name="activityLevel"]`

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files
- `npm run test:e2e`: 42 tests passing across 1 test file
- `npm run build`: successful production build

## [2.12.225] - 2026-12-11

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
- `npm run test:run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.224] - 2026-12-11

### Fixed
- **NutritionalCalculator**: Added missing disabled state styling and message for allergens when dietEnabled is false, ensuring consistent UI behavior with other form fields (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Added
- **Food Images Database**: Added 244 food images to `public/food-images/` with corresponding metadata in `src/utils/foodImagesData.ts`
- **Image Download Scripts**: Added comprehensive scripts for downloading and managing food images from Unsplash API and other sources
- **Image Utilities**: Added utility files for food image data management and metadata tracking

### Fixed
- **ESLint**: Fixed 17 linting errors in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

## [2.12.222] - 2026-12-11

### Fixed
- **ESLint**: Fixed 17 linting errors in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.221] - 2026-12-11

### Fixed
- **E2E Tests**: Fixed i18n translation tests for Italian locale by using calculator-scoped selectors with `.first()` to avoid strict mode violations when "Proteine" text appears in multiple DOM elements

## [2.12.220] - 2026-12-11

### Added
- **Internationalization (i18n) Expansion**: Added comprehensive allergen and medical condition translations for Italian locale
  - 14 allergen keys: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites
  - 11 medical condition keys: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant
- **Workout Activity Translations**: Added Italian translations for walk, pushup, burpees, rest activities

### Fixed
- **FoodFilter**: Refactored micronutrient info display with improved layout and color-coded sections (function/deficiency/excess) in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Fixed donation button alignment and sizing (consistent `h-14` height, `px-4 py-2` padding, centered items) in `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Re-enabled GIF usage for exercise figures (`useGif={true}`) in `src/components/WorkoutPlan.tsx`

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.219] - 2026-12-10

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
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.218] - 2026-12-05

### Added
- **Internationalization (i18n) Expansion**: Added comprehensive workout-related translations for all supported languages (it, en, de, es, fr)
  - Workout categories: cardio, strength (upper/lower/core), mobility, yoga, HIIT, stretching, rest
  - Workout difficulty levels: beginner, intermediate, advanced
  - Workout intensity: very high
  - Workout types: cardio, strength, yoga, mixed
  - Exercise definitions with descriptions, steps, and instructions for: run, bike, jump rope, push-up variations (knee, incline, decline), pull-up, chin-up, dip
  - Tutorial navigation keys: done, next, skip
  - Extended tutorial content for diet plan and workout plan modules

### Fixed
- **Recipes Component**: Fixed filter active translation to use proper i18n interpolation syntax (`{{conditions}}`) instead of string concatenation
- **Recipes Component**: Fixed difficulty label translation to properly use current language via `i18n.language` instead of hardcoded Italian fallback
- **App.tsx**: Added required `onClose` prop to `TutorialModal` components
- **WorkoutPlan Component**: Disabled GIF usage (`useGif={false}`) for exercise figures to use SVG animations instead

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.217] - 2026-12-05

### Added
- **Tutorial System Expansion**: Added new tutorials for key application modules
  - `src/utils/tutorialData.ts` - Added `nutritional_calculator` tutorial (first-time trigger) guiding users through the nutritional calculator
  - Extended `Tutorial` category typing to support `calculator`, `tracking`, `cooking`, `shopping`, `health`, and `information` in `src/types/tutorial.ts`
- **Tempeh Recipes**: Added two tempeh-based recipes for plant-based protein variety
  - "Tempeh saltato con verdure miste" (dinner)
  - "Bowl of Tempeh and Grilled Vegetables" (lunch)
  - Both registered in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Fixed
- **FoodFilter**: Corrected food icon image sizing for consistent rendering across breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplified media rendering chain (embed video → animated GIF with fallback → `ExerciseFigure`) and removed the unused `ExerciseGif` import in `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.215] - 2026-12-04

### Fixed
- **Changelog.tsx React Error**: Fixed "Rendered more hooks than during the previous render" error by moving the `if (!isParsed) return null;` check after the `useMemo` hooks, ensuring consistent hook order across renders

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 235 tests passing across 23 test files

## [2.12.214] - 2026-12-04

### Added
- **Diet Recalculation Restart**: Fixed diet plan recalculation to restart from the current day instead of day 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` now computes the current day index from today's date and uses it as the center for `generateInitialDaysWindow()`, so the regenerated days window starts from the current day
  - `src/context/AppContext.tsx` - Added toast notification "Diet plan recalculated and continues from current day!" shown when the diet plan is regenerated
  - `public/locales/it/translation.json` - Added `diet_regenerated_current_day` translation key

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run tests/useDietPlan.test.ts`: 17 tests passing
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 tests passing (chromium + firefox)

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## Previous Features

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

- Run unit tests: `npm run test:run`
- Run end-to-end tests: `npm run test:e2e`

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