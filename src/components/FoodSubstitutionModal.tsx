import { useState, useCallback } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import type { AvoidedFood } from '../types/foodSubstitution';
import { FOODS_DATABASE } from '../utils/foodsData';

// Inline SVG icon to avoid external dependency
const XMarkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

interface FoodSubstitutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  mealFoods: Array<{
    foodId: string;
    foodName: string;
    grams: number;
  }>;
  onRemoveAvoided: (foodId: string) => void;
  avoidedFoodIds: Set<string>;
}

export function FoodSubstitutionModal({
  isOpen,
  onClose,
  mealFoods,
  onRemoveAvoided,
  avoidedFoodIds,
}: FoodSubstitutionModalProps) {
  const { t } = useSafeTranslation();
  const [showSubstituteFor, setShowSubstituteFor] = useState<string | null>(null);
  
  // Modal state for avoiding foods
  const [avoidReason, setAvoidReason] = useState<'disliked' | 'unavailable' | 'allergy'>('disliked');
  const [avoidDuration, setAvoidDuration] = useState<'temporary' | 'permanent'>('temporary');
  const [avoidScope, setAvoidScope] = useState<'meal' | 'day' | 'all'>('meal');

  const handleAddAvoidedFood = useCallback(() => {
    if (!showSubstituteFor) return;
    
    const food = FOODS_DATABASE.find(f => f.id === showSubstituteFor);
    if (!food) return;

    const avoidedFood: AvoidedFood = {
      foodId: showSubstituteFor,
      reason: avoidReason,
      duration: avoidDuration,
      appliedTo: avoidScope,
      createdAt: new Date(),
      expiresAt: avoidDuration === 'temporary' ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) : undefined,
    };

    // Persist the avoided food to localStorage
    try {
      const stored = localStorage.getItem('foodmapper_sub AvoidedFoods');
     // eslint-disable-next-line @typescript-eslint/no-explicit-any
     const existing: AvoidedFood[] = stored ? JSON.parse(stored).map((af: any) => ({
        ...af,
        createdAt: new Date(af.createdAt),
        expiresAt: af.expiresAt ? new Date(af.expiresAt) : undefined,
      })) : [];
      const updated = [...existing, avoidedFood];
      localStorage.setItem('foodmapper_sub AvoidedFoods', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    onRemoveAvoided(showSubstituteFor);
    setShowSubstituteFor(null);
    onClose();
  }, [showSubstituteFor, avoidReason, avoidDuration, avoidScope, onRemoveAvoided, onClose]);

  const handleClose = useCallback(() => {
    setShowSubstituteFor(null);
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 pointer-events-none">
      <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg max-w-md w-full mx-4 pointer-events-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            {t('substitution_modal_title', 'Gestisci sostituzioni')}
          </h3>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <XMarkIcon />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {showSubstituteFor ? (
            // Detail view for a food
            <>
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                  {t('substitution_choose_action', 'Scegli un\'azione')}
                </h4>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setShowSubstituteFor(null);
                    }}
                    className="w-full text-left px-3 py-2 rounded-md border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800"
                  >
                    {t('substitution_use_as_is', 'Usa come è')}
                  </button>
                  <button
                    onClick={() => {
                      // Show substitution suggestions
                    }}
                    className="w-full text-left px-3 py-2 rounded-md border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800"
                  >
                    {t('substitution_find_alternative', 'Trova alternativa')}
                  </button>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-slate-700 pt-4">
                <h4 className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-3">
                  {t('substitution_prevent_unwanted', 'Evita alimenti indesiderati')}
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">
                      {t('substitution_motivo', 'Motivo')}
                    </label>
                    <select
                      value={avoidReason}
                      onChange={(e) => setAvoidReason(e.target.value as any /* eslint-disable-line @typescript-eslint/no-explicit-any */)}
                      className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800"
                    >
                      <option value="disliked">{t('substitution_reason_disliked', 'Non mi piace')}</option>
                      <option value="unavailable">{t('substitution_reason_unavailable', 'Non disponibile')}</option>
                      <option value="allergy">{t('substitution_reason_allergy', 'Allergia')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">
                      {t('substitution_duration', 'Durata')}
                    </label>
                    <select
                      value={avoidDuration}
                      onChange={(e) => setAvoidDuration(e.target.value as any /* eslint-disable-line @typescript-eslint/no-explicit-any */)}
                      className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800"
                    >
                      <option value="temporary">{t('substitution_temp_duration', 'Temporanea (30 giorni)')}</option>
                      <option value="permanent">{t('substitution_perm_duration', 'Permanente')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-slate-400 mb-1">
                      {t('substitution_scope', 'Ambito')}
                    </label>
                    <select
                      value={avoidScope}
                      onChange={(e) => setAvoidScope(e.target.value as any /* eslint-disable-line @typescript-eslint/no-explicit-any */)}
                      className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800"
                    >
                      <option value="meal">{t('substitution_scope_meal', 'Solo questo pasto')}</option>
                      <option value="day">{t('substitution_scope_day', 'Tutto il giorno')}</option>
                      <option value="all">{t('substitution_scope_all', 'Sempre')}</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-2">
                <button
                  onClick={handleAddAvoidedFood}
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  {t('substitution_add_avoided', 'Aggiungi alla lista evitata')}
                </button>
              </div>
            </>
          ) : (
            // List of meal foods that are avoided
            <>
              <h4 className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-3">
                {t('substitution_avoided_in_meal', 'Alimenti evitati nel pasto')}
              </h4>
              {mealFoods.filter(f => avoidedFoodIds.has(f.foodId)).map((food) => (
                <div key={food.foodId} className="flex items-center justify-between p-2 rounded-md bg-gray-50 dark:bg-slate-800 mb-2">
                  <span className="text-sm text-gray-700 dark:text-slate-300">{food.foodName}</span>
                  <button
                    onClick={() => onRemoveAvoided(food.foodId)}
                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                  >
                    <XMarkIcon />
                  </button>
                </div>
              ))}
              {mealFoods.filter(f => avoidedFoodIds.has(f.foodId)).length === 0 && (
                <p className="text-xs text-gray-500 dark:text-slate-500">
                  {t('substitution_no_avoided', 'Nessun alimento evitato')}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}