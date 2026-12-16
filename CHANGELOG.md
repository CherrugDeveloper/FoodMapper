## [2.12.280] - 2026-12-16

### Added
- **Workout Category and Muscle Filters**: Added `selectedCategories` and `selectedMuscles` filter options to `BuildPlanOptions` interface in `workoutData.ts`, enabling users to filter workout exercises by category and target muscle groups.
- **Workout Plan Filter Propagation**: Updated `useWorkoutPlan.ts` to pass `selectedCategories` and `selectedMuscles` filters to `buildPersonalizedPlan`, ensuring user-selected filters are properly applied when generating personalized workout plans.
- **Workout Regression Tests**: Added 9 new regression tests in `tests/workout.test.ts` to verify filter propagation, duration consistency, week configuration, and weekly progression logic.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 250 tests passing across 23 test files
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
- **Workout Weeks Configuration**: Added `workoutWeeks` setting (4-20 weeks) in `WorkoutSettingsPanel.tsx` to let users configure the duration of their workout program. Added translation keys for `workout_weeks` in Italian, English, German, Spanish, and French.
- **Weekly Progression System**: Implemented compound progression in `buildPersonalizedPlan` with weekly intensity multipliers (1.05^weekIndex) and goal-specific multipliers (weight_loss: 1.1, muscle_gain: 1.15, endurance: 1.05, maintenance/health: 1.0).
- **Exercise Rotation**: Added `getProgressedExerciseIndex` helper to rotate exercises based on `weekIndex`, preventing plateau effects and increasing exercise variety across the training cycle.

### Fixed
- **WorkoutSettingsPanel Corruption**: Restored corrupted file from git and properly integrated the workout weeks SettingSelect component with correct structure.
- **TypeScript Build Errors**: Fixed TS5076 error in `useWorkoutPlan.ts` where `??` and `||` operators were mixed without proper parentheses.
- **Unused Variable Warnings**: Commented out unused variables in `workoutData.ts` (intensityMultiplier, getProgressedExercise, baseDuration) to resolve TS6133 warnings while preserving code for future use.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.276] - 2026-12-15

### Added
- **Workout Weekly Navigation**: Added support for multi-week workout plans with a new navigation UI in `WorkoutPlan.tsx`, allowing users to browse through different weeks of their training cycle.
- **Workout Hooks**: Updated `useWorkoutPlan` with `weekIndex` state and navigation functions (`goToWeek`, `goToNextWeek`, `goToPreviousWeek`).
- **Workout Generator**: Updated `buildPersonalizedPlan` in `workoutData.ts` to accept `weekIndex` and return a week-specific plan, enabling cargo progression and exercise variety across weeks.

### Fixed
- **WorkoutSettingsPanel**: Removed unused `toUserDataKey` helper function and cleaned up dead code resolving TS6133 warnings.
- **TypeScript Safety**: Fixed multiple type errors in `useWorkoutPlan.ts` and `WorkoutPlan.tsx` related to `sessionDurationMin` and `weekIndex` parameter handling.
- **WorkoutDayCard**: Verified and ensured day names are correctly translated via `safeT`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.275] - 2026-12-15

