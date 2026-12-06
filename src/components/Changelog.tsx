import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Import changelog content directly from CHANGELOG.md so every version is shown
import changelogRaw from '../../CHANGELOG.md?raw';

// Import all available language-specific changelog files (e.g., CHANGELOG.it.md, CHANGELOG.en.md)
const changelogModules = import.meta.glob('../../CHANGELOG.*.md?raw', { eager: true });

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
        .map((line: string) => line.trim().replace(/^[-\u2013]\s*/, ''))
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

export default function Changelog() {
  const { t, i18n } = useTranslation();
  const [changelogContent, setChangelogContent] = useState<string>(changelogRaw);


  // Load language-specific changelog if available
  useEffect(() => {
    const lang = i18n.language;
    const key = `../../CHANGELOG.${lang}.md?raw`;
    const modules = changelogModules as Record<string, { default: string }>;
    const module = modules[key];
    if (module) {
      setChangelogContent(module.default);
    } else {
      setChangelogContent(changelogRaw);
    }
  }, [i18n.language, changelogRaw]);

  // Parse changelog on first render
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

  // Category label for button display
  const categoryLabels: Record<'all' | 'features' | 'fixes' | 'improvements', string> = {
    all: t('categories.All') || 'Tutte',
    features: t('changelog.category_features'),
    fixes: t('changelog.category_fixes'),
    improvements: t('changelog.category_improvements'),
  };

  if (!isParsed) {
    return null;
  }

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
                placeholder={t('changelog.search_placeholder')}
                className="w-full px-4 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) placeholder-text-(--text-muted)"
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

          {/* Category filter state */}
          <div id="category-filter" style={{ display: 'none' }}>
            <span id="filter-features">{t('changelog.category_features')}</span>
            <span id="filter-fixes">{t('changelog.category_fixes')}</span>
            <span id="filter-improvements">{t('changelog.category_improvements')}</span>
          </div>
        </header>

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
                        <svg className="w-3 h-3 text-(--accent) flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="ml-2">{renderMarkdown(feature)}</span>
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
                        <svg className="w-3 h-3 text-(--accent) flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="ml-2">{renderMarkdown(fix)}</span>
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
                        <svg className="w-3 h-3 text-(--accent) flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="ml-2">{renderMarkdown(imp)}</span>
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