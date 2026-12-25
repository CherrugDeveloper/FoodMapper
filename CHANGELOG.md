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

## [2.14.8] - 2026-12-25

### Added
- **Medication Tab Visibility**: Added robust handling for `isMedicationEnabled` in `src/App.tsx` for proper tab routing and visibility.
- **Internationalization**: Complete localization of `src/components/Settings.tsx` by replacing all hardcoded strings with translation keys, ensuring full i18n coverage.

### Changed
- **Code Cleanup**: Removed unused tutorial state imports and variables from `src/components/FloatingFooter.tsx` and `src/components/Settings.tsx`.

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