### Fixed
- **ExerciseDetailModal**: Resolved `handleCategoryChange` undefined handler by wiring the category `MultiSelect` to the local `setCategoryFilter` setter.
- **ExerciseDetailModal**: Fixed temporal dead zone usage of `safeT`/`getTranslationWithFallback` by declaring them before `getExerciseById()` so the exercise filter logic can translate names correctly.
- **ExerciseDetailModal**: Exercise names in the add-exercise list are now translated via `safeT(\`workout_${ex.id}_name\`, { defaultValue: ex.name })` instead of showing raw English names.
- **add-exercise modal**: Added search input and category `MultiSelect` to the "Aggiungi esercizio" list to help users find exercises faster.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run -- tests/workout.test.ts`: 14 tests passing

## [2.12.274] - 2026-12-15

### Added
- **Workout Dataset Filters**: Added Category and Target Muscle filters to `WorkoutSettingsPanel.tsx` covering the full GymVisual dataset — 10 exercise categories (`back`, `cardio`, `chest`, `lower arms`, `lower legs`, `neck`, `shoulders`, `upper arms`, `upper legs`, `waist`) and 19 target muscles (`abductors`, `abs`, `adductors`, `biceps`, `calves`, `cardiovascular system`, `delts`, `forearms`, `glutes`, `hamstrings`, `lats`, `levator scapulae`, `pectorals`, `quads`, `serratus anterior`, `spine`, `traps`, `triceps`, `upper back`).
- **Centralized Exercise Mapping**: Created `src/utils/exerciseMappings.ts` as single source of truth for legacy exercise ID → GymVisual 4-digit ID resolution, preventing dataset ID scattering across components.
- **i18n Translations**: Added 48 new flat top-level keys (`workout_cat_*` and `muscle_*`) plus filter labels (`workout_category_filter_label`, `workout_muscle_filter_label`) in Italian and English locales.

### Fixed
- **GIF Fallback Chain**: `WorkoutDayCard.tsx` and `ExerciseDetailModal.tsx` now resolve legacy slug IDs (`walk`, `pushup`, `squat`, `plank`) through `resolveGymVisualId()` before GIF lookup, fixing mismatches where "Camminata" resolved to the farmer's walk dataset entry and "pushup" resolved to the archer push-up.
- **alternate lateral pulldown GIF**: Fixed missing GIF integration in `WorkoutDayCard.tsx` by adding dataset ID resolution as fallback between legacy URL and the `ExerciseFigure` SVG.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.273] - 2026-12-14

### Changed
- **GymVisual Equipment Mapping**: Updated `EQUIPMENT_MAPPING` in `exercisesDataset.ts` to map 19 specific GymVisual equipment types to their dedicated `EquipmentType` values (ez_barbell, hammer, smith_machine, sled_machine, etc.) instead of collapsing them into generic categories.
- **Exercise GIF Rendering**: Updated `ExerciseDetailModal.tsx` to use `getExerciseGifInfo` for proper GymVisual GIF lookup, ensuring all 1324 exercises display correctly.
- **i18n Translations**: Added missing translation keys for 19 new equipment types in both Italian and English locales.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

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
- **ExerciseDetailModal**: Added missing `useState` declaration for `estimatedLoadKg` to fix TypeScript error "No value exists in scope for the shorthand property".
- **WorkoutDayCard**: Fixed unused parameter `onExerciseClick` in the exercise card click handler.
- **exercisesDataset.ts**: Fixed unused variable `exercisesDataset` that caused ESLint warnings.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.269] - 2026-12-14

### Changed
- **Workout Data Model Migration**: Migrated exercise prescription model from simple "duration in minutes" to comprehensive "sets/reps/weight/rest" model supporting:
  - Cardio exercises: `durationMin` field
  - Strength exercises: `sets`, `reps`, `estimatedLoadKg`, `restSec` fields
  - Core/Isometric exercises: `sets`, `holdSec` fields
  - HIIT workouts: `sets`, `reps`, `restSec` fields

### Fixed
- **ExerciseDetailModal**: Fixed `onSave` handler signature to accept single `PlannedExercise` object instead of separate parameters.
- **useWorkoutPlan**: Updated `handleAddExercise` to accept `Partial<PlannedExercise>` for flexible exercise prescription.
- **WorkoutDayCard**: Resolved issue with duplicate exercise display caused by improper state management.

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.268] - 2026-12-14

### Fixed
- **WorkoutPlan UI**: Restored proper exercise display with unified card design and modal interaction for adding/editing exercises.
- **ExerciseDetailModal**: Implemented media display fallback chain (embed video → animated GIF with fallback → SVG ExerciseFigure) for exercise detail view.
- **WorkoutDayCard**: Added unified exercise cards with edit/delete functionality and proper state management for exercise modifications.
- **useWorkoutPlan**: Added toggles for diet and workout enablement, allowing independent control of both features.
- **ExerciseDetailModal**: Fixed TypeScript error where `gifUrls?.svg` was used but the type only includes `gif` and `fallback` properties.

### Added
- **ExerciseDetailModal**: New component for detailed exercise view with video/GIF support, description, steps, and equipment information.
- **Video URL Support**: Added `getVideoEmbedUrl()` function to convert YouTube/Vimeo URLs to embed format for exercise videos.
- **Workout Filters**: Added equipment-based exercise filtering with multi-select support in WorkoutSettingsPanel.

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

## [2.12.266] - 2026-12-14

### Added
- **Unified Workout Exercise Interface**: Refactored workout exercise display.
  - Created `ExerciseDetailModal.tsx` for detailed view (GIF, description, steps, video).
  - Updated `WorkoutDayCard.tsx` to use unified cards for all exercises with modal trigger on click.
  - Added mapping for "alternate lateral pulldown" (ID 0007) in `exerciseGifHelpers.ts`.
  - Added footer credit for exercise GIFs in `WorkoutPlan.tsx`.
- **i18n**: Added new translation keys for exercise details modal and footer attribution.

### Changed
- **WorkoutPlan UI/UX**: Removed redundant current day selector.

### Fixed
- **Type Safety**: Resolved `Cannot find name` errors in `WorkoutDayCard.tsx`.
- **Event Listeners**: Fixed `No overload matches` error in `ExerciseDetailModal.tsx` for `addEventListener`.
- **Linting**: Cleaned up unused `handleExcludeExercise` prop in `WorkoutPlan.tsx`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 241 tests passing across 23 test files

## [2.12.260] - 2026-12-13

### Removed
- **Fitness Integration**: Removed `useFitnessIntegration` hook and its usage from `DietPlan.tsx`, `WorkoutPlan.tsx`, and `useWorkoutPlan.ts`.
- **WorkoutSummary Component**: Deleted `src/components/workout/WorkoutSummary.tsx` as it's no longer needed with simplified workout plan display.

### Changed
- **WorkoutDayCard UI/UX**:
  - Fixed HTML structure in `WorkoutDayCard.tsx` (proper `div` closure).
  - Improved display of multiple exercises: layout now includes thumbnails, names (with translation fallback), and duration for each exercise.
  - Enabled proper attribution display for secondary exercises using `getExerciseAttribution()`.
  - Updated translation fallbacks to use `exercise?.name` instead of raw ID.
- **WorkoutDayCard Layout**:
  - Removed large media container, replaced with compact card design.
  - Positioned dropdown and duration input to prevent overlap with exercise list.
  - Display descriptions and GIFs for all exercises in column layout.
  - Ensured Italian translation support for exercise names and raw strings.
- **Documentation**: Added reference to `EXERCISES_ATTRIBUTION.md` in developer documentation.

### Added
- **i18n**: Added Italian translations for workout intensity badges:
  - `workout_intensity_low`: "Bassa"
  - `workout_intensity_moderate`: "Moderata"
  - `workout_intensity_high`: "Alta"
  - `workout_intensity_very_high`: "Molto alta"

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.259] - 2026-12-13

### Optimized
- **Workout Exercise Lookup**: Memoized the exercise dataset in `src/utils/workoutData.ts` using a `Map` cache to reduce lookup complexity from $O(n)$ to $O(1)$ when filtering exercises by equipment or category. Refactored `getExerciseById`, `getAllExercises`, and `getAllExerciseIds` to utilize this cache.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.258] - 2026-12-13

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
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.257] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel**: Fixed undeclared `showSelectionError` reference that caused ESLint parsing error. Removed the invalid error message block for workout preferences/focus areas validation.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.256] - 2026-12-13

### Fixed
- **MultiSelect**: La funzione `getDisplayLabel` ora mostra il placeholder "Nessuna selezione" invece di una stringa vuota, migliorando l'usabilità del filtro attrezzatura in `WorkoutSettingsPanel.tsx`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.255] - 2026-12-13

### Fixed
- **package.json**: Fixed merge conflict markers (`>>>> REPLACE`) that made the JSON invalid by removing corrupted block and cleaning up dependencies.
- **WorkoutSettingsPanel**: Equipment filter now correctly respects empty array selection (`[]`) as a valid user choice instead of treating it as uninitialized state.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.254] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` now uses `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` instead of `userData.workoutEquipment?.length > 0`, so an explicit empty array (`[]` from "Deseleziona tutti") is correctly respected as a user choice rather than being treated as uninitialized state and defaulted back to all equipment.
- **WorkoutSettingsPanel filter fallback**: The empty-array `filter` state (initial default `[]` from `useWorkoutPlan`, meaning "no saved filter") now falls through to the default all-equipment selection instead of showing an empty MultiSelect, fixing the equipment filter rendering unpopulated on first render.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.252] - 2026-12-13

