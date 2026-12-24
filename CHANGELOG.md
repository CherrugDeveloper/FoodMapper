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
