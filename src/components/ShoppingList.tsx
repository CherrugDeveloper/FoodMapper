import { useState, useEffect, useCallback } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useShoppingList, type WeeklyShoppingTrip } from '../hooks/useShoppingList';
import InfoPopup from './InfoPopup';
import { useAppContext } from '../context/useAppContext';
import type { ShoppingListItem, FoodUnit } from '../types/dietPlan';

const CATEGORIES = [
  'Carboidrati/Cereali',
  'Proteine/Formaggi',
  'Verdura',
  'Frutta',
  'Condimenti/Altro',
];

const UNITS: FoodUnit[] = ['g', 'uova', 'vasetti', 'quadrati', 'cucchiai', 'cucchiaini', 'fette', 'pz', 'noci', 'patate', 'banane', 'lamponi', 'tofu', 'tempeh', 'lattine'];

// Mapping unità a etichette italiane (allineato con mealCopyFormatter.ts)
const unitLabels: Record<FoodUnit, string> = {
  g: 'g',
  kg: 'kg',
  ml: 'ml',
  uova: 'uova',
  vasetti: 'vasetti',
  quadrati: 'quadrati',
  cucchiai: 'cucchiai',
  cucchiaini: 'cucchiaini',
  fette: 'fette',
  pz: 'pz',
  noci: 'noci',
  patate: 'patate',
  banane: 'banane',
  lamponi: 'lamponi',
  tofu: 'tofu',
  tempeh: 'tempeh',
  lattine: 'lattine',
};

interface FormData {
  foodName: string;
  category: string;
  totalGrams: string;
  unit: FoodUnit;
  estimatedCost: string;
}

const emptyForm: FormData = {
  foodName: '',
  category: CATEGORIES[0],
  totalGrams: '',
  unit: 'g',
  estimatedCost: '',
};

