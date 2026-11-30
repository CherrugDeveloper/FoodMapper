## [2.12.195] - 2026-11-30

### Added
- Fixed React Hooks violation in AppContext.tsx by moving useDietPlan call outside useMemo
- Updated useSafeTranslation.ts to resolve ESLint @typescript-eslint/no-explicit-any errors
- Updated test version from 6 to 7 in useDietPlan.test.ts

### Fixed
- Resolved React hook fiber corruption issue that caused "Cannot read properties of undefined (reading 'length')" errors
- Cleaned up diagnostic page.on() listeners in auth.spec.ts
- Fixed localStorage handling in test fixtures for safe access

### Changed
- Bumped version in package.json from 2.12.194 to 2.12.195
- Updated build and test verification scripts to ensure all checks pass