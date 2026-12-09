import { useCallback, useMemo, useState, useEffect } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import { FOODS_DATABASE, FOOD_IMAGES } from '../utils/foodsData';
import InfoPopup from './InfoPopup';
import type { FoodItem, Micro, AllergenKey } from '../utils/foodsData';
import { MICRO_NUTRIENT_INFO, type SupportedLocale } from '../utils/microNutrientInfo';
import { useAppContext } from '../context/useAppContext';
import FodmapDetails from './FodmapDetails';

const MONTH_KEYS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'] as const;

const allGroups = ['Fruttani', 'Lattosio', 'Fruttosio', 'Galattani', 'Polioli'] as const;
const categories = ['All', 'Carboidrati/Cereali', 'Proteine/Formaggi', 'Verdura', 'Frutta', 'Condimenti/Altro'] as const;
const ALLERGENS: AllergenKey[] = [
  'gluten',
  'crustaceans',
  'eggs',
  'fish',
  'peanuts',
  'soy',
  'milk',
  'tree_nuts',
  'celery',
  'mustard',
  'sesame',
  'lupins',
  'sulphites'
];

type GroupCount = Record<string, number>;
type CategoryCount = Record<string, number>;

function isSupportedLocale(locale: string): locale is SupportedLocale {
  return ['it', 'en', 'de', 'es', 'fr'].includes(locale);
}