export default function ShoppingList() {
  const { t } = useSafeTranslation();
  const navigate = useNavigate();
  const { dietPlan } = useAppContext();

  const handleGoToDiet = () => navigate('/diet');
  const { state } = dietPlan;

  const {
    weeklyTrips,
    togglePurchase,
    resetPurchases,
    addItem,
    updateItem,
    removeItem,
  } = useShoppingList({
    days: state.days,
    startDate: state.startDate,
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ShoppingListItem | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize activeWeek from URL parameter, with localStorage fallback and sync
  const [activeWeek, setActiveWeek] = useState(() => {
    // First check URL parameter
    const urlParam = parseInt(searchParams.get('week') || '', 10);
    if (!isNaN(urlParam) && urlParam >= 0) return urlParam;
    
    // Then check localStorage
    try {
      const saved = localStorage.getItem('foodmapper_shopping_active_week');
      if (saved) {
        const week = parseInt(saved, 10);
        if (!isNaN(week) && week >= 0) return week;
      }
    } catch {
      // Storage may be full or unavailable
    }

    // Default to the week containing currentDayIndex
    return Math.floor(state.currentDayIndex / 7);
  });

  // Sync URL with activeWeek state when it changes
  useEffect(() => {
    setSearchParams({ week: activeWeek.toString() }, { replace: true });
  }, [activeWeek, setSearchParams]);

  // Persist the current week in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('foodmapper_shopping_active_week', String(activeWeek));
    } catch {
      // Storage may be full or unavailable; state remains functional.
    }
  }, [activeWeek]);

  // Handle URL param changes (when user navigates via browser back/forward)
  useEffect(() => {
    const urlParam = parseInt(searchParams.get('week') || '', 10);
    if (!isNaN(urlParam) && urlParam >= 0 && urlParam !== activeWeek) {
      setActiveWeek(urlParam);
    }
  }, [searchParams, activeWeek]);

  const handleWeekChange = useCallback((index: number) => {
    const safeIndex = Math.max(0, Math.min(index, weeklyTrips.length - 1));
    setActiveWeek(safeIndex);
  }, [weeklyTrips.length]);

  const nextWeek = () => {
    if (weeklyTrips.length > 0) {
      handleWeekChange(activeWeek + 1);
    }
  };

  const prevWeek = () => {
    if (weeklyTrips.length > 0) {
      handleWeekChange(activeWeek - 1);
    }
  };

  const openAdd = () => {
    setEditingItem(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEdit = (item: ShoppingListItem) => {
    setEditingItem(item);
    setForm({
      foodName: item.foodName,
      category: item.category,
      totalGrams: String(item.totalGrams),
      unit: item.unit,
      estimatedCost: item.estimatedCost ? String(item.estimatedCost) : '',
    });
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
    setForm(emptyForm);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const grams = parseFloat(form.totalGrams);
    const cost = form.estimatedCost ? parseFloat(form.estimatedCost) : undefined;
    if (!form.foodName.trim() || Number.isNaN(grams) || grams <= 0) return;
    if (cost !== undefined && (Number.isNaN(cost) || cost < 0)) return;

    if (editingItem && editingItem.foodId.startsWith('custom-')) {
      updateItem(editingItem.foodId, {
        foodName: form.foodName.trim(),
        category: form.category,
        totalGrams: grams,
        unit: form.unit,
        estimatedCost: cost,
      });
    } else {
      addItem({
        foodName: form.foodName.trim(),
        category: form.category,
        totalGrams: grams,
        unit: form.unit,
        estimatedCost: cost,
      });
    }
    closeForm();
  };

  const handleRemove = (foodId: string) => {
    removeItem(foodId);
  };

  const formatQuantity = (grams: number, unit: string, unitValue?: number) => {
    const label = unitLabels[unit as FoodUnit] || unit;
    
    // Whole-unit foods (uova, noci, patate, banane, lamponi, tofu, tempeh) show rounded count
    const wholeUnits: FoodUnit[] = ['uova', 'noci', 'patate', 'banane', 'lamponi', 'tofu', 'tempeh'];
    if (unitValue !== undefined && unitValue > 0 && wholeUnits.includes(unit as FoodUnit)) {
      const roundedValue = Math.round(unitValue);
      return `${roundedValue} ${label}`;
    }
    
    if (unit === 'kg') {
      return `${(grams / 1000).toFixed(2)} ${label}`;
    }
    if (unit === 'ml') {
      return `${grams} ${label}`;
    }
    if (unit === 'pcs') {
      return `${grams} ${label}`;
    }
    
    // Convert grams >= 1000 to kg for 'g' unit (but not for whole-unit foods)
    if (unit === 'g' && grams >= 1000) {
      return `${(grams / 1000).toFixed(2)} kg`;
    }
    
    return `${grams} ${label}`;
  };

  const formatCost = (cost: number | undefined) => {
    if (cost === undefined || cost === null) return '—';
    return `€${cost.toFixed(2)}`;
  };

  const getCategoryLabel = (category: string) => {
    const categoryMap: Record<string, string> = {
      'Carboidrati/Cereali': t('categories.Carboidrati/Cereali', { defaultValue: 'Carboidrati & Cereali' }),
      'Proteine/Formaggi': t('categories.Proteine/Formaggi', { defaultValue: 'Proteine & Latticini' }),
      'Verdura': t('categories.Verdura', { defaultValue: 'Verdura' }),
      'Frutta': t('categories.Frutta', { defaultValue: 'Frutta' }),
      'Condimenti/Altro': t('categories.Condimenti/Altro', { defaultValue: 'Condimenti & Altro' }),
      'proteine': t('categories.proteine', { defaultValue: 'Proteine' }),
      'carboidrati': t('categories.carboidrati', { defaultValue: 'Carboidrati' }),
      'verdure': t('categories.verdure', { defaultValue: 'Verdure' }),
      'frutta': t('categories.frutta', { defaultValue: 'Frutta' }),
      'grassi': t('categories.grassi', { defaultValue: 'Grassi' }),
      'condimenti': t('categories.condimenti', { defaultValue: 'Condimenti' }),
      'bevande': t('categories.bevande', { defaultValue: 'Bevande' }),
      'altro': t('categories.altro', { defaultValue: 'Altro' }),
    };
    return categoryMap[category] || category;
  };

  const isManualItem = (item: ShoppingListItem) => item.foodId.startsWith('custom-');

  // Map a category to its dedicated InfoPopup key (falls back to generic)
  const getCategoryInfoKey = (category: string) => {
    const map: Record<string, string> = {
      'Carboidrati/Cereali': 'shopping_category_carboidrati',
      'Proteine/Formaggi': 'shopping_category_proteine',
      'Verdura': 'shopping_category_verdura',
      'Frutta': 'shopping_category_frutta',
      'Condimenti/Altro': 'shopping_category_condimenti',
      'proteine': 'shopping_category_proteine',
      'carboidrati': 'shopping_category_carboidrati',
      'verdure': 'shopping_category_verdura',
      'frutta': 'shopping_category_frutta',
      'grassi': 'shopping_category_condimenti',
      'condimenti': 'shopping_category_condimenti',
      'bevande': 'shopping_category_condimenti',
      'altro': 'shopping_category_condimenti',
    };
    return map[category] || 'shopping_category';
  };

  // Get current week's data
  const currentTrip = weeklyTrips[activeWeek];
  const currentItems = currentTrip?.items ?? [];
  const currentTotals = currentTrip?.totals ?? { items: 0, grams: 0, purchased: 0, estimatedCost: 0 };

  // Group items by category for current week
  const groupedItems = currentItems.reduce((groups, item) => {
    const category = item.category || 'altro';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {} as Record<string, typeof currentItems>);

  // Format week label for tabs
  const formatWeekLabel = (trip: WeeklyShoppingTrip, index: number) => {
    if (trip.startDate && trip.endDate) {
      const start = new Date(trip.startDate);
      const end = new Date(trip.endDate);
      const startStr = start.toLocaleDateString('it-IT', { day: 'numeric' });
      const endStr = end.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
      // Only show month on start if different from end month, otherwise omit
      const startMonth = start.toLocaleDateString('it-IT', { month: 'short' });
      const endMonth = end.toLocaleDateString('it-IT', { month: 'short' });
      const startPart = startMonth === endMonth ? startStr : `${startStr} ${startMonth}`;
      return `${t('shopping.week')} ${index + 1}: ${startPart} - ${endStr}`;
    }
    return `${t('shopping.week')} ${index + 1}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 text-left">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-(--text-h)">{t('shopping_title')}</h2>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <button
            onClick={handleGoToDiet}
            className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) font-medium hover:border-(--accent) hover:text-(--accent) transition text-xs sm:text-sm text-center"
          >
            {t('shopping_go_to_diet', { defaultValue: 'Vai alla dieta' })}
          </button>
          <button
            onClick={openAdd}
            className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition text-xs sm:text-sm text-center"
          >
            {t('shopping_add')}
          </button>
          <button
            onClick={() => {
              resetPurchases();
              setActiveWeek(0);
            }}
            className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-(--code-bg) text-(--text) font-medium hover:bg-(--border) transition border border-(--border) hover:border-(--accent) hover:text-(--accent) text-xs sm:text-sm text-center"
          >
            {t('shopping_reset')}
          </button>
        </div>
      </div>

      {/* Week Indicator - shows current week number */}
      <div className="mb-4 p-3 sm:p-4 rounded-xl bg-(--code-bg) border border-(--border)">
        <p className="text-sm text-(--text-h) font-medium">
          {t('shopping.current_week', { defaultValue: 'Settimana corrente' })}: {activeWeek + 1} {t('shopping.of_total_weeks', { defaultValue: 'di {{total}}', total: weeklyTrips.length })}
        </p>
      </div>

      {/* Week Navigation */}
      {weeklyTrips.length > 1 && (
        <div className="mb-4 flex items-center justify-between gap-2">
          <button
            onClick={prevWeek}
            disabled={activeWeek === 0}
            className="px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) disabled:opacity-50 disabled:cursor-not-allowed hover:bg-(--border) transition"
            aria-label={t('shopping.prev_week', { defaultValue: 'Settimana precedente' })}
          >
            ←
          </button>
          <div className="flex-1 overflow-x-auto">
            <nav className="flex gap-2 justify-center" role="tablist" aria-label={t('shopping.week_navigation')}>
              {weeklyTrips.map((trip, index) => (
                <button
                  key={trip.weekIndex}
                  onClick={() => handleWeekChange(index)}
                  role="tab"
                  aria-selected={index === activeWeek}
                  aria-controls={`week-panel-${index}`}
                  id={`week-tab-${index}`}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    index === activeWeek
                      ? 'bg-(--accent) text-white shadow-lg border-2 border-(--accent)'
                      : 'bg-(--code-bg) text-(--text) hover:bg-(--border) border border-(--border)'
                  }`}
                >
                  {formatWeekLabel(trip, index)}
                </button>
              ))}
            </nav>
          </div>
          <button
            onClick={nextWeek}
            disabled={activeWeek === weeklyTrips.length - 1}
            className="px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) disabled:opacity-50 disabled:cursor-not-allowed hover:bg-(--border) transition"
            aria-label={t('shopping.next_week', { defaultValue: 'Settimana successiva' })}
          >
            →
          </button>
        </div>
      )}

      {/* Totals for current week */}
      <div className="mb-4 p-3 sm:p-4 rounded-xl bg-(--code-bg) border border-(--border)">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-center">
          <div>
            <p className="text-xs sm:text-sm text-(--text)">{t('shopping_total_items')}</p>
            <p className="text-lg sm:text-xl font-bold text-(--text-h)">{currentTotals.items}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-(--text)">{t('shopping_total_grams')}</p>
            <p className="text-lg sm:text-xl font-bold text-(--text-h)">{formatQuantity(currentTotals.grams, 'g')}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-(--text)">{t('shopping_purchased')}</p>
            <p className="text-lg sm:text-xl font-bold text-(--text-h)">{currentTotals.purchased}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-(--text)">{t('shopping.estimated_cost')}</p>
            <p className="text-lg sm:text-xl font-bold text-(--text-h)">{formatCost(currentTotals.estimatedCost)}</p>
          </div>
        </div>
      </div>

      {/* Current week items grouped by category */}
      <div className="space-y-6" role="tabpanel" id={`week-panel-${activeWeek}`} aria-labelledby={`week-tab-${activeWeek}`}>
        {Object.entries(groupedItems).map(([category, categoryItems]) => {
          const catGrams = categoryItems.reduce((sum, it) => sum + it.totalGrams, 0);
          const catCost = categoryItems.reduce((sum, it) => sum + (it.estimatedCost ?? 0), 0);
          const catPurchased = categoryItems.filter(it => it.isPurchased).length;
          return (
          <div key={category} className="p-3 sm:p-4 rounded-xl bg-(--bg) border border-(--border)">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
              <h3 className="text-base sm:text-lg font-semibold text-(--text-h)">
                {getCategoryLabel(category)}
                <InfoPopup infoKey={getCategoryInfoKey(category)} className="ml-1.5 align-middle" />
              </h3>
              <p className="text-xs sm:text-sm text-(--text)">
                {t('shopping.category_summary', {
                  defaultValue: '{{count}} elementi · {{grams}} · {{cost}}',
                  count: categoryItems.length,
                  grams: formatQuantity(catGrams, 'g'),
                  cost: formatCost(catCost),
                })}
                <span className="ml-2 text-(--text-dim)">
                  ({catPurchased}/{categoryItems.length})
                </span>
              </p>
            </div>
            <ul className="space-y-2">
              {categoryItems.map(item => (
                <li
                  key={item.foodId}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-(--code-bg) transition gap-2"
                >
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={item.isPurchased}
                      onChange={() => togglePurchase(item.foodId)}
                      className="w-4 h-4 rounded border-(--border) text-(--accent) focus:ring-(--accent) shrink-0"
                    />
                    <span className={`text-sm text-(--text) truncate ${item.isPurchased ? 'line-through opacity-60' : ''}`}>
                      {item.foodName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span className="text-xs sm:text-sm text-(--text-h) font-medium">
                      {formatQuantity(item.totalGrams, item.unit, item.unitValue)}
                    </span>
                    <span className="text-xs sm:text-sm text-(--text) font-medium">
                      {formatCost(item.estimatedCost)}
                    </span>
                    {isManualItem(item) && (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(item)}
                          aria-label={t('shopping_edit', { defaultValue: 'Modifica' })}
                          className="p-1 sm:p-1.5 rounded-md text-(--text) hover:bg-(--accent) hover:text-white transition"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleRemove(item.foodId)}
                          aria-label={t('shopping_delete', { defaultValue: 'Elimina' })}
                          className="p-1 sm:p-1.5 rounded-md text-(--text) hover:bg-red-500 hover:text-white transition"
                        >
                          🗑️
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
        })}
        
        {currentItems.length === 0 && (
          <div className="text-center py-8 text-(--text-dim)">
            <p>{t('shopping_no_items_week', { defaultValue: 'Nessun articolo per questa settimana' })}</p>
          </div>
        )}
      </div>

      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shopping-form-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-(--bg) border border-(--border) p-4 sm:p-6 shadow-xl mx-0 sm:mx-4">
            <h3
              id="shopping-form-title"
              className="text-xl font-bold text-(--text-h) mb-4"
            >
              {editingItem ? t('shopping_edit_title') : t('shopping_add_title')}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="shopping-name" className="block text-sm font-medium text-(--text) mb-1">
                  {t('shopping_name_label')}
                </label>
                <input
                  id="shopping-name"
                  type="text"
                  value={form.foodName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setForm((prev) => ({ ...prev, foodName: e.target.value }))
                  }
                  placeholder={t('shopping_name_placeholder')}
                  className="w-full px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                  required
                />
              </div>

              <div>
                <label htmlFor="shopping-category" className="block text-sm font-medium text-(--text) mb-1">
                  {t('shopping_category_label')}
                  <InfoPopup infoKey="shopping_category" className="ml-1.5 align-middle" />
                </label>
                <select
                  id="shopping-category"
                  value={form.category}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                >
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {getCategoryLabel(category)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="shopping-quantity" className="block text-sm font-medium text-(--text) mb-1">
                    {t('shopping_quantity_label')}
                    <InfoPopup infoKey="shopping_quantity" className="ml-1.5 align-middle" />
                  </label>
                  <input
                    id="shopping-quantity"
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={form.totalGrams}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setForm((prev) => ({ ...prev, totalGrams: e.target.value }))
                    }
                    placeholder={t('shopping_quantity_placeholder', { defaultValue: '100' })}
                    className="w-full px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="shopping-unit" className="block text-sm font-medium text-(--text) mb-1">
                    {t('shopping_unit_label')}
                  </label>
                  <select
                    id="shopping-unit"
                    value={form.unit}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setForm((prev) => ({ ...prev, unit: e.target.value as FoodUnit }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                  >
                    {UNITS.map((unit) => (
                      <option key={unit} value={unit}>
                        {t(`shopping_unit_${unit}`)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="shopping-cost" className="block text-sm font-medium text-(--text) mb-1">
                  {t('shopping.estimated_cost_label')}
                  <InfoPopup infoKey="shopping_estimated_cost" className="ml-1.5 align-middle" />
                </label>
                <input
                  id="shopping-cost"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.estimatedCost}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setForm((prev) => ({ ...prev, estimatedCost: e.target.value }))
                  }
                  placeholder={t('shopping_cost_placeholder', { defaultValue: '0.00' })}
                  className="w-full px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="flex-1 px-4 py-2 rounded-lg bg-(--code-bg) text-(--text) font-medium hover:bg-(--border) transition border border-(--border)"
                >
                  {t('shopping_cancel')}
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition"
                >
                  {editingItem ? t('shopping_save') : t('shopping_add')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}