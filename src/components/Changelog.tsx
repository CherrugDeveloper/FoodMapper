import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Extracted changelog data from CHANGELOG.md
const CHANGELOG_CONTENT = `# [2.12.213] - 2026-12-04

### Fixed
- **Tutorial System**: Added comprehensive test suite for tutorial functionality with 15 tests covering TutorialProvider state management, TutorialModal rendering, step navigation, completion tracking, and dismissal
- **TutorialModal Accessibility**: Fixed modal backdrop interaction by adding \`pointer-events-none\` to overlay and \`pointer-events-auto\` to content - ensures clicks pass through backdrop to close modal while keeping dialog interactive
- **MedicalDisclaimer**: Removed debug \`console.log\` statements from \`handleAccept\` function
- **E2E Tests**: Improved disclaimer acceptance reliability in \`tests/e2e/fixtures.ts\` by clicking button directly via \`page.evaluate()\` to avoid overlay interception
- **Modal Accessibility**: Fixed modal backdrop interaction by adding \`pointer-events-none\` to overlay and \`pointer-events-auto\` to content in \`DayNavigator\`, \`FoodSubstitutionModal\`, and \`TutorialModal\` - ensures clicks pass through backdrop to close modal while keeping dialog interactive
- **MedicalDisclaimer**: Removed debug \`console.log\` statements from \`handleAccept\` function
- **E2E Tests**: Improved disclaimer acceptance reliability in \`tests/e2e/fixtures.ts\` by clicking button directly via \`page.evaluate()\` to avoid overlay interception
- **i18n**: Added missing \`diary_meal_*\` translation keys (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) to all language bundles (it, en, de, es, fr) so Diary.tsx no longer renders raw keys
- **Tutorial**: Integrated \`TutorialProvider\` and \`TutorialModal\` into \`App.tsx\` so tutorials are now visible and functional
- **MealCard**: Added micronutrients section (potassium, magnesium, calcium, iron, zinc, folate, vitamin_d) to the nutritional footer alongside sodium
- **WorkoutPlan**: Added \`ExerciseFigure\` with GIF support for exercise visualization
- **Header**: Ensured header renders above the navigation bar in \`App.tsx\`

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 235 tests passing across 23 test files

## [2.12.212] - 2026-12-04

### Fixed
- **Modal Accessibility**: Fixed modal backdrop interaction by adding \`pointer-events-none\` to overlay and \`pointer-events-auto\` to content in \`DayNavigator\`, \`FoodSubstitutionModal\`, and \`TutorialModal\` - ensures clicks pass through backdrop to close modal while keeping dialog interactive
- **MedicalDisclaimer**: Removed debug \`console.log\` statements from \`handleAccept\` function
- **E2E Tests**: Improved disclaimer acceptance reliability in \`tests/e2e/fixtures.ts\` by clicking button directly via \`page.evaluate()\` to avoid overlay interception

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.211] - 2026-12-04

### Fixed
- **i18n**: Added missing \`diary_meal_*\` translation keys (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) to all language bundles (it, en, de, es, fr) so Diary.tsx no longer renders raw keys
- **Tutorial**: Integrated \`TutorialProvider\` and \`TutorialModal\` into \`App.tsx\` so tutorials are now visible and functional
- **MealCard**: Added micronutrients section (potassium, magnesium, calcium, iron, zinc, folate, vitamin_d) to the nutritional footer alongside sodium
- **WorkoutPlan**: Added \`ExerciseFigure\` with GIF support for exercise visualization

### Changed
- Bumped \`useDietPlan\` localStorage cache \`VERSION\` to force plan regeneration after generation-time fixes

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.210] - 2026-12-03

### Added
- **Tutorial System**: New video tutorial system to help users learn how to use the FoodMapper app
  - \`src/types/tutorial.ts\` - TypeScript interfaces for tutorial types (Tutorial, TutorialStep, TutorialProgress, TutorialId)
  - \`src/utils/tutorialData.ts\` - Predefined tutorials for key app features (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients)
  - \`src/context/TutorialContext.tsx\` - React Context for tutorial state management with localStorage persistence
  - \`src/components/TutorialModal.tsx\` - Modal component for displaying tutorial content (text, video, image) with navigation
  - \`src/hooks/useTutorial.ts\` - Hook for managing tutorial state, progress tracking, and completion
  - Multi-language support (it, en, de, es, fr) with translated UI strings (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done)
  - Video tutorials with YouTube embed support for hands-on guidance
  - Progress tracking: remembers completed steps and prevents re-showing completed tutorials
  - Skip/replay functionality: users can skip tutorials or replay them at any time

### Fixed
- **i18n**: Fixed missing translation keys in \`footer.tsx\` and \`MealCard.tsx\` for Italian locale
- **MealGenerator**: Fixed bug where calories were double-counted due to using normalized values instead of sanitized totals

### Changed
- Updated \`mealGenerator.ts\` to use \`sanitizedTotals\` for all nutrient calculations

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.209] - 2026-12-02

### Fixed
- Fixed typo in \`footer.tsx\` Italian translation: \`la Arances\` corrected to \`Arances\`
- Fixed typo in \`MealCard.tsx\` Italian translation: \`i Mais dolce\` corrected to \`Mais dolce\`

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.208] - 2026-12-01

### Added
- New \`SODIUM_DAILY_TARGET = 2000\` constant in \`mealGenerator.ts\`
- IBS-D sodium tracking: foods like sardines (403mg/100g) and olives (480mg/100g) CAN appear in meal plans; total daily sodium is accumulated and capped at 2000mg
- Normalized sodium tracking using \`normalizedSodium\` in debug logs and \`dailyTotals.sodium\` calculation

### Fixed
- Fixed IBS-D protein normalization: do NOT scale capped protein back up to \`results.proteins\` after capping (v2.12.189)
- Fixed IBS-D fiber cap: must be 25g (not 30g) to match \`nutritionEngine.ts\` specification

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.207] - 2026-11-30

### Fixed
- Fixed meal generator: tofu (ID 35) limited to 150g (1 panetto) per meal
- Fixed snack fruit portion: 80g with \`SNACK_CARB_MIN_GRAMS = 30\`

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.206] - 2026-11-29

### Added
- IBS-D sodium filtering (>400mg/100g) applies to ALL meal roles, not just the fat pool
- IBS-D protein cap at 1.4 g/kg - do NOT scale capped protein back up to \`results.proteins\` after capping (v2.12.189)
- IBS-D fiber cap is 25g (not 30g) - must match \`nutritionEngine.ts\` specification

### Fixed
- Fixed meal generator: \`pickRotating\` fallback logic handles exhausted pools to prevent duplicate ingredients
- Fixed meal generator: map tofu and tempeh to shared "soia" food type for daily deduplication

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.205] - 2026-11-28

### Added
- \`mealCopyFormatter.ts\` \`FOOD_SPECIFIC_WEIGHTS.mandorle\` MUST be \`1\` (not \`5\`) to match \`FOODS_DATABASE\` ID 38 \`unitWeight\`
- \`mealCopyFormatter.ts\` tofu panetto weight MUST be \`150g\` (not \`125g\`) in \`getSpecialUnitDisplay\`, \`formatPortionDisplay\`, and \`WHOLE_UNIT_WEIGHTS\` - aligned with \`FOODS_DATABASE\` ID 35 \`unitWeight\`
- \`mealCopyFormatter.ts\` \`getSpecialUnitDisplay\`: name matching for mais/polenta MUST exclude \`dolce\`/\`fresco\` variants - "Mais dolce" (FODMAP medium, ID 234b) must NOT be labeled as "porzioni di polenta di mais"

### Fixed
- Fixed meal generator: \`snapToWholeUnits\` - foods without unitMap entries (e.g., chicken breast ID 33) MUST return \`units: 0\` (not \`Math.round(grams)\`) so callers apply \`roundToPracticalGrams\`

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.204] - 2026-11-27

### Added
- \`nutritionEngine.ts\` \`ibsRecommendationKey\` logic: \`ibsType === 'none' ? 'ibs_rec_none' : \`ibs_rec_\${ibsType === 'unknown' ? 'unknown' : ibsType.slice(-1).toLowerCase()}\`\` - must handle \`'none'\` case explicitly

### Fixed
- Fixed \`useDietPlan.ts\` localStorage cache \`VERSION\` MUST be bumped after generation-time fixes to force plan regeneration (currently at 7)
- Fixed \`regenerateDays()\` in \`useDietPlan.ts\` MUST sync \`mealCount\` from \`newUserData?.mealCount\` to \`userPreferences.mealCount\` - failure causes mealCount changes in \`NutritionalCalculator\` to not propagate to \`Diary\` component

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.203] - 2026-11-26

### Added
- \`nutritionEngine.ts\` \`UserData.ibsType\` and \`mealGenerator.ts\` \`getMealPool\` options \`ibsType\` include \`'none'\` - users without IBS get standard diet recommendations without FODMAP filtering or IBS-specific caps (v2.12.188)

### Fixed
- Fixed \`nutritionEngine.ts\` \`ibsRecommendationKey\` logic: \`ibsType === 'none' ? 'ibs_rec_none' : \`ibs_rec_\${ibsType === 'unknown' ? 'unknown' : ibsType.slice(-1).toLowerCase()}\`\` - must handle \`'none'\` case explicitly

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.202] - 2026-11-25

### Added
- IBS-D sodium: implement daily cap at 2000mg/giorno with accumulation tracking, NOT exclusion of foods >400mg/100g; use \`SODIUM_DAILY_TARGET = 2000\` constant with \`Math.min(rawSodium, SODIUM_DAILY_TARGET)\` normalization

### Fixed
- Fixed normalized sodium must be used in debug logs and \`dailyTotals.sodium\` calculation for IBS-D users

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## [2.12.201] - 2026-11-24

### Added
- IBS-D sodium filtering (>400mg/100g) removed entirely - foods are no longer excluded based on sodium content per food; instead, daily sodium is accumulated and capped via accumulation tracking
- SODIUM_DAILY_TARGET = 2000 in \`mealGenerator.ts\` - IBS-D users have sodium normalized via \`Math.min(rawSodium, SODIUM_DAILY_TARGET)\` to achieve ~2000mg/giorno target without food exclusion

### Tests
- \`npx tsc --noEmit\` passes with no errors
- \`npx vitest run\`: 233 tests passing across 23 test files

## Previous Release (v2.12.201)

### Added
- New tutorial system with multi-language support
- Micronutrients section in MealCard
- SODIUM_DAILY_TARGET constant

### Changed
- Updated changelog format

### Fixed
- Various bug fixes and improvements

## Previous Features

### Added
- Initial project setup with i18n support
- Core meal planning functionality
- Workout plan generation
- Sleep sound system

### Changed
- Project structure reorganization

### Fixed
- Initial bug fixes

`;