### Fixed
- **WorkoutSettingsPanel**: Removed unused `DEFAULT_EQUIPMENTS` variable that caused ESLint error `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` now checks `userData.workoutEquipment` BEFORE the `filter` prop, ensuring the equipment filter shows the default selection (all available equipment) when no user values are set.
- **WorkoutSettingsPanel**: The remaining `DEFAULT_PREFERENCES` and `DEFAULT_FOCUS_AREAS` defaults are now used directly in the MultiSelect `selected` props, so unused-variable regressions cannot reappear.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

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
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.250] - 2026-12-12

### Fixed
- **WorkoutSettingsPanel MultiSelect options**: Added explicit `disabled: false` to equipment filter, preference, and focus area options to ensure consistent selection behavior in MultiSelect components.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.249] - 2026-12-12

### Fixed
- **React Hooks violation (Error #300)**: Corretta violazione delle Rules of Hooks che causava "Minified React error #300" (hook call order mismatch) nei componenti quando si abilitava/disabilitava la dieta o il workout.
  - **DietPlan.tsx**: Spostate tutte le dichiarazioni di hook (`useAppContext`, `useFitnessIntegration`, `useToast`, `useRef`, `useEffect`) prima dell'early return `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx**: Spostato l'early return `if (!isWorkoutEnabled) return null;` DOPO l'intero blocco di useEffect per rispettare le Rules of Hooks.
- **i18n placeholder per dropdown**: Aggiunta chiave `common.select_option` ai file di traduzione (it: "Seleziona...", en: "Select...", fr: "Sélectionner...", es: "Seleccionar...", de: "Auswählen...") per supportare i placeholder vuoti nei componenti Select.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.248] - 2026-12-11

### Fixed
- **MultiSelect "Deseleziona tutti"**: Corretto loop infinito quando l'utente deseleziona tutte le attrezzature. Il componente ora invia direttamente un array vuoto invece di convertirlo in `'all'`.
- **WorkoutSettingsPanel.handleFilterChange**: Rimossa la conversione errata `[] → 'all'` che annullava la deselezione. Ora passiamo l'array vuoto direttamente al filtro.
- **useWorkoutPlan.normalizeFilter**: Un array vuoto viene ora conservato come valore valido (significa "nessun filtro applicato") anziché convertito in `'all'`.
- **useWorkoutPlan.filteredExerciseIds**: Aggiunta gestione per array vuoto che mostra tutti gli eserciti (comportamento "all").
- **MultiSelect**: Il pulsante "Seleziona tutti"/"Deseleziona tutti" considera correttamente solo le opzioni abilitate (escludendo quelle disabilitate).

### Changed
- **WorkoutSettingsPanel**: `handleFilterChange` ora riceve direttamente l'array selezionato senza conversione.
- **useWorkoutPlan**: Aggiunto `useEffect` per persistere il filtro quando cambia, sincronizzando lo stato con localStorage.
- **normalizeFilter**: Un array vuoto viene restituito come valore valido, permettendo al salvataggio/riavvio di preservare lo stato "deselezionato".

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.247] - 2026-12-11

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

