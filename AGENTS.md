# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## Build/Lint/Test Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm run lint     # ESLint
npm run test     # Run all tests (Vitest)
npm run test:run # Run tests once (non-watch)
npm run test:e2e # Run E2E tests (Playwright)
```

## Testing Conventions

- Test files must be in same directory as source for vitest to work (not in separate test folder)
- Custom Events in JSDOM: `window.dispatchEvent` mocks in Vitest must manually trigger target listeners (headless envs don't propagate synchronously)
- Location mocking: use the custom location provider in `tests/navigation.test.ts` for `ancestorOrigins` and path normalization

## Critical Non-Obvious Gotchas

- **`vite.config.ts` MUST have `base: '/FoodMapper/'`** (line 114). Using relative `./` breaks GitHub Pages deep-linking and assets on F5 refresh.
- **`localStorage.ibs_disclaimer_accepted`** uses no prefix; all other `localStorage` keys use `foodmapper_` prefix.
- **i18next `HttpBackend`** only loads the active language bundle unless `preload: ['it', 'en', 'de', 'es', 'fr']` is added to `src/i18n.ts`.
- **`TRANSLATION_VERSION`** ('2') in `src/i18n.ts` cache-busts translation bundles; increment when translation files change.
- **`useDietPlan()` localStorage cache `VERSION`** MUST be bumped after generation-time fixes to force plan regeneration (currently at 7).
- **`navigateTo()` in `src/utils/navigation.ts`** dispatches `app-navigation` CustomEvent as fallback when `navigateRef` is null (React Router v7 compatibility).
- **`FoodNutrition` interface uses `fat` (singular)**; all `FOODS_DATABASE` nutrition objects must use `fat:` key (never `fats:`).
- **`FoodNutrition.sugar`** is declared optional (`sugar?: number`) yet `tsc` strict mode requires it on every `FOODS_DATABASE` nutrition object — always include `sugar` (grams).

### React Hooks Critical Rules (v2.12.287)

⚠️ **CRITICAL FIX NEEDED**: As of v2.12.287, **`useDietPlan()` in `AppContext.tsx` MUST be called directly**, NOT wrapped in `useMemo`. Wrapping hooks in `useMemo` violates React's Rules of Hooks and causes React error #311 ("Rendered fewer hooks than expected"). This was the root cause of the rendering failure.

```tsx
// CORRECT (v2.12.287+):
const dietPlan = useDietPlan(calcResults, userData, dietStartDate ?? '', handleDietPlanStartDateChange);

// INCORRECT (causes React error #311):
const dietPlan = useMemo(() => useDietPlan(...), [deps]); // DON'T DO THIS
```

## Language and Cultural Context

- All UI text uses i18next translations; labels in `SettingSelect`, `MultiSelect`, and `CheckboxGroup` are translation keys rendered through `safeT`
- Workout category/muscle translation keys are flat top-level keys (e.g., `workout_cat_back`, `workout_cat_lower_arms`, `muscle_pectoralis_major`)
- Italian translations are primary; all 5 locales (it, en, de, es, fr) must be kept in sync for workout-related keys

## Mode-Specific Rules

Mode-specific rules are defined in:
- `.roo/rules-code/AGENTS.md` - Code mode specific rules
- `.roo/rules-debug/AGENTS.md` - Debug mode specific rules  
- `.roo/rules-ask/AGENTS.md` - Ask mode specific rules
- `.roo/rules-architect/AGENTS.md` - Architect mode specific rules