interface ChangelogEntry {
  version: string;
  date: string;
  features: string[];
  fixes: string[];
  improvements: string[];
}

function parseChangelog(content: string) {
  // Parse ## [version] - date sections
  const versionRegex = /## \[([^\]]+)\] - (\d{4}-\d{2}-\d{2})/g;
  const entries: ChangelogEntry[] = [];
  
  let match;
  
  while ((match = versionRegex.exec(content)) !== null) {
    const version = match[1];
    const date = match[2];
    const startIndex = match.index + match[0].length;
    
    // Find the next version or end of content
    const nextVersionMatch = content.match(/## \[/g);
    const nextSectionStart = nextVersionMatch 
      ? content.indexOf(`## [${nextVersionMatch[nextVersionMatch.length - 1]}]`, startIndex) 
      : content.length;
    
    const section = content.substring(startIndex, nextSectionStart).trim();
    
    // Parse subsections
    const features: string[] = [];
    const fixes: string[] = [];
    const improvements: string[] = [];
    
    const subsectionRegex = /### (\w+)\n/gi;
    let subsectionMatch;
    
    // Reset lastIndex for global regex
    subsectionRegex.lastIndex = 0;
    
    while ((subsectionMatch = subsectionRegex.exec(section)) !== null) {
      const sectionType = subsectionMatch[1].toLowerCase();
      const start = subsectionMatch.index + subsectionMatch[0].length;
      
      // Find the end of this subsection (next subsection or end of section)
      const end = section.indexOf('### ', start);
      const subsectionContent = end > start ? section.substring(start, end).trim() : section.substring(start).trim();
      
      // Split by newlines and filter empty
      const items = subsectionContent.split('\n')
        .map((line: string) => line.trim())
        .filter((line: string) => line.length > 0);
      
      if (sectionType === 'fixed') {
        fixes.push(...items);
      } else if (sectionType === 'added') {
        features.push(...items);
      } else if (sectionType === 'changed') {
        improvements.push(...items);
      }
    }
    
    entries.push({
      version,
      date,
      features,
      fixes,
      improvements,
    });
  }
  
  return entries;
}

export default function Changelog() {
  const { t } = useTranslation();


  // Parse changelog on first render
  const [changelogEntries, setChangelogEntries] = useState<ChangelogEntry[]>([]);
  const [isParsed, setIsParsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'features' | 'fixes' | 'improvements'>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    const entries = parseChangelog(CHANGELOG_CONTENT);
    setChangelogEntries(entries);
    setIsParsed(true);
  }, []);

  if (!isParsed) {
    return null;
  }

  const filteredEntries = useMemo(() => {
    let filtered = [...changelogEntries];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(entry => 
        entry.version.toLowerCase().includes(query) ||
        entry.features.some(f => f.toLowerCase().includes(query)) ||
        entry.fixes.some(f => f.toLowerCase().includes(query)) ||
        entry.improvements.some(f => f.toLowerCase().includes(query))
      );
    }
    
    // Apply category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.map(entry => ({
        ...entry,
        features: categoryFilter === 'features' ? entry.features : [],
        fixes: categoryFilter === 'fixes' ? entry.fixes : [],
        improvements: categoryFilter === 'improvements' ? entry.improvements : [],
      })).filter(entry => 
        entry.features.length > 0 || entry.fixes.length > 0 || entry.improvements.length > 0
      );
    }
    
    return filtered;
  }, [changelogEntries, searchQuery, categoryFilter]);

  const sortedEntries = useMemo(() => {
    const sorted = [...filteredEntries].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      if (isNaN(dateA) || isNaN(dateB)) return 0;
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });
    return sorted;
  }, [filteredEntries, sortOrder]);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10">
        <header className="mb-6 sm:mb-8 lg:mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-h) mb-3 sm:mb-4 lg:mb-5">
            {t('changelog.title')}
          </h1>
          <p className="text-(--text) text-base sm:text-lg md:text-xl max-w-3xl lg:max-w-4xl mb-4 lg:mb-6">
            {t('changelog.subtitle')}
          </p>

          {/* Search and filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-end lg:items-center">
            <div className="relative flex-1 sm:w-auto max-w-md">
              <input
                type="search"
                placeholder={t('changelog.search_placeholder', { defaultValue: 'Cerca nel changelog…' })}
                className="w-full px-4 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) placeholder-text-(--text-muted)"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCategoryFilter(cat => {
                  const categories = ['all', 'features', 'fixes', 'improvements'] as const;
                  return cat === 'all' ? 'features' : categories[cat === 'features' ? 1 : cat === 'fixes' ? 2 : 3];
                })}
                className="px-4 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text) hover:bg-(--accent)/10 text-sm transition-colors"
              >
                {t('changelog.category')}
              </button>
              <button
                onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                className="px-4 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text) hover:bg-(--accent)/10 text-sm transition-colors"
              >
                {t('changelog.sort')}
              </button>
            </div>
          </div>

          {/* Category filter state */}
          <div id="category-filter" style={{ display: 'none' }}>
            <span id="filter-features">{t('changelog.category_features')}</span>
            <span id="filter-fixes">{t('changelog.category_fixes')}</span>
            <span id="filter-improvements">{t('changelog.category_improvements')}</span>
          </div>
        </header>

        {/* Entries list */}
        <div className="space-y-8">
          {sortedEntries.map((entry) => (
            <div key={entry.version} className="mb-8">
              <h2 className="text-xl font-medium text-(--text-h) mb-3">
                {entry.version} {t('changelog.version_label', { defaultValue: ' - ' })}
                <span className="text-(--text-muted) text-sm">
                  {entry.date}
                </span>
              </h2>

              {/* Features */}
              {entry.features.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-(--text) text-sm font-medium mb-2">
                    {t('changelog.features', { defaultValue: 'Features' })}
                  </h3>
                  <ul className="text-(--text) space-y-1">
                    {entry.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-3 h-3 text-(--accent) flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="ml-2">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Fixes */}
              {entry.fixes.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-(--text) text-sm font-medium mb-2">
                    {t('changelog.fixes', { defaultValue: 'Fixes' })}
                  </h3>
                  <ul className="text-(--text) space-y-1">
                    {entry.fixes.map((fix, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-3 h-3 text-(--accent) flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="ml-2">{fix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Improvements */}
              {entry.improvements.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-(--text) text-sm font-medium mb-2">
                    {t('changelog.improvements', { defaultValue: 'Improvements' })}
                  </h3>
                  <ul className="text-(--text) space-y-1">
                    {entry.improvements.map((imp, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-3 h-3 text-(--accent) flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="ml-2">{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-8 pt-8 border-t border-(--border)/50">
          <p className="text-(--text-muted) text-sm mb-4">
            {t('changelog.scroll_top', { defaultValue: 'Scrolla in alto per ricaricare' })}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-full px-4 py-2 rounded-lg bg-(--accent) text-white text-sm hover:bg-(--accent-hover) transition-colors"
          >
            {t('changelog.top', { defaultValue: 'In alto' })}
          </button>
        </div>
      </div>
    </section>
  );
}