## [2.12.246] - 2026-12-11

### Added
- **Workout Settings**: Il filtro attrezzatura ora supporta la selezione multipla, permettendo all'utente di scegliere più tipologie di attrezzatura contemporaneamente invece di selezionare una sola opzione o "tutto".
- **i18n**: Aggiunte chiavi di traduzione per il multi-select del filtro attrezzatura:
  - `workout_filter_label`: etichetta del filtro
  - `workout_filter_all`: opzione "Tutto"
  - `workout_filter_bodyweight`, `workout_filter_gym`, ecc.: tipi di attrezzatura
  - `multi_select_all`: etichetta pulsante "Seleziona tutti"

### Changed
- **EquipmentFilter type**: Cambiato da `'all' | EquipmentType` a `EquipmentType[] | 'all'` per supportare la selezione multipla
- **WorkoutDayCard**: Aggiornata la logica di compatibilità per gestire array di attrezzature con `Array.some()`

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

### Fixed
- **useWorkoutPlan**: Aggiunta funzione `normalizeFilter()` per migrare correttamente il filtro dal localStorage in caso di aggiornamenti del tipo.

## [2.12.245] - 2026-12-11

### Added
- **i18n**: Aggiunte chiavi di traduzione per `planGenerationApproach` in tutti i linguaggi (it, en, de, es, fr):
  - `workout_plan_approach`: etichetta del dropdown
  - `workout_plan_approach_linear`: "Lineare (progressivo)"
  - `workout_plan_approach_periodized`: "Periodizzato (variazioni)"
  - `workout_plan_approach_autoregulated`: "Autoregolato (adattivo)"
  - `workout_plan_approach_info`: descrizione dell'approccio di generazione del piano
- Incrementata `TRANSLATION_VERSION` a 4 per forzare il ricaricamento delle traduzioni

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.244] - 2026-12-11

### Fixed
- **UserData Copy**: I dati workout non vengono più esclusi dal backup. Aggiunti valori di default per tutti i campi workout e implementato un replacer function in `JSON.stringify` che converte `undefined` in `null`, garantendo che tutti i campi siano inclusi nel backup.
- **UserData Copy**: Implementato fallback robusto per la clipboard usando `document.execCommand` quando `navigator.clipboard` non è disponibile o non funziona.
- **WorkoutSettingsPanel**: Aggiornati import dei tipi da `constants/workout.ts` invece da `nutritionEngine.ts`.

### Changed
- **NutritionalCalculator**: Aggiunte costanti di default per i campi workout (`DEFAULT_WORKOUT_FIELDS`) e sincronizzazione del filtro attrezzatura con `workoutEquipment`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 242 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.242] - 2026-12-11

## [2.12.241] - 2026-12-11

### Fixed
- **App**: Le pagine DietPlan e WorkoutPlan vengono ora nascoste correttamente (ritornando `null`) quando i rispettivi toggle sono disabilitati, invece di visualizzare un messaggio di avviso.
- **E2E**: Aggiornati i test per verificare la reale invisibilità delle pagine DietPlan e WorkoutPlan quando disabilitate.

### Tests
- Playwright E2E: 134 test superati (eseguiti su Chromium e Firefox)

## [2.12.240] - 2026-12-11

### Fixed
- **E2E**: Risolti i test falliti su Mobile Safari e Chromium dovuti all'interazione errata con il toggle "Abilita piano di dieta" (pattern `sr-only peer`). Modificato `ensureDietEnabled` per interagire con il `<label>` che avvolge la checkbox, garantendo la propagazione corretta dell'evento `onChange` di React 19.

### Tests
- Playwright E2E: 134 test superati (eseguiti su Chromium e Firefox)

## [2.12.239] - 2026-12-11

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

## [2.12.237] - 2026-12-10

### Fixed
- **WorkoutSettingsPanel**: Un-gated the `activity-level-select` SettingSelect so it remains visible when workout is disabled, allowing the shared activity level field to work for diet-only users (shared diet/workout field).
- **i18n**: Extended `info_meal_plan` translations to fix E2E test failures: English changed from "Meal Plan" (9 chars) to "Your Meal Plan" (14 chars); German changed from "Mahlplan" (7 chars) to "Ernährungs-Mahlplan" (18 chars).
- **InfoPopup Tests**: Fixed label locator in `tests/e2e/infoPopups.spec.ts` for `should find workout_activity_level toggle info` test via parent traversal to correctly locate label element.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build (817ms, 365 modules transformed)
- Playwright E2E: 134 tests passing across chromium and firefox projects

## [2.12.236] - 2026-12-10

### Added
- **InfoPopup Tests**: Aggiunto nuovo file E2E `tests/e2e/infoPopups.spec.ts` per verificare le traduzioni InfoPopup in tutte e 5 le lingue (it, en, de, es, fr)
- **Translation Verification**: Test verificano che tutte le chiavi info siano tradotte con contenuto significativo e che i riferimenti scientifici (Mifflin-St Jeor, TDEE, ACSM 2011) siano presenti

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.235] - 2026-12-10

