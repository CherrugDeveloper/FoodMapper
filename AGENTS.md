# AGENTS.md

This file provides guidance to agents when working with FoodMapper codebase.

## Build/Lint/Test Commands

```bash
# Development server
npm run dev

# Production build (TypeScript compilation + Vite build)
npm run build

# Linting (ESLint with React plugins)
npm run lint

# Run all tests (Vitest)
npm run test

# Run tests in watch mode (default)
npm run test

# Run tests once
npm run test:run

# Run E2E tests (Playwright)
npm run test:e2e

# Run E2E tests in UI mode
npm run test:e2e:ui

# Run E2E tests in CI mode
npm run test:ci
```

## Code Style Guidelines

### TypeScript Strict Mode
- `tsconfig.json` has `strict: true` - all types must be explicitly defined
- Use `import type` for type-only imports to avoid runtime overhead
- Use `readonly` for arrays when mutation is not needed
- All optional fields must be explicitly marked with `?`

### File Naming Conventions
- Components: `PascalCase.tsx` (e.g., `WorkoutSettingsPanel.tsx`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useWorkoutPlan.ts`)
- Utilities: `camelCase.ts` (e.g., `nutritionEngine.ts`, `validation.ts`)
- Data files: `camelCase.ts` with exported constants (e.g., `foodsData.ts`)

### React Patterns
- Use functional components with TypeScript interfaces for props
- Use `useMemo` for expensive calculations and `useCallback` for event handlers
- Use `useRef` for mutable references that don't trigger re-renders
- Custom hooks must return typed values with clear interfaces
- Use controlled components for form inputs

### Tailwind CSS v4
- Use logical properties (`margin-block-*`) for vertical spacing instead of `margin-top/bottom`
- Use `space-x-*` and `space-y-*` for flex/grid gaps
- Use `sm:`, `md:`, `lg:`, `xl:` breakpoints for responsive design

### State Management
- Use React Context (`AppContext`) for global state
- Use `useState` for local component state
- Always include type parameters for `useState` (e.g., `useState<UserData | null>(...)`)
- Use `useReducer` for complex state logic with multiple actions

## Project Structure

```
FoodMapper/
├── public/              # Static assets
│   ├── locales/         # Translation JSON files
│   └── food-images/     # Food images
├── src/
│   ├── components/      # React components
│   │   ├── shared/      # Reusable components
│   │   └── workout/     # Workout-specific components
│   ├── context/         # React Context providers
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions and types
│   ├── App.tsx          # Main application
│   └── main.tsx         # Entry point
├── tests/               # Test files (co-located with source)
└── scripts/             # Build scripts
```

## Critical Non-Obvious Gotchas

- `vite.config.ts` MUST have `base: '/FoodMapper/'` (line 114). Using relative `./` breaks GitHub Pages deep-linking and assets on F5 refresh.
- `localStorage.ibs_disclaimer_accepted` uses no prefix; all other `localStorage` keys use `foodmapper_` prefix.
- i18next `HttpBackend` only loads the active language bundle unless `preload: ['it', 'en', 'de', 'es', 'fr']` is added to `src/i18n.ts`.
- `TRANSLATION_VERSION` ('2') in `src/i18n.ts` cache-busts translation bundles; increment when translation files change.
- `DayNavigator.tsx`: match days using `d.dayIndex === currentDayIndex`, never date string comparison.
- `useDietPlan()` in `src/hooks/useDietPlan.ts` localStorage cache `VERSION` MUST be bumped after generation-time fixes to force plan regeneration (currently at 7).
- `navigateTo()` in `src/utils/navigation.ts` dispatches `app-navigation` CustomEvent as fallback when `navigateRef` is null (React Router v7 compatibility).
- `FoodNutrition` interface uses `fat` (singular); all `FOODS_DATABASE` nutrition objects must use `fat:` key (never `fats:`).
- `FoodNutrition.sugar` is declared optional (`sugar?: number`) yet `tsc` strict mode requires it on every `FOODS_DATABASE` nutrition object — always include `sugar` (grams).
- `mealGenerator.ts` fat portion generation must use `p.nutrition` directly (no re-scaling with `scale(..., p.grams)`).
- `nutritionCalculator.ts` must use `totals.totalFats` (plural) matching the interface.
- `ibsType` in `UserData` and `getMealPool` options includes `'none'` — users without IBS get standard diet recommendations without FODMAP filtering or IBS-specific caps (v2.12.188).
- `nutritionEngine.ts` `ibsRecommendationKey` logic: `ibsType === 'none' ? 'ibs_rec_none' : \`ibs_rec_\${ibsType === 'unknown' ? 'unknown' : ibsType.slice(-1).toLowerCase()}\`` — must handle `'none'` case explicitly.
- `mealGenerator.ts` IBS-D protein normalization: do NOT scale capped protein back up to `results.proteins` — that defeats the 1.4 g/kg cap (v2.12.189).
- `mealGenerator.ts` IBS-D fiber cap is 25g (not 30g) — must match `nutritionEngine.ts` specification (v2.12.189).
- `regenerateDays()` in `useDietPlan.ts` MUST sync `mealCount` from `newUserData?.mealCount` to `userPreferences.mealCount` — failure causes mealCount changes in `NutritionalCalculator` to not propagate to `Diary` component
- `DiaryRoutes()` in `App.tsx` MUST read `mealCount` from `dietPlan.state.userPreferences.mealCount` (not `userData?.mealCount`) for state consistency
- `mealGenerator.ts` IBS-D sodium filtering (>400mg/100g) removed entirely — foods are no longer excluded based on sodium content per food; instead, daily sodium is capped via accumulation tracking
- `SODIUM_DAILY_TARGET = 2000` in `mealGenerator.ts` — IBS-D users have sodium normalized via `Math.min(rawSodium, SODIUM_DAILY_TARGET)` to achieve ~2000mg/giorno target without food exclusion
- `normalizedSodium` must be used in debug logs and `dailyTotals.sodium` calculation for IBS-D users
- IBS-D sodium tracking: foods like sardines (403mg/100g) and olives (480mg/100g) CAN appear in meal plans; total daily sodium is accumulated and capped at 2000mg
- `mealGenerator.ts` `scale()` and `add()` functions must include `sugar` field — missing sugar tracking caused calorie double-counting bug
- `Changelog.tsx` `CHANGELOG_CONTENT` template literal contains backticks that must be escaped as `\`` — unescaped backticks break TypeScript compilation
- `Changelog.tsx` `parseChangelog()` parses `CHANGELOG.md` dynamically — removed hardcoded `changelogData.ts` (2192 lines)
- `WorkoutDayCard.tsx` media display fallback chain: embed video (`iframe`) → animated GIF `<img>` (onError swaps to `gifUrls.fallback`) → `ExerciseFigure` SVG (v2.12.217 deprecated the `ExerciseGif` wrapper)
- `exerciseGifHelpers.ts` `getVideoEmbedUrl()` converts YouTube/Vimeo URLs to embed URLs — supports `watch?v=`, `youtu.be/`, `embed/`, and `vimeo.com/` formats
- `NutritionalCalculator.tsx` recalculation warning uses `showRecalculateWarning`, `pendingFormData`, `hasPreviousResults` state with modal confirmation dialog
- `SettingSelect`, `MultiSelect`, and `CheckboxGroup` treat `option.label` as an i18n translation key rendered through `safeT`; never put raw display text in `label`.
- `NutritionalCalculator.tsx` submit unifies workout and nutrition calculation: when workout is enabled it calls `computePersonalizedPlan()` before `calculateNutritionalNeeds()` and uses the returned fresh `weeklyCaloriesBurned`.
- Do not read the memoized `weeklyCaloriesBurned` immediately after regenerating a plan in the same submit handler; it still reflects the previous render. Use `computePersonalizedPlan()`'s synchronous return value.

## UserData Interface (Single Source of Truth)

The `UserData` interface in `src/utils/nutritionEngine.ts` is the single source of truth for all user data. It combines:

### Core Biometric Fields (required)
- `weightKg: number` - User's weight in kilograms
- `heightCm: number` - User's height in centimeters
- `ageYears: number` - User's age in years
- `biologicalSex: 'male' | 'female'`
- `activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active'` - SHARED between diet and workout

### Medical Fields
- `ibsType: 'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none'` - `'none'` for users without IBS
- `conditions: HealthCondition[]` - Array of health conditions
- `allergens?: AllergenKey[]` - Optional array of allergens
- `medications?: string` - Legacy free-text field (backward compatibility)
- `structuredMedications?: StructuredMedication[]` - New structured medication data

### Diet Settings
- `bioHacking?: boolean` - Enable biohacking mode
- `dietGoal?: DietGoal` - `'maintenance' | 'deficit' | 'surplus'`
- `mealCount?: number` - Number of meals per day

### Workout Settings (prefixed with `workout` for clarity)
- `workoutGoal?: 'weight_loss' | 'muscle_gain' | 'maintenance' | 'health' | 'endurance'`
- `workoutPreferences?: ('cardio' | 'strength' | 'yoga' | 'mixed')[]`
- `workoutEquipment?: EquipmentType[]` - Array of equipment types from `workoutData.ts`
- `workoutDaysPerWeek?: number`
- `workoutSessionDurationMin?: number`
- `workoutIntensity?: 'low' | 'moderate' | 'high'`
- `workoutFocusAreas?: string[]`
- `workoutCompensateCalories?: boolean`

### Field Mapping Between WorkoutSettingsPanel and UserData

The `WorkoutSettingsPanel.tsx` uses `toUserDataKey()` helper to map form field names to `UserData` keys:

| Form Field | UserData Key | Type |
|------------|--------------|------|
| `goal` | `workoutGoal` | string |
| `preferences` | `workoutPreferences` | string[] |
| `equipment` | `workoutEquipment` | string[] |
| `daysPerWeek` | `workoutDaysPerWeek` | number |
| `sessionDuration` | `workoutSessionDurationMin` | number |
| `intensity` | `workoutIntensity` | string |
| `focusAreas` | `workoutFocusAreas` | string[] |
| `compensateCalories` | `workoutCompensateCalories` | boolean |

## Testing Conventions

- Test files must be in same directory as source for vitest to work (not in separate test folder)
- Custom Events in JSDOM: `window.dispatchEvent` mocks in Vitest must manually trigger target listeners (headless envs don't propagate synchronously)
- Location mocking: use the custom location provider in `tests/navigation.test.ts` for `ancestorOrigins` and path normalization
- Insert a timeout on tests to prevent stalling (see `.roo/rules/timeout.md`)

## Data Flow Architecture

### NutritionalCalculator.tsx
- Uses single `formData` state of type `UserData` for all form inputs
- `handleChange` updates form data directly via `setFormData`
- Form panels (`DietSettingsPanel`, `WorkoutSettingsPanel`) read from and write to parent's `formData`

### useWorkoutPlan.ts
- Synchronizes `settings` state from `userData` on mount and when `userData` changes
- Uses `useEffect` to propagate settings changes back to parent context
- `computePersonalizedPlan()` calculates weekly calories burned from workout data

### LocalStorage Persistence
- UserData is persisted via `App.tsx` context using `safeStorage` with `foodmapper_user_data` key
- Diet plan uses separate cache with version bump requirement for regeneration

## Changelog Conventions

- Follow conventional commit-style format under each release section
- Include `## Changed`, `## Added`, `## Fixed`, `## Tests` subsections
- Reference version numbers in comments (e.g., v2.12.189) for tracking critical changes
- Increment version in `package.json` and update `CHANGELOG.md` for each release