function FoodFilter({ className = '' }: { className?: string }) {
  const { t, i18n } = useSafeTranslation();
  const { userData } = useAppContext();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [excludedGroups, setExcludedGroups] = useState<string[]>([]);
  const [highlightedAllergens, setHighlightedAllergens] = useState<AllergenKey[]>(userData?.allergens ?? []);
  const [expandedMicros, setExpandedMicros] = useState<Record<string, boolean>>({});
  const [activeMicroInfo, setActiveMicroInfo] = useState<{ key: Micro; foodId: string } | null>(null);
  const [fodmapDetailsFoodId, setFodmapDetailsFoodId] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [metadataLoaded, setMetadataLoaded] = useState(false);

  const currentMonth = new Date().getMonth() + 1;
  const currentLocale = isSupportedLocale(i18n.language) ? i18n.language : 'en';

  // Carica i metadati una volta al montaggio
  useEffect(() => {
    const loadMetadata = async () => {
      await import('../utils/foodImageMetadata').then(m => m.ensureMetadataLoaded());
      setMetadataLoaded(true);
    };
    loadMetadata();
  }, []);

  const toggleGroupExclusion = (group: string) => {
    setExcludedGroups(prev =>
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    );
  };

  const toggleAllergenHighlight = (allergen: AllergenKey) => {
    setHighlightedAllergens(prev =>
      prev.includes(allergen) ? prev.filter(a => a !== allergen) : [...prev, allergen]
    );
  };

  const monthNumber = selectedMonth === 'current'
    ? currentMonth
    : selectedMonth === 'all'
      ? null
      : Number(selectedMonth);

  const matchesSearch = useCallback((food: FoodItem, term: string) => {
    const normalized = term.toLowerCase();
    const translatedName = t(`foods.${food.id}.name`, { defaultValue: food.name });
    return translatedName.toLowerCase().includes(normalized) || food.name.toLowerCase().includes(normalized);
  }, [t]);

  const baseFilteredFoods = useMemo(() => FOODS_DATABASE.filter((food: FoodItem) => {
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    // Senza mesi dichiarati = prodotto disponibile tutto l'anno, non scartato dal filtro stagionale
    const matchesMonth = monthNumber === null || !food.months || food.months.includes(monthNumber);
    const isExcluded = food.triggerGroup && excludedGroups.includes(food.triggerGroup);

    return matchesCategory && matchesMonth && !isExcluded;
  }), [selectedCategory, monthNumber, excludedGroups]);

  const filteredFoods = useMemo(() => {
    const filtered = baseFilteredFoods.filter(food => matchesSearch(food, searchTerm));
    const dir = sortDirection === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const nameA = t(`foods.${a.id}.name`, { defaultValue: a.name });
      const nameB = t(`foods.${b.id}.name`, { defaultValue: b.name });
      return nameA.localeCompare(nameB, i18n.language) * dir;
    });
  }, [baseFilteredFoods, matchesSearch, searchTerm, sortDirection, t, i18n.language]);

  // Conteggio categorie e gruppi basato sui filtri attivi (search, mese, esclusioni)
  const allMonthNumber = useMemo(() =>
    selectedMonth === 'current' ? currentMonth : null,
    [selectedMonth, currentMonth]
  );

  const allFoodsForCounts = useMemo(() => {
    const base = FOODS_DATABASE.filter(food => {
      const matchesMonth = allMonthNumber === null || !food.months || food.months.includes(allMonthNumber);
      const isExcluded = food.triggerGroup && excludedGroups.includes(food.triggerGroup);
      return matchesMonth && !isExcluded;
    });

    return searchTerm ? base.filter(food => matchesSearch(food, searchTerm)) : base;
  }, [searchTerm, allMonthNumber, excludedGroups, matchesSearch]);

  const allCategoryCounts = useMemo(() => {
    const counts: CategoryCount = {};
    categories.forEach(cat => { counts[cat] = 0; });
    allFoodsForCounts.forEach(food => {
      counts[food.category] = (counts[food.category] ?? 0) + 1;
    });
    return counts;
  }, [allFoodsForCounts]);

  const allGroupCounts = useMemo(() => {
    const counts: GroupCount = {};
    allGroups.forEach(group => { counts[group] = 0; });
    allFoodsForCounts.forEach(food => {
      if (food.triggerGroup) {
        counts[food.triggerGroup] = (counts[food.triggerGroup] ?? 0) + 1;
      }
    });
    return counts;
  }, [allFoodsForCounts]);

  const allergenCounts = useMemo(() => {
    const counts: Record<AllergenKey, number> = {
      gluten: 0, crustaceans: 0, eggs: 0, fish: 0, peanuts: 0, soy: 0, milk: 0,
      tree_nuts: 0, celery: 0, mustard: 0, sesame: 0, lupins: 0, sulphites: 0
    };
    allFoodsForCounts.forEach(food => {
      food.allergens?.forEach(allergen => {
        counts[allergen] = (counts[allergen] ?? 0) + 1;
      });
    });
    return counts;
  }, [allFoodsForCounts]);

  const monthLabel = (m: number) => t(`months.${MONTH_KEYS[m - 1]}`);

  // Stagionalità: mostra mesi in un formato compatto per evitare overflow
  // Se ci sono più mesi, mostra i primi 3 con +X cliccabile per vedere i mesi mancanti
  const seasonalityLabel = (food: FoodItem): string => {
    if (!food.months) return `📅 ${t('seasons.all_year')}`;
    const sorted = [...food.months].sort((a, b) => a - b);
    
    if (sorted.length <= 4) {
      // Per 4 o meno mesi, mostra tutti
      return `📅 ${sorted.map(monthLabel).join(' · ')}`;
    }
    
    // Per più di 4 mesi, mostra i primi 3 e il totale
    const firstMonths = sorted.slice(0, 3);
    const remainingMonths = sorted.slice(3);
    return `📅 ${firstMonths.map(monthLabel).join(' · ')} · +${remainingMonths.length}`;
  };

  const foodAllergenMatches = (food: FoodItem): AllergenKey[] => {
    if (!food.allergens || highlightedAllergens.length === 0) return [];
    return food.allergens.filter(a => highlightedAllergens.includes(a));
  };

  const toggleMicroDetails = (foodId: string) => {
    setExpandedMicros(prev => ({ ...prev, [foodId]: !prev[foodId] }));
  };

  const openMicroInfo = (key: Micro, foodId: string) => {
    setActiveMicroInfo(activeMicroInfo?.key === key && activeMicroInfo.foodId === foodId ? null : { key, foodId });
  };

  const renderMicroValue = (key: Micro, value: number) => {
    const info = MICRO_NUTRIENT_INFO[key];
    if (!info) return `${value}`;
    return `${value} ${info.unit.replace('/100g', '')}`;
  };

  return (
    <div className={`w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 text-left ${className}`}>
      <h2 className="text-xl sm:text-2xl font-bold text-(--text-h) mb-4 text-center md:text-left">
        {t('filter_title')}
      </h2>

      <div className="p-4 sm:p-6 md:p-7 rounded-2xl bg-(--bg) border border-(--border) shadow-sm space-y-5 sm:space-y-7 mb-6 sm:mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-end">
          <div className="flex flex-col">
            <label className="block text-sm font-medium text-(--text) mb-2 min-h-6 items-center">{t('filter_search_label')}</label>
            <input
              type="text"
              placeholder={t('filter_search_placeholder')}
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="w-full p-2.5 sm:p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) min-h-11"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium text-(--text) mb-2 min-h-6 flex items-center">
              {t('filter_category_label')}
              <InfoPopup infoKey="filter_category" className="ml-1.5" />
            </label>
            <select
              value={selectedCategory}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value)}
              className="w-full p-2.5 sm:p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) min-h-11"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {t(`categories.${cat}`)} {cat !== 'All' && `(${allCategoryCounts[cat] ?? 0})`}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium text-(--text) mb-2 min-h-6 flex items-center">
              {t('filter_month_label')}
              <InfoPopup infoKey="filter_month" className="ml-1.5" />
            </label>
            <select
              value={selectedMonth}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedMonth(e.target.value)}
              className="w-full p-2.5 sm:p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) min-h-11"
            >
              <option value="all">{t('filter_month_all')}</option>
              <option value="current">🗓️ {t('filter_month_current')}</option>
              {MONTH_KEYS.map((mk, i) => (
                <option key={mk} value={i + 1}>{t(`months.${mk}`)}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-(--text) mb-3">
            {t('filter_exclusion_label')}
            <InfoPopup infoKey="fodmap_Fruttani" className="ml-1.5 align-middle" />
          </label>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {allGroups.map(group => {
              const isSelected = excludedGroups.includes(group);
              const count = allGroupCounts[group] ?? 0;
              return (
                <button
                  key={group}
                  onClick={() => toggleGroupExclusion(group)}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-red-500/10 border-red-500 text-red-500'
                      : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
                  }`}
                >
                  {isSelected
                    ? t('filter_btn_without', { group: t(`fodmap_${group}`) })
                    : t('filter_btn_eliminate', { group: t(`fodmap_${group}`) })}
                  <InfoPopup infoKey={`fodmap_${group}`} className="ml-1.5" />
                  <span className="ml-1 text-xs opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-(--text) mb-3">
            {t('filter_allergens_label')}
          </label>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {ALLERGENS.map(allergen => {
              const isSelected = highlightedAllergens.includes(allergen);
              const count = allergenCounts[allergen] ?? 0;
              return (
                <button
                  key={allergen}
                  onClick={() => toggleAllergenHighlight(allergen)}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-amber-600 dark:bg-amber-500 border-amber-700 dark:border-amber-400 text-white font-bold shadow-md'
                      : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
                  }`}
                >
                  {isSelected
                    ? t('filter_btn_without_allergen', { allergen: t(`allergens.${allergen}`) })
                    : t('filter_btn_highlight_allergen', { allergen: t(`allergens.${allergen}`) })}
                  <span className="ml-1.5 text-xs opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-(--text)">
          {t('filter_count', { count: filteredFoods.length })}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-xs text-(--text)">{t('filter_sort_label')}</span>
          <button
            onClick={() => setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')}
            className="p-1.5 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent) hover:text-white hover:border-(--accent) transition-colors"
            aria-label={sortDirection === 'asc' ? t('filter_sort_desc') : t('filter_sort_asc')}
            title={sortDirection === 'asc' ? t('filter_sort_desc') : t('filter_sort_asc')}
          >
            <span className="text-sm font-bold">{sortDirection === 'asc' ? 'A→Z' : 'Z→A'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {filteredFoods.map((food: FoodItem) => {
          const matchedAllergens = foodAllergenMatches(food);
          const hasAllergenMatch = matchedAllergens.length > 0;

          return (
            <div
              key={food.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                hasAllergenMatch
                  ? 'bg-amber-500/5 border-amber-500/40'
                  : food.fodmapLevel === 'high'
                    ? 'bg-red-500/5 border-red-500/30'
                    : food.fodmapLevel === 'medium'
                      ? 'bg-amber-500/5 border-amber-500/30'
                      : 'bg-emerald-500/5 border-emerald-500/30'
              }`}
            >
              <div className="flex items-center gap-2">
                <img
                  src={FOOD_IMAGES[food.id]}
                  alt={t(`foods.${food.id}.name`, { defaultValue: food.name })}
                  className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain"
                  {...(metadataLoaded ? {} : { onError: () => {} })}
                />
                <h4 className="font-bold text-(--text-h) text-sm sm:text-base md:text-lg leading-snug flex-1">
                  {t(`foods.${food.id}.name`, { defaultValue: food.name })}
                </h4>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider ${
                  food.fodmapLevel === 'high' ? 'bg-red-500/20 text-red-500' : food.fodmapLevel === 'medium' ? 'bg-amber-500/20 text-amber-500' : 'bg-emerald-500/20 text-emerald-500'
                }`}>
                  {food.fodmapLevel === 'high' ? t('filter_badge_high') : food.fodmapLevel === 'medium' ? t('filter_badge_medium') : t('filter_badge_low')}
                </span>
                <InfoPopup infoKey={food.fodmapLevel === 'high' ? 'fodmap_high' : food.fodmapLevel === 'medium' ? 'fodmap_medium' : 'fodmap_low'} className="ml-1.5" />
                {food.months && food.months.length > 4 ? (
                  <div
                    className="text-[10px] sm:text-xs text-(--text) text-right leading-snug cursor-pointer hover:text-(--accent) underline-offset-2 hover:underline"
                    onClick={() => {
                      const sorted = [...(food.months || [])].sort((a, b) => a - b);
                      const missing = sorted.slice(3);
                      alert([`Mesi disponibili: ${missing.map(m => t(`months.${MONTH_KEYS[m - 1]}`)).join(', ')}`].join('\n'));
                    }}
                  >
                    {seasonalityLabel(food)}
                  </div>
                ) : (
                  <span className="text-[10px] sm:text-xs text-(--text) text-right leading-snug">
                    {seasonalityLabel(food)}
                  </span>
                )}
              </div>
              <span className="text-xs sm:text-sm text-(--text) block mb-3">📁 {t(`categories.${food.category}`)}</span>

              {hasAllergenMatch && (
                <p className="text-xs sm:text-sm text-amber-600 dark:text-amber-300 font-semibold mb-3 leading-relaxed">
                  ⚠️ {t('filter_allergen_match')}: {matchedAllergens.map(a => t(`allergens.${a}`)).join(', ')}
                </p>
              )}

              {/* Valori nutrizionali per 100g */}
              <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-3 text-center">
                <div className="p-1.5 sm:p-2 rounded-lg bg-(--code-bg) border border-(--border)">
                  <span className="block text-[9px] sm:text-[10px] uppercase text-(--text) mb-0.5 sm:mb-1">kcal</span>
                  <strong className="text-xs sm:text-sm text-(--text-h)">{food.nutrition.calories}</strong>
                </div>
                <div className="p-1.5 sm:p-2 rounded-lg bg-(--code-bg) border border-(--border)">
                  <span className="block text-[9px] sm:text-[10px] uppercase text-(--text) mb-0.5 sm:mb-1">{t('macro_p')}</span>
                  <strong className="text-xs sm:text-sm text-(--text-h)">{food.nutrition.protein}g</strong>
                </div>
                <div className="p-1.5 sm:p-2 rounded-lg bg-(--code-bg) border border-(--border)">
                  <span className="block text-[9px] sm:text-[10px] uppercase text-(--text) mb-0.5 sm:mb-1">carb.</span>
                  <strong className="text-xs sm:text-sm text-(--text-h)">{food.nutrition.carbs}g</strong>
                </div>
                <div className="p-1.5 sm:p-2 rounded-lg bg-(--code-bg) border border-(--border)">
                  <span className="block text-[9px] sm:text-[10px] uppercase text-(--text) mb-0.5 sm:mb-1">{t('macro_f')}</span>
                  <strong className="text-xs sm:text-sm text-(--text-h)">{food.nutrition.fat}g</strong>
                </div>
                <div className="p-1.5 sm:p-2 rounded-lg bg-(--code-bg) border border-(--border)">
                  <span className="block text-[9px] sm:text-[10px] uppercase text-(--text) mb-0.5 sm:mb-1">{t('macro_fib')}</span>
                  <strong className="text-xs sm:text-sm text-(--text-h)">{food.nutrition.fiber}g</strong>
                </div>
              </div>

              {food.micros && food.micros.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs text-(--text) leading-relaxed mb-2">
                    ⚛️ {food.micros.map(m => t(`micros.${m}`)).join(' · ')}
                  </p>
                  <button
                    onClick={() => toggleMicroDetails(food.id)}
                    className="text-xs font-medium text-(--accent) hover:underline cursor-pointer"
                    aria-expanded={!!expandedMicros[food.id]}
                  >
                    {expandedMicros[food.id] ? t('filter_micro_hide') : t('filter_micro_details')}
                  </button>

                  {expandedMicros[food.id] && (
                    <div className="mt-3 p-3 rounded-xl bg-(--code-bg) border border-(--border)">
                      <p className="text-[11px] uppercase font-semibold text-(--text) mb-2">/100g</p>
                      <div className="flex flex-wrap gap-2">
                        {food.micros.map(micro => {
                          const value = food.microDetails?.[micro] ?? food.nutrition.micronutrients?.[micro];
                          const info = MICRO_NUTRIENT_INFO[micro];
                          const isActive = activeMicroInfo?.key === micro && activeMicroInfo.foodId === food.id;

                          return (
                            <div key={micro} className="relative">
                              <button
                                onClick={() => openMicroInfo(micro, food.id)}
                                className={`text-xs px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer text-left ${
                                  isActive
                                    ? 'bg-(--accent) text-white border-(--accent)'
                                    : 'bg-(--bg) border-(--border) text-(--text-h) hover:border-(--accent)'
                                }`}
                                title={info ? info[currentLocale].function : ''}
                              >
                                <span className="font-medium">{t(`micros.${micro}`)}</span>
                                {value !== undefined && (
                                  <span className="block opacity-90 mt-0.5">
                                    {renderMicroValue(micro, value)}
                                  </span>
                                )}
                              </button>

                              {isActive && info && (
                                <div className="absolute z-10 mt-2 left-0 w-56 sm:w-64 p-3 rounded-xl bg-(--bg) border border-(--accent) shadow-lg text-xs text-(--text)">
                                  <p className="font-semibold text-(--text-h) mb-1">
                                    {t(`micros.${micro}`)} ({info.unit})
                                  </p>
                                  <div className="space-y-1.5">
                                    <p>
                                      <span className="font-medium text-emerald-500">{t('filter_micro_function')}:</span>{' '}
                                      {info[currentLocale].function}
                                    </p>
                                    <p>
                                      <span className="font-medium text-amber-500">{t('filter_micro_deficiency')}:</span>{' '}
                                      {info[currentLocale].deficiency}
                                    </p>
                                    <p>
                                      <span className="font-medium text-red-400">{t('filter_micro_excess')}:</span>{' '}
                                      {info[currentLocale].excess}
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => setActiveMicroInfo(null)}
                                    className="mt-2 text-(--accent) hover:underline cursor-pointer"
                                  >
                                    {t('diary_hide_details')}
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {food.triggerGroup && (
                <p className={`text-sm mb-3 leading-relaxed ${food.fodmapLevel === 'high' ? 'text-red-400' : food.fodmapLevel === 'medium' ? 'text-amber-500' : 'text-(--text)'}`}>
                  {t('filter_contains')} <span className="font-semibold">{t(`fodmap_${food.triggerGroup}`)}</span>
                </p>
              )}

              {food.alternative && (
                <div className="mt-3 pt-3 border-t border-(--border) text-sm text-(--text) leading-relaxed">
                  <strong className="text-(--text-h)">{t('filter_alternative')}</strong> {t(`foods.${food.id}.alt`, { defaultValue: food.alternative })}
                </div>
              )}
            </div>
          );
        })}

        {filteredFoods.length === 0 && (
          <p className="col-span-full text-center text-(--text) italic py-8">
            {t('filter_no_results')}
          </p>
        )}
      </div>

      <FodmapDetails
        foodId={fodmapDetailsFoodId}
        isOpen={!!fodmapDetailsFoodId}
        onClose={() => setFodmapDetailsFoodId(null)}
      />
    </div>
  );
}

export default FoodFilter;