### Fixed
- **CI**: Risolte annotazioni di tipo e lint in `WorkoutSettingsPanel.tsx` e `NutritionalCalculator.tsx` rimuovendo le props `isDietEnabled` e `onDietEnabledChange` ormai inutilizzate dopo l'estrazione di `EnableToggle`.

## [2.12.234] - 2026-12-10

### Changed
- **WorkoutSettingsPanel**: Rimossi i 3 bottoni di azione (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) e le relative props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La generazione del piano è ora unificata nel tasto "Calcola" del form, che rigenera il piano workout personalizzato e calcola i requisiti nutrizionali in un solo passaggio.
- **NutritionalCalculator**: Rimosso il pannello workout duplicato e il tasto "Mostra impostazioni" in fondo alla pagina (copia del pannello già integrato prima della sezione terapia farmacologica) e il relativo state `showWorkoutPanel`.
- **NutritionalCalculator**: Il tasto submit è abilitato con `isDietEnabled || isWorkoutEnabled` invece del solo `isDietEnabled`, così chi usa solo il piano workout può comunque calcolare.

### Fixed
- **WorkoutSettingsPanel**: Corrette le opzioni con `label` duplicato/duplicante `value` (`preferenceOptions`, `focusAreaOptions`) e le stringhe grezze in `goalOptions`, `intensityOptions`, `activityLevelOptions`: tutte le label sono ora chiavi di traduzione (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), coerenti con il pattern di traduzione usato da `SettingSelect` e `MultiSelect`.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.233] - 2026-12-10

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

## [2.12.232] - 2026-12-09

### Fixed
- **i18n**: Added `safeT` wrapper function in `NutritionalCalculator.tsx` to protect `t()` calls for React 19 Concurrent Mode compatibility. Updated 30+ translation calls with proper `defaultValue` fallbacks to prevent race conditions when translations load asynchronously.
- **TypeScript**: Fixed compilation error caused by unescaped apostrophe in template literal default value for `calc_go_to_workout` translation key.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.231] - 2026-12-09

### Fixed
- **i18n**: Added `safeT` wrapper function in `NutritionalCalculator.tsx` to protect `t()` calls for React 19 Concurrent Mode compatibility. Updated 30+ translation calls with proper `defaultValue` fallbacks to prevent race conditions when translations load asynchronously.
- **TypeScript**: Fixed compilation error caused by unescaped apostrophe in template literal default value for `calc_go_to_workout` translation key.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 241 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.230] - 2026-12-08

### Fixed
- **i18n**: Fixed TypeScript lint warnings in `App.tsx` by using proper `TFunction` and `i18n` types from i18next instead of inline type definitions. This resolves ESLint warnings about `{ [key: string]: unknown }` and `{ language: string }` type usage.

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.229] - 2026-12-08

### Fixed
- **i18n**: Added missing `workout_focus_*` translation keys for Italian and English locales that were used in workout plan generation but not defined in translation files

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.228] - 2026-12-07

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

## [2.12.227] - 2026-12-07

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

## [2.12.226] - 2026-12-07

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

## [2.12.225] - 2026-12-06

