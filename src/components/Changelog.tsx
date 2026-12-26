import { useState, useMemo, useEffect } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';

// Import changelog content directly from CHANGELOG.md so every version is shown
import changelogRaw from '../../CHANGELOG.md?raw';

// Import all available language-specific changelog files (e.g., CHANGELOG.it.md, CHANGELOG.en.md)
// Files are in the project root, so we use paths relative to src/components/
const changelogModules = import.meta.glob('../../CHANGELOG.*.md?raw', { eager: true });

// Type for changelog modules loaded by Vite's import.meta.glob
type ChangelogModule = string | { default: string };

interface ChangelogEntry {
  version: string;
  date: string;
  features: string[];
  fixes: string[];
  improvements: string[];
}

function parseChangelog(content: string) {
  const entries: ChangelogEntry[] = [];

  // Split content by version headers
  const versionSectionRegex = /## \[([^\]]+)\] - (\d{4}-\d{2}-\d{2})\n/g;
  let match;

  while ((match = versionSectionRegex.exec(content)) !== null) {
    const version = match[1];
    const date = match[2];
    const startIndex = match.index + match[0].length;

    // Find the next version section
    const nextMatch = content.indexOf('## [', startIndex);
    const sectionContent = nextMatch !== -1
      ? content.substring(startIndex, nextMatch).trim()
      : content.substring(startIndex).trim();

    // Parse subsections
    const features: string[] = [];
    const fixes: string[] = [];
    const improvements: string[] = [];

    // Split by subsection headers using Unicode-aware regex
    // Matches words including accented characters and umlauts
    const subsectionParts = sectionContent.split(/### ([\p{L}]+(?:[\p{L}\s-]*\p{L})?)\n/u).filter(Boolean);

    // Mappatura delle etichette di sezione tradotte alle etichette standard
    // Le etichette di sezione sono riconosciute senza distinzione di locale,
    // quindi 'Test' e 'Tests' mappano entrambi a 'improvements'
    const sectionTypeMap: Record<string, 'features' | 'fixes' | 'improvements'> = {
      // English
      'Added': 'features',
      'Changed': 'improvements',
      'Fixed': 'fixes',
      // Italian
      'Aggiunto': 'features',
      'Modificato': 'improvements',
      'Corretto': 'fixes',
      // German
      'Hinzugefügt': 'features',
      'Geändert': 'improvements',
      'Korrigiert': 'fixes',
      // French
      'Ajouté': 'features',
      'Modifié': 'improvements',
      'Corrigé': 'fixes',
      // Spanish
      'Agregado': 'features',
      'Cambiado': 'improvements',
      'Corregido': 'fixes',
      // Generic labels (Test / Tests / Pruebas / Prueba) come test section
      'Test': 'improvements',
      'Tests': 'improvements',
      'Pruebas': 'improvements',
      'Prueba': 'improvements',
    };

    for (let i = 0; i < subsectionParts.length; i += 2) {
      if (i + 1 >= subsectionParts.length) break;

      const originalLabel = subsectionParts[i];
      const sectionType = sectionTypeMap[originalLabel];
      const subsectionContent = subsectionParts[i + 1];

      // Parse items in this subsection
      const items = subsectionContent
        .split('\n')
        .map(line => line.trim().replace(/^[-\u2013]\s*/, ''))
        .filter(line => line.length > 0);

      if (sectionType === 'features') {
        features.push(...items);
      } else if (sectionType === 'fixes') {
        fixes.push(...items);
      } else if (sectionType === 'improvements') {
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

/**
 * Renders inline markdown bold (**text**) as <strong> elements.
 * Safely splits on **...** without using dangerouslySetInnerHTML.
 */
function renderMarkdown(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.*?)\*\*/);
  return parts.map((part, i) =>
    i % 2 === 0 ? part : <strong key={i}>{part}</strong>
  );
}

function getChangelogForLanguage(lang: string): string {
  const normalizedLang = lang.split('-')[0].toLowerCase();
  const modules = changelogModules as Record<string, ChangelogModule>;
  
  // Try exact match with normalized lang
  const key = `../../CHANGELOG.${normalizedLang}.md?raw`;
  if (modules[key]) {
    const val = modules[key];
    return typeof val === 'string' ? val : (val.default || changelogRaw);
  }
  
  // Try case-insensitive search in keys to be more resilient to path differences
  const targetSuffix = `CHANGELOG.${normalizedLang}.md?raw`.toLowerCase();
  const foundKey = Object.keys(modules).find(k =>
    k.toLowerCase().endsWith(targetSuffix) ||
    k.toLowerCase().includes(`changelog.${normalizedLang}.md`)
  );
  
  if (foundKey) {
    const val = modules[foundKey];
    return typeof val === 'string' ? val : (val.default || changelogRaw);
  }
  
  // If we are looking for 'en' and didn't find CHANGELOG.en.md,
  // changelogRaw is already the English version
  return changelogRaw;
}

interface ChangelogProps {
  /** When false, hides the internal page header (use when embedded in a modal) */
  showHeader?: boolean;
}

export default function Changelog({ showHeader = true }: ChangelogProps) {
  const { t, i18n } = useSafeTranslation();
  
  // Initialize changelog content immediately based on user language to avoid flash of default language
  // Use 'en' as the default fallback language (not 'it') to match the English changelog
  const [changelogContent, setChangelogContent] = useState<string>(() => {
    const storedLang = typeof window !== 'undefined' ? localStorage.getItem('foodmapper_i18nextLng') : null;
    const navLang = typeof navigator !== 'undefined' ? navigator.language : 'en';
    const lang = (i18n.language || storedLang || navLang || 'en').split('-')[0].toLowerCase();
    return getChangelogForLanguage(lang);
  });

  // Load language-specific changelog when language changes
  useEffect(() => {
    const lang = (i18n.language || 'en').split('-')[0].toLowerCase();
    setChangelogContent(getChangelogForLanguage(lang));
  }, [i18n.language]);

  // Parse changelog on first render or content change
  const [changelogEntries, setChangelogEntries] = useState<ChangelogEntry[]>([]);
  const [isParsed, setIsParsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'features' | 'fixes' | 'improvements'>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    const entries = parseChangelog(changelogContent);
    setChangelogEntries(entries);
    setIsParsed(true);
  }, [changelogContent]);

  // Category labels for button display
  const categoryLabels: Record<'all' | 'features' | 'fixes' | 'improvements', string> = {
    all: t('categories.All') || 'Tutte',
    features: t('changelog.category_features'),
    fixes: t('changelog.category_fixes'),
    improvements: t('changelog.category_improvements'),
  };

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

  if (!isParsed) {
    return (
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-(--accent)"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10">
        {showHeader && (
        <header className="mb-6 sm:mb-8 lg:mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-h) mb-3 sm:mb-4 lg:mb-5">
            {t('changelog.title')}
          </h1>
          <p className="text-(--text) text-base sm:text-lg md:text-xl max-w-3xl lg:max-w-4xl mb-4 lg:mb-6">
            {t('changelog.subtitle')}
          </p>
        </header>
        )}

        {/* Search and filters - always visible, not inside header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-end lg:items-center mb-4">
            <div className="relative flex-1 sm:w-auto max-w-md">
              <input
                type="search"
                placeholder={t('changelog.search_placeholder')}
                className="w-full px-4 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) placeholder:text-(--text) [&::placeholder]:text-(--text)"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCategoryFilter(cat => {
                  const categories = ['all', 'features', 'fixes', 'improvements'] as const;
                  const currentIndex = categories.indexOf(cat);
                  return categories[(currentIndex + 1) % categories.length];
                })}
                className="px-4 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text) hover:bg-(--accent)/10 text-sm transition-colors"
              >
                {`${t('changelog.category')}: ${categoryLabels[categoryFilter]}`}
              </button>
              <button
                onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                className="px-4 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text) hover:bg-(--accent)/10 text-sm transition-colors flex items-center gap-1"
              >
                {t('changelog.sort')}
                <span className="text-(--text-muted)">
                  {sortOrder === 'desc' ? '↓' : '↑'}
                </span>
              </button>
            </div>
          </div>
          
          {/* Category filter state for accessibility */}
          <div id="category-filter" className="hidden">
            <span id="filter-features">{t('changelog.category_features')}</span>
            <span id="filter-fixes">{t('changelog.category_fixes')}</span>
            <span id="filter-improvements">{t('changelog.category_improvements')}</span>
          </div>
        </div>

        {/* Entries list */}
        <div className="space-y-6">
          {sortedEntries.map((entry) => (
            <div key={entry.version} className="border border-(--border) rounded-xl bg-(--code-bg) p-4 sm:p-6 mb-4">
              <h2 className="text-xl font-medium text-(--text-h) mb-3 flex items-center gap-2">
                {entry.version} {t('changelog.version_label')}
                <span className="text-(--text-muted) text-sm">
                  {entry.date}
                </span>
              </h2>

              {/* Features */}
              {entry.features.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-(--text) text-sm font-medium mb-2">
                    {t('changelog.features')}
                  </h3>
                  <ul className="text-(--text) space-y-1">
                    {entry.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-green-500 mr-2 mt-0.5">●</span>
                        <span className="whitespace-pre-line">{renderMarkdown(feature)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Fixes */}
              {entry.fixes.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-(--text) text-sm font-medium mb-2">
                    {t('changelog.fixes')}
                  </h3>
                  <ul className="text-(--text) space-y-1">
                    {entry.fixes.map((fix, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-red-500 mr-2 mt-0.5">●</span>
                        <span className="whitespace-pre-line">{renderMarkdown(fix)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Improvements */}
              {entry.improvements.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-(--text) text-sm font-medium mb-2">
                    {t('changelog.improvements')}
                  </h3>
                  <ul className="text-(--text) space-y-1">
                    {entry.improvements.map((imp, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-500 mr-2 mt-0.5">●</span>
                        <span className="whitespace-pre-line">{renderMarkdown(imp)}</span>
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
          {(i18n.language || 'en').split('-')[0].toLowerCase() !== 'en' && (
            <p className="text-(--text-muted) text-xs italic mb-4">
              {t('changelog.unofficial_translation_note')}
            </p>
          )}
          <p className="text-(--text-muted) text-sm mb-4">
            {t('changelog.scroll_top')}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-full px-4 py-2 rounded-lg bg-(--accent) text-white text-sm hover:bg-(--accent-hover) transition-colors"
          >
            {t('changelog.top')}
          </button>
        </div>
      </div>
    </section>
  );
}