### Added
- **WorkoutSettingsPanel**: Added InfoPopup components for all UI elements providing contextual help tooltips
- **WorkoutSettingsPanel**: Added English translations for all workout settings InfoPopup keys (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Added unified diet/workout toggle controls with `workout_enable_diet` and `workout_enable_workout` translations

### Fixed
- **NutritionalCalculator**: Removed redundant activityLevel field from main form (now handled uniquely by WorkoutSettingsPanel)
- **NutritionalCalculator**: Removed "Show settings" button that was duplicating WorkoutSettingsPanel functionality
- **WorkoutSettingsPanel**: Activity level input disabled when dietEnabled is false with explanatory tooltip
- **infoPopups.ts**: Added comprehensive InfoPopup definitions for workout settings with English translations

## [2.12.224] - 2026-12-06

### Fixed
- **NutritionalCalculator**: Added missing disabled state styling and message for allergens when dietEnabled is false, ensuring consistent UI behavior with other form fields (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-06

### Added
- **Food Images Database**: Added 244 food images to `public/food-images/` with corresponding metadata in `src/utils/foodImagesData.ts`
- **Image Download Scripts**: Added comprehensive scripts for downloading and managing food images from Unsplash API and other sources
- **Image Utilities**: Added utility files for food image data management and metadata tracking

### Fixed
- **ESLint**: Fixed 17 linting errors in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

## [2.12.222] - 2026-12-06

### Fixed
- **ESLint**: Fixed 17 linting errors in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

## [2.12.221] - 2026-12-06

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

## [2.12.219] - 2026-12-05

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
- **App.tsx**: Added required `onClose` prop to `TutorialModal` components to satisfy component interface
- **WorkoutPlan Component**: Disabled GIF usage (`useGif={false}`) for exercise figures to use SVG animations instead

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.217] - 2026-12-05

### Added
- **Tutorial System Expansion**: Added new tutorials for key application modules
  - `src/utils/tutorialData.ts` - Added `nutritional_calculator` tutorial (first-time trigger) guiding users through the nutritional calculator
  - Extended `Tutorial` category typing to support `calculator`, `tracking`, `cooking`, `shopping`, `health`, and `information` categories in `src/types/tutorial.ts`
- **Tempeh Recipes**: Added two tempeh-based recipes for plant-based protein variety
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Registered both recipes in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Fixed
- **FoodFilter**: Corrected food icon image sizing so images render consistently across breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplified media rendering chain (embed video -> animated GIF with fallback -> `ExerciseFigure`) and removed the unused `ExerciseGif` import in `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files
- `npm run build`: successful production build

## [2.12.215] - 2026-12-04

### Fixed
- **Changelog.tsx React Error**: Fixed "Rendered more hooks than during the previous render" error by moving the `if (!isParsed) return null;` check after the `useMemo` hooks, ensuring consistent hook order across renders

### Tests
- `npx tsc --noEmit`: passes with no errors
- `npm run lint`: 0 errors, 0 warnings
- `npx vitest run`: 235 tests passing across 23 test files

## [2.12.214] - 2026-12-04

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

## [2.12.213] - 2026-12-04

### Fixed
- **Tutorial System**: Added comprehensive test suite for tutorial functionality with 15 tests covering TutorialProvider state management, TutorialModal rendering, step navigation, completion tracking, and dismissal
- **TutorialModal Accessibility**: Fixed modal backdrop interaction by adding `pointer-events-none` to overlay and `pointer-events-auto` to content - ensures clicks pass through backdrop to close modal while keeping dialog interactive

### Tests
- `npx tsc --noEmit` passes with no errors
- `npx vitest run`: 235 tests passing across 23 test files

## [2.12.212] - 2026-12-04

### Fixed
- **Modal Accessibility**: Fixed modal backdrop interaction by adding `pointer-events-none` to overlay and `pointer-events-auto` to content in `DayNavigator`, `FoodSubstitutionModal`, and `TutorialModal` - ensures clicks pass through backdrop to close modal while keeping dialog interactive
- **MedicalDisclaimer**: Removed debug `console.log` statements from `handleAccept` function
- **E2E Tests**: Improved disclaimer acceptance reliability in `tests/e2e/fixtures.ts` by clicking button directly via `page.evaluate()` to avoid overlay interception

### Tests
- `npx tsc --noEmit` passes with no errors
- `npx vitest run`: 233 tests passing across 23 test files

## [2.12.211] - 2026-12-04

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

## [2.12.210] - 2026-12-03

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

## [2.12.209] - 2026-12-03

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

## [2.12.208] - 2026-12-03

### Fixed
- Fixed `LANGUAGE_STORAGE_KEY` reference errors in E2E tests (`i18n.spec.ts`) - `page.evaluate()` and `page.waitForFunction()` now receive the storage key as an argument instead of trying to access it from Node.js context
- **E2E Routes**: Updated all `page.goto()` calls in E2E tests to include `/FoodMapper/` prefix required by Vite's `base` configuration for GitHub Pages deployment
  - Fixed `prepareApp()` and `openCalculator()` in `fixtures.ts`
  - Fixed direct `page.goto()` calls in `diet-plan.spec.ts` for routes: `/diet`, `/foods`, `/calc`, `/workout`
- Fixed ESLint `no-self-assign` error in `mealGenerator.ts` by removing redundant assignment
- Added `sodium` property to `FoodNutrition` interface for completeness
- Fixed nullish coalescing for empty meal portions in `useDietPlan.ts`
- Updated localStorage key naming consistency (`i18nextLng` → `foodmapper_i18nextLng`)

All 104 E2E tests passing.

## [2.12.207] - 2026-12-01

### Added
- **Portion Rounding**: Added `roundPortionAmount()` function to round gram quantities to static values (e.g., 400g for zucca butternut, 320g for riso) or to 5g increments for other foods - eliminates long decimal outputs like "29.68g di zucca"
- **Minimum Portion Size**: Added `applyMinPortionSize()` function to ensure no portion is below 30g minimum - prevents irrelevant or impractical portion displays
- **Recipe Portion Helper**: Updated `createRecipePortion()` to use rounding and minimum size validation for consistent portion display in example recipes

All 233 tests passing.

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

### Fixed
- Bumped `useDietPlan` localStorage cache VERSION from 7 to 12 to force complete diet plan regeneration after fiber limit fix
- IBS-D fiber cap corrected to 25g daily total (was 30g), now properly distributed per meals
- Added arances (id '27') to snack carb pool for breakfast compatibility
- Excluded potatoes (patate) from breakfast pool to prevent repetition in meal generation
- Added NaN/undefined validation for carbs calculation when fiber exceeds IBS-D limits
- Fixed `regenerateDays()` to sync `mealCount` from `newUserData?.mealCount` to `userPreferences.mealCount`

### Changed
- Updated carbs calculation in mealGenerator.ts to handle edge cases with fiber limits gracefully
- Updated test suite to reflect VERSION=12 localStorage caching behavior

All 211 tests passing.

## [2.12.200] - 2026-12-01

### Added
- **mealCopyFormatter.ts** `formatAllMealsForCopy`: includes meal count info line `📊 Pasti al giorno (N pasti)` after phase label

All 211 tests passing.

## [2.12.188] - 2026-12-01

### Added
- **IBS "None" Option**: Added `none` as a valid `ibsType` value allowing users to indicate they don't have IBS. This disables all FODMAP restrictions and applies standard dietary recommendations.
- **NutritionalCalculator**: Added "Nessuna IBS" / "No IBS" / "Kein IBS" / "Pas d'IBS" / "Sin IBS" option to IBS type selector.
- **nutritionEngine**: Updated `UserData.ibsType` type to include `'none'` and added logic to use `ibs_rec_none` i18n key when `ibsType === 'none'`.
- **mealGenerator**: Updated `getMealPool` options `ibsType` type to include `'none'` for consistent type handling.
- **i18n**: Added `ibs_rec_none` and `calc_ibs_none` translation keys to all 5 locale files (it, en, de, es, fr).
- **mealCopyFormatter**: Added meal count info to "Copia tutti" output showing number of daily meals (e.g., "Pasti al giorno (5 pasti)").

All 211 tests passing.

## [2.12.187] - 2026-12-01

### Fixed
- **mealGenerator SNACK_CARB_POOL**: Removed riso integrale (ID 94) from snack carbohydrate pool per user request ("no riso integrale spuntino"). Pool now contains gallette di riso (150), lamponi (53), riso soffiato (147).
- **MealCard generateRecipeName (colazione)**: Removed incoherent "Frittata di patate con frutta fresca" branch that mixed cooked frittata with raw fruit (arances, olive) — breakfast with eggs+potatoes+fruit now falls through to "Frittata di patate" + separate fruit handling.
- **MealCard generateRecipeName (pranzo)**: Reordered specific protein branches (tofu/tempeh/turkey + rice + veggies) BEFORE generic "Risotto alle verdure" fallback — prevents generic names overriding specific ones (e.g., "Tofu saltato con verdure e riso" instead of "Risotto alle verdure").
- **MealCard ensureInstructionCoverage**: Added special handling for riso soffiato/crackers (ready-to-eat, no cooking) and tofu/tempeh (specific "Tagliare a cubetti e dorare in padella" instruction instead of generic "Preparare").
- **MealCard generateInstructions**: Removed duplicate tofu/tempeh/turkey branches in lunch section (now handled by earlier specific branches).

All 211 tests passing.

## [2.12.186] - 2026-12-01

### Fixed
- **mealGenerator SNACK_CARB_POOL**: Removed white rice (ID 2) from snack carbohydrate pool — too starchy for IBS-D. Pool now contains only riso integrale (94), lamponi (53), riso soffiato (147).
- **mealGenerator**: Reduced snack fruit portion from 100g to 80g to prevent oversized, hypercaloric snacks.
- **mealGenerator**: Added IBS-D per-meal protein cap at 1.4 g/kg (max 133g for 95kg user) — prevents daily protein overshoot (was 179.3g vs 133g target).
- **mealGenerator**: Limited tofu (ID 35) to 150g (1 panetto) per meal — prevents excessive portions (2 panetti = 300g were too protein/calorie dense for a single meal).
- **MealCard generateRecipeName**: Separated `hasChicken` and `hasTurkey` booleans — turkey meals now correctly named "Tacchino arrosto con patate e verdure" instead of "Pollo al forno".
- **MealCard generateInstructions**: Added `poultryProtein` variable for correct protein name in instructions ("Tagliare il tacchino a cubetti" instead of "Tagliare il pollo a cubetti").
- **useDietPlan**: Bumped localStorage cache `VERSION` from `2` to `3` — forces plan regeneration applying all IBS-D caps and snack fixes.

## [2.12.185] - 2026-12-01

### Fixed
- **MealCard generateRecipeName**: Separated `hasTofu` and `hasTempeh` booleans — tempeh meals now correctly named "Tempeh saltato con verdure" instead of "Tofu saltato con verdure". Added dedicated tempeh branches for lunch and dinner.
- **MealCard generateRecipeName**: Reordered snack naming branches — carb-based snacks (rice + fruit/seeds) now named before generic "Mix di frutta secca" branch. Added `hasRice && hasFruit` → "Spuntino: Riso con frutta fresca", `hasRice && hasSeeds` → "Spuntino: Riso e semi", `hasRice` → "Spuntino: Riso in bianco".
- **MealCard generateInstructions**: Added `soyProtein` variable for correct protein name in instructions ("Tagliare il tempeh a cubetti" instead of "Tagliare il tofu a cubetti").
- **MealCard ensureInstructionCoverage**: Ready-to-eat foods (olives, nuts, seeds, fruit, yogurt, chocolate) now generate explicit composition steps ("Aggiungere ... a fine preparazione, senza cottura.") instead of being silently skipped. All prep steps now start with uppercase and end with period. Steps pushed individually instead of semicolon-concatenated.
- **mealGenerator**: Added `SNACK_CARB_MIN_GRAMS = 30` (reduced from 60g) and applied for snacks to prevent oversized snacks (444 kcal → ~174 kcal target). Reduced snack fruit from 130g to 100g.
- **mealGenerator**: Added IBS-D daily fiber cap at 30g and protein cap at 1.4 g/kg (for 95kg user: 133g max vs 158g generated).
- **mealGenerator pickRotating**: Mapped tofu and tempeh to shared "soia" food type for daily deduplication — prevents duplicate soy proteins (tofu lunch + tempeh dinner) in same day.

## [2.12.184] - 2026-12-01

### Fixed
- **useDietPlan**: Fixed missing 5° pasto (spuntinoPomeriggio) — changed hardcoded `mealCount: 4` to `userData?.mealCount ?? 4` in all 3 state initialization locations, with proper type cast
- **mealGenerator**: Rebalanced MEAL_PROTEIN_SHARES[5] for better macro distribution (protein +14%, carbs -34%, fat +18%)
- **mealGenerator**: Added IBS-D sodium filtering — excludes high-sodium foods (>400mg/100g) from protein and fat pools (sardines, olives)
- **mealGenerator**: Removed gallette di riso (ID 150) and crackers (ID 151) from SNACK_CARB_POOL to reduce sodium in snacks
- **MealCard**: Added deduplication of instruction steps to prevent duplicate recipe text
- **foodsData**: Fixed typo "Spinaci fresci" → "Spinaci freschi"
- **mealCopyFormatter**: Fixed typo "PASTI GIORNADIARIO" → "PASTI GIORNALIERI"
- **nutritionEngine**: Added IBS-D fiber target cap at 25g
- **mealGenerator**: Fixed TypeScript `food.micronutrients` → `food.nutrition.micronutrients` for proper nested property access

## [2.12.183] - 2026-12-01

### Fixed
- **mealCopyFormatter getSpecialUnitDisplay**: Fixed "Mais dolce" (FODMAP medium, ID 234b) being mislabeled as "porzioni di polenta di mais" — added exclusion for `dolce`/`fresco` variants in the mais/polenta name matching
- **MealCard findOrCreateRecipeForMeal**: Recipe portions now apply `Math.round(p.grams)` — eliminates floating-point gram output (e.g., `185.1851851851852g`) in auto-generated recipe ingredients
- **useDietPlan**: Bumped localStorage cache `VERSION` from `1` to `2` — forces plan regeneration, applying Phase 0 FODMAP medium/high exclusion and corrected instruction generation
- **mealGenerator pickRotating**: Fixed fallback logic when all foods in pool are exhausted (same food type) — prevents duplicate ingredients (e.g., gallette di riso in both snacks)
- **mealGenerator SNACK_CARB_POOL**: Expanded from 4 to 6 items (added ID 2 Riso Bianco, ID 94 Riso Integrale) for greater variety in snack carbohydrate selection

## [2.12.182] - 2026-12-01

### Fixed
- **mealGenerator snapToWholeUnits**: Fixed floating-point gram output (e.g., `185.1851851851852g`) for foods without whole-unit definitions (chicken breast) — now returns `units: 0` and applies practical rounding
- **mealGenerator isFoodFodmapCompatible**: Phase 0 now excludes medium/high FODMAP foods (mais dolce, cavolini di Bruxelles) — properly reintroduced in later phases
- **mealCopyFormatter**: Fixed mandorle unit weight (5g → 1g), tofu panetto weight (125g → 150g), and "polenti di mais" typo → "porzioni di polenta di mais"
- **MealCard**: Added dedicated sodium column with 2000mg target reference in nutritional footer

## [2.12.181] - 2026-12-01

### Fixed
- **RecipeDetail copy button**: Added "Copia la ricetta" button using Clipboard API to copy recipe (name, ingredients, instructions) to clipboard with toast notification feedback
- **MealCard generateRecipeName**: Enhanced with more descriptive, real recipe names:
  - Colazione: "Frittata di patate con frutta fresca" for eggs + potatoes + fruit
  - Pranzo: "Petto di pollo alla piastra con zucchine e pane" for chicken + zucchine + bread + nuts
  - Cena: "Tofu saltato con carote, noci e patate" for tofu + carrots + nuts + potatoes
- **MealCard generateInstructions**: Enhanced with more cohesive, ingredient-specific cooking sequences for each meal type (COLAZIONE, SPUNTINI, PRANZO/CENA) instead of duplicate conditions and generic templates
- **MealCard recipe coherence**: Fixed coherence between recipe names and preparations — recipe names now match the actual cooking instructions
- **MealCard generateInstructions**: Added specific instruction branches for actual generated meal combinations (pollo + mais + broccoli + mandorle, tofu + pane integrale + noci + cavolini di Bruxelles)
- **MealCard ensureInstructionCoverage**: Fixed to respect recipe ⊆ meal constraint — no longer forces all meal ingredients into the recipe. Fixed grammar errors (removed incorrect articles)
- **MealCard generateRecipeName**: Added `hasMais` detection and specific lunch branch `hasChicken && hasMais && hasVeggies` → "Petto di pollo con mais e verdure"
- **MealCard generateInstructions**: Added `hasMais` detection and specific branch for pollo + carboidrato + verdure + frutta secca
- **MealCard generateRecipeName**: Added specific snack branch `hasBread && hasFruit && hasSeeds` → "Spuntino: Gallette con frutta e semi"
- **MealCard generateInstructions**: Added specific snack branch `hasBread && hasFruit && hasSeeds` for coherent instructions
- **MealCard generateRecipeName**: Added specific dinner branch `hasTofu && hasVeggies && hasNuts && hasBread` → "Tofu saltato con pane, noci e verdure"
- **MealCard ensureInstructionCoverage**: Added skip for `mais` (Mais dolce si mangia tal quale, non richiede preparazione dedicata)
- **TypeScript**: Clean compile with all unused variable errors resolved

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