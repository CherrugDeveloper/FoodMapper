import { useState, useMemo, useEffect, useCallback } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import { navigateTo } from '../utils/navigation';
import { calculateNutritionalNeeds } from '../utils/nutritionEngine';
import type { UserData, NutritionalResults, HealthCondition, DietGoal, AllergenKey } from '../utils/nutritionEngine';
import { detectMedicationsWithBrands, formatDetectedMedication } from '../utils/medicationWarnings';
import InfoPopup from './InfoPopup';
import MedicationSelector from './MedicationSelector';
import { useToast } from '../hooks/useToast';
import { Toast } from './Toast';
import { useAppContext } from '../context/useAppContext';
import WorkoutSettingsPanel from './workout/WorkoutSettingsPanel';
import { useWorkoutPlan as useWorkoutPlanHook } from '../hooks/useWorkoutPlan';

const DRAFT_STORAGE_KEY = 'foodmapper_calculator_draft';

/**
 * Mostra un warning quando l'utente modifica i dati dopo un calcolo precedente.
 * Questo aiuta a prevenire ricalcoli accidentali non richiesti.
 */

const ALL_CONDITIONS: HealthCondition[] = [
  'celiac',
  'diabetes_type1',
  'diabetes_type2',
  'hypertension',
  'pregnancy',
  'menopause',
  'pcos',
  'hyperthyroidism',
];

const DIABETES_CONDITIONS: HealthCondition[] = ['diabetes_type1', 'diabetes_type2'];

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

const FEMALE_ONLY_CONDITIONS: HealthCondition[] = ['pregnancy', 'menopause', 'pcos'];
const THYROID_CONDITIONS: HealthCondition[] = ['hyperthyroidism', 'hypothyroidism'];

type SyncedActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';

interface NutritionalCalculatorProps {
  onCalculate: (results: NutritionalResults, userData: UserData, burnedCalories?: number) => void;
  initialResults: NutritionalResults | null;
}

export default function NutritionalCalculator({ onCalculate, initialResults }: NutritionalCalculatorProps) {
  const { t, i18n } = useSafeTranslation();

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  const { toasts, showToast, removeToast } = useToast();
  
  // Workout settings integration
  const {
    settings: workoutSettings,
    filter,
    setFilter,
    equipmentOptions,
    handleSettingChange,
    generatePersonalizedPlan,
    generateSuggestedPlan,
    resetPlan,
    weeklyCaloriesBurned,
    isDietEnabled,
    setIsDietEnabled,
    isWorkoutEnabled,
    setIsWorkoutEnabled,
    syncedActivityLevel,
    setSyncedActivityLevel,
  } = useWorkoutPlanHook();

  const [showWorkoutPanel, setShowWorkoutPanel] = useState(false);

  // Carica draft da localStorage se disponibile
  const [formData, setFormData] = useState<UserData>(() => {
    try {
      const draft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (draft) {
        const parsed = JSON.parse(draft) as Partial<UserData>;
        return {
          weightKg: 70,
          heightCm: 175,
          ageYears: 30,
          biologicalSex: 'female',
          activityLevel: 'sedentary',
          ibsType: 'none',
          conditions: [],
          allergens: [],
          medications: '',
          structuredMedications: [],
          bioHacking: false,
          dietGoal: 'maintenance',
          mealCount: 3,
          ...parsed
        };
      }
    } catch {
      // Ignori errori di parsing
    }
    return {
      weightKg: 70,
      heightCm: 175,
      ageYears: 30,
      biologicalSex: 'female',
      activityLevel: 'sedentary',
      ibsType: 'none',
      conditions: [],
      allergens: [],
      medications: '',
      structuredMedications: [],
      bioHacking: false,
      dietGoal: 'maintenance',
      mealCount: 3
    };
  });

  // Sincronizza activityLevel tra formData e workoutSettings
  // Questo garantisce che ci sia un unico punto di input per activityLevel
  useEffect(() => {
    setSyncedActivityLevel(formData.activityLevel as SyncedActivityLevel);
  }, [formData.activityLevel]);

  // Quando workoutSettings cambia, aggiorna formData per mantenere la sincronizzazione
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      activityLevel: syncedActivityLevel,
    }));
  }, [syncedActivityLevel]);

  const handleMealCountChange = (newCount: number) => {
    setFormData(prev => ({ ...prev, mealCount: newCount }));
    showToast(safeT(`diet_meal_count_${newCount}`, { defaultValue: `Pasti ${newCount}` }), getMealCountToastType(newCount));
  };

  const getMealCountToastType = (count: number): 'success' | 'error' | 'info' => {
    if (count === 1 || count === 2) return 'error';
    if (count === 3) return 'info';
    if (count >= 4 && count <= 5) return 'success';
    return 'info';
  };

  // Get hasCalculatedBefore from context
  const { hasCalculatedBefore } = useAppContext();
  
  // Results come from parent context via initialResults prop.
  // The parent (AppContent) manages the source of truth for calcResults.
  const computedResults = useMemo(() => initialResults, [initialResults]);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  
  // Stato per il warning di ricalcolo - mostra avviso quando si modifica dopo un calcolo
  const [showRecalculateWarning, setShowRecalculateWarning] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<UserData | null>(null);
  
  // Verifica se l'utente ha già calcolato e ha modificato i dati
  const hasPreviousResults = computedResults !== null;
  
  // Determine if we should compensate calories based on workout settings
  // Usa weeklyCaloriesBurned calcolato internamente da useWorkoutPlan
  const shouldCompensateCalories = isWorkoutEnabled && workoutSettings.compensateCalories && weeklyCaloriesBurned > 0;

  // Salva draft quando formData cambia (include activityLevel sincronizzato)
  useEffect(() => {
    const dataToSave = {
      ...formData,
      activityLevel: syncedActivityLevel,
    };
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(dataToSave));
  }, [formData, syncedActivityLevel]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let parsedValue: string | number = value;

    if (['weightKg', 'heightCm', 'ageYears'].includes(name)) {
      parsedValue = value === '' ? '' : Number(value);
    }

    setFormData(prev => ({ ...prev, [name]: parsedValue }));
  };

  const handleSexChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const biologicalSex = e.target.value as 'male' | 'female';
    setFormData(prev => ({
      ...prev,
      biologicalSex,
      // Rimuove condizioni femminili-specifiche se si passa a maschio
      conditions: prev.conditions.filter(c => biologicalSex === 'female' || !FEMALE_ONLY_CONDITIONS.includes(c))
    }));
  };

  const toggleCondition = (condition: HealthCondition) => {
    setFormData(prev => {
      const isChecked = prev.conditions.includes(condition);
      let nextConditions = isChecked
        ? prev.conditions.filter(c => c !== condition)
        : [...prev.conditions, condition];

      // Ipertiroidismo e ipotiroidismo sono mutuamente esclusivi
      if (!isChecked && THYROID_CONDITIONS.includes(condition)) {
        const otherThyroid = THYROID_CONDITIONS.find(c => c !== condition);
        if (otherThyroid) {
          nextConditions = nextConditions.filter(c => c !== otherThyroid);
        }
      }

      // Diabete tipo 1 e tipo 2 sono mutuamente esclusivi
      if (!isChecked && DIABETES_CONDITIONS.includes(condition)) {
        const otherDiabetes = DIABETES_CONDITIONS.find(c => c !== condition);
        if (otherDiabetes) {
          nextConditions = nextConditions.filter(c => c !== otherDiabetes);
        }
      }

      return { ...prev, conditions: nextConditions };
    });
  };

  const toggleAllergen = (allergen: AllergenKey) => {
    setFormData(prev => {
      const isChecked = prev.allergens?.includes(allergen) ?? false;
      const nextAllergens = isChecked
        ? (prev.allergens ?? []).filter(a => a !== allergen)
        : [...(prev.allergens ?? []), allergen];
      return { ...prev, allergens: nextAllergens };
    });
  };

  const toggleBioHacking = () => {
    setFormData(prev => ({ ...prev, bioHacking: !prev.bioHacking }));
  };

  const handleDietGoalChange = (goal: DietGoal) => {
    setFormData(prev => ({ ...prev, dietGoal: goal }));
  };

  // Combina formData con le impostazioni workout per il calcolo
  // Questo permette di sincronizzare activityLevel e le calorie bruciate
  const combinedUserData = useMemo(() => ({
    ...formData,
    activityLevel: syncedActivityLevel,
  }), [formData, syncedActivityLevel]);

  // Calcola le calorie bruciate per il workout
  // Se la compensazione è attiva, usa le calorie bruciate calcolate dal piano
  const burnedCaloriesForCalc = shouldCompensateCalories ? weeklyCaloriesBurned : 0;

  // Esegue il calcolo effettivo (usato sia dal submit diretto che dalla conferma del warning)
  // NOTA: Non usiamo startTransition() perché i calcoli nutrizionali sono operazioni sincrone leggere
  // e l'uso di Concurrent Mode causava race condition con i componenti figli che dipendono da hook memoizzati.
  const performCalculation = useCallback((data: UserData) => {
    console.log('[DEBUG CALC] performCalculation called with data:', JSON.stringify(data, null, 2));
    console.log('[DEBUG CALC] burnedCaloriesForCalc:', burnedCaloriesForCalc);
    console.log('[DEBUG CALC] shouldCompensateCalories:', shouldCompensateCalories);
    console.log('[DEBUG CALC] weeklyCaloriesBurned:', weeklyCaloriesBurned);
    try {
      console.log('[DEBUG CALC] Calling calculateNutritionalNeeds');
      // Usa le calorie bruciate calcolate dal piano di allenamento se la compensazione è attiva
      const nutritionalNeeds = calculateNutritionalNeeds(data, burnedCaloriesForCalc);
      console.log('[DEBUG CALC] nutritionalNeeds result:', JSON.stringify(nutritionalNeeds, null, 2));
      onCalculate(nutritionalNeeds, data, burnedCaloriesForCalc);

      // Mostra success banner solo se l'utente ha già calcolato prima (sovrascrittura)
      // Il primo calcolo non mostra il banner per non creare confusione
      if (hasCalculatedBefore) {
        setShowSuccessBanner(true);
        setTimeout(() => setShowSuccessBanner(false), 3000);
      }
    } catch (error) {
      console.error('[DEBUG CALC] Error in calculateNutritionalNeeds:', error);
      console.error('[DEBUG CALC] Error stack:', (error as Error).stack);
      throw error;
    }
  }, [shouldCompensateCalories, weeklyCaloriesBurned, onCalculate, hasCalculatedBefore, burnedCaloriesForCalc]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Se esiste già un piano calcolato, mostra il warning di conferma prima di sovrascrivere
    if (hasPreviousResults) {
      // Crea una copia dei dati con l'activityLevel sincronizzato
      const dataWithWorkout = {
        ...formData,
        activityLevel: syncedActivityLevel,
      };
      setPendingFormData(dataWithWorkout);
      setShowRecalculateWarning(true);
      return;
    }
    performCalculation(combinedUserData);
  };

  const handleConfirmRecalculate = useCallback(() => {
    const data = pendingFormData ?? combinedUserData;
    setShowRecalculateWarning(false);
    setPendingFormData(null);
    performCalculation(data);
  }, [pendingFormData, combinedUserData, performCalculation]);

  const handleCancelRecalculate = useCallback(() => {
    setShowRecalculateWarning(false);
    setPendingFormData(null);
  }, []);

  const handleCopyUserData = useCallback(() => {
    const userDataText = JSON.stringify(formData, null, 2);
    navigator.clipboard.writeText(userDataText).then(() => {
      showToast(safeT('copy_userdata_success', { defaultValue: 'UserData copiato negli appunti!' }), 'success');
    }).catch(() => {
      showToast(safeT('copy_userdata_error', { defaultValue: 'Errore nella copia' }), 'error');
    });
  }, [formData, showToast]);

  const visibleConditions = useMemo(() => {
    return ALL_CONDITIONS.filter(condition => {
      if (FEMALE_ONLY_CONDITIONS.includes(condition)) {
        return formData.biologicalSex === 'female';
      }
      return true;
    });
  }, [formData.biologicalSex]);

  const detectedMedications = useMemo(() => {
    return detectMedicationsWithBrands(formData.medications ?? '');
  }, [formData.medications]);

  const dietGoals: DietGoal[] = ['maintenance', 'deficit', 'surplus'];

  const safeDetectedMedications = detectedMedications ?? [];

  // Memoizza l'array delle opzioni di pasti per evitare errori quando t è undefined
  // (React 19 Concurrent Mode può ri-renderizzare prima che le traduzioni siano pronte)
  // Aggiungiamo i18n alle dipendenze per garantire che le opzioni si aggiornino quando cambia la lingua
  // safeT gestisce già il caso in cui t è undefined, quindi non aggiungere [t] alle dipendenze
  const mealCountOptions = useMemo(() => {
    return [
      { count: 1, label: safeT('diet_meal_count_1_label', { defaultValue: '1 Pasto' }), warning: safeT('diet_meal_count_1_warning', { defaultValue: 'Non consigliato' }), severity: 'critical' as const },
      { count: 2, label: safeT('diet_meal_count_2_label', { defaultValue: '2 Pasti' }), warning: safeT('diet_meal_count_2_warning', { defaultValue: 'Meno saturo' }), severity: 'high' as const },
      { count: 3, label: safeT('diet_meal_count_3_label', { defaultValue: '3 Pasti' }), warning: safeT('diet_meal_count_3_warning', { defaultValue: 'standard' }), severity: 'medium' as const },
      { count: 4, label: safeT('diet_meal_count_4_label', { defaultValue: '4 Pasti' }), recommended: true },
      { count: 5, label: safeT('diet_meal_count_5_label', { defaultValue: '5 Pasti' }), warning: safeT('diet_meal_count_5_warning', { defaultValue: 'Molti pasti' }), severity: 'medium' as const },
      { count: 6, label: safeT('diet_meal_count_6_label', { defaultValue: '6 Pasti' }), warning: safeT('diet_meal_count_6_warning', { defaultValue: 'Molti pasti' }), severity: 'high' as const },
      { count: 7, label: safeT('diet_meal_count_7_label', { defaultValue: '7 Pasti' }), warning: safeT('diet_meal_count_7_warning', { defaultValue: 'Eccessivo' }), severity: 'critical' as const },
    ];
  }, [i18n]);

  return (
      <div data-testid="nutritional-calculator" className="w-full max-w-full mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 text-left">
        {/* Toast Container - renders toasts from useToast hook */}
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
        
        {/* Success Banner */}
        {showSuccessBanner && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
            <div className="px-6 py-3 rounded-xl bg-emerald-500 text-white shadow-2xl flex items-center gap-3">
              <span className="text-xl">✓</span>
              <span className="font-semibold text-sm sm:text-base">{safeT('calc_success', { defaultValue: 'Calcolo completato con successo!' })}</span>
            </div>
          </div>
        )}

        {/* Recalculate Warning Modal */}
        {showRecalculateWarning && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="recalc-warning-title">
            <div className="w-full max-w-md bg-(--bg) border border-(--border) rounded-2xl shadow-2xl p-6 animate-slide-up">
              <h3 id="recalc-warning-title" className="text-lg font-bold text-(--text-h) mb-3">{safeT('calc_recalc_warning_title', { defaultValue: 'Conferma ricalcolo' })}</h3>
              <p className="text-(--text) mb-6 leading-relaxed">{safeT('calc_recalc_warning_text', { defaultValue: 'Sei sicuro di voler ricalcolare i dati?' })}</p>
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={handleCancelRecalculate}
                  className="px-4 py-2 rounded-xl bg-(--code-bg) border border-(--border) text-(--text) font-medium hover:bg-(--accent)/10 hover:border-(--accent) transition-all min-h-11"
                >
                  {safeT('calc_recalc_cancel', { defaultValue: 'Annulla' })}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRecalculate}
                  className="px-4 py-2 rounded-xl bg-(--accent) text-white font-medium hover:opacity-90 active:scale-[0.99] transition-all min-h-11"
                >
                  {safeT('calc_recalc_confirm', { defaultValue: 'Conferma' })}
                </button>
              </div>
            </div>
          </div>
        )}
      
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 lg:gap-10 xl:gap-12 min-w-0">

          {/* COLONNA FORM */}
          <div className="min-w-0 p-4 sm:p-6 md:p-7 rounded-2xl bg-(--bg) border border-(--border) shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-(--text-h) mb-5 md:mb-7">{safeT('calc_title', { defaultValue: 'Calcolatore Nutrizionale' })}</h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Riga 1: Dati Biometrici Numerici - 3 colonne su sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-(--text) min-h-6 mb-1">
                    {safeT('calc_weight', { defaultValue: 'Peso' })}
                    <InfoPopup infoKey="calc_weight" className="shrink-0" />
                  </label>
                  <input
                    type="number"
                    name="weightKg"
                    value={formData.weightKg}
                    onChange={handleChange}
                    className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base"
                    required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-(--text) min-h-6 mb-1">
                    {safeT('calc_height', { defaultValue: 'Altezza' })}
                    <InfoPopup infoKey="calc_height" className="shrink-0" />
                  </label>
                  <input
                    type="number"
                    name="heightCm"
                    value={formData.heightCm}
                    onChange={handleChange}
                    className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base"
                    required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-(--text) min-h-6 mb-1">
                    {safeT('calc_age', { defaultValue: 'Età' })}
                    <InfoPopup infoKey="calc_age" className="shrink-0" />
                  </label>
                  <input
                    type="number"
                    name="ageYears"
                    value={formData.ageYears}
                    onChange={handleChange}
                    className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base"
                    required
                  />
                </div>
              </div>

              {/* Riga 2: Dati Anagrafici e Stile di Vita - 2 colonne su sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-(--text) min-h-6 mb-1">
                    {safeT('calc_sex', { defaultValue: 'Sesso' })}
                    <InfoPopup infoKey="calc_sex" className="shrink-0" />
                  </label>
                  <select
                    name="biologicalSex"
                    value={formData.biologicalSex}
                    onChange={handleSexChange}
                    className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none pr-10"
                  >
                    <option value="female">{safeT('calc_sex_f', { defaultValue: 'Femminile' })}</option>
                    <option value="male">{safeT('calc_sex_m', { defaultValue: 'Maschile' })}</option>
                  </select>
                </div>
              </div>

              {/* Riga 3: Parametro Clinico Primario - Sottotipo IBS - tutta larghezza */}
              <div className="w-full">
                <label className="flex items-center gap-1.5 text-sm font-medium text-(--text) min-h-6 mb-1">
                  {safeT('calc_ibs', { defaultValue: 'IBS' })}
                  <InfoPopup infoKey="calc_ibs" className="shrink-0" />
                </label>
                <select
                  name="ibsType"
                  value={formData.ibsType}
                  onChange={handleChange}
                  className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) focus:outline-none focus:border-(--accent) font-semibold text-(--accent) text-base appearance-none pr-10"
                  disabled={!isDietEnabled}
                >
                  <option value="none">{safeT('calc_ibs_none', { defaultValue: 'Nessuno' })}</option>
                  <option value="unknown">{safeT('calc_ibs_unknown', { defaultValue: 'Sconosciuto' })}</option>
                  <option value="IBS-D">{safeT('calc_ibs_d', { defaultValue: 'IBS-D' })}</option>
                  <option value="IBS-C">{safeT('calc_ibs_c', { defaultValue: 'IBS-C' })}</option>
                  <option value="IBS-M">{safeT('calc_ibs_m', { defaultValue: 'IBS-M' })}</option>
                </select>
                {!isDietEnabled && (
                  <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">Disabilitato: attiva la dieta per modificare</p>
                )}
              </div>

                <div className="w-full">
                  <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
                    {safeT('calc_diet_goal', { defaultValue: 'Obiettivo dietetico' })}
                    <InfoPopup infoKey="diet_goal" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {dietGoals.map(goal => {
                      const isSelected = formData.dietGoal === goal;
                      return (
                        <button
                          type="button"
                          key={goal}
                          onClick={() => handleDietGoalChange(goal)}
                          aria-pressed={isSelected}
                          disabled={!isDietEnabled}
                          className={`px-3 py-3 rounded-xl text-sm font-semibold text-center border transition-all cursor-pointer min-h-11 ${
                            isSelected
                              ? 'bg-(--accent-bg) border-(--accent) text-(--accent)'
                              : !isDietEnabled
                              ? 'bg-(--surface) border-(--border) text-(--text)/50 cursor-not-allowed'
                              : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
                          }`}
                        >
                        {safeT(`calc_diet_goal_${goal}`, { defaultValue: goal.charAt(0).toUpperCase() + goal.slice(1) })}
                      </button>
                      );
                    })}
                  </div>
                  {!isDietEnabled && (
                    <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">Disabilitato: attiva la dieta per modificare</p>
                  )}
                </div>

                <div className="w-full">
                <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
                  {safeT('diet_meal_count', { defaultValue: 'Pasti/giorno' })}
                  <InfoPopup infoKey="diet_meal_count" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
                </label>
                <div className="grid grid-cols-7 sm:grid-cols-7 gap-2">
                  {mealCountOptions.map(item => {
                      const isSelected = (formData.mealCount ?? 3) === item.count;
                      const isRecommended = item.recommended === true;
                      return (
                        <button
                          type="button"
                          key={item.count}
                          onClick={() => handleMealCountChange(item.count)}
                          aria-pressed={isSelected}
                          disabled={!isDietEnabled}
                          className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all border cursor-pointer flex flex-col items-center justify-center text-center min-h-12 relative ${
                            isSelected
                              ? 'bg-(--accent) text-white border-(--accent) shadow-md'
                              : !isDietEnabled
                              ? 'bg-(--surface) border-(--border) text-(--text)/50 cursor-not-allowed'
                              : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
                          }`}
                        >
                          <span className="flex items-center gap-1">{item.label}</span>
                          {item.warning && !isSelected && (
                            <span className={`absolute top-1 right-1 text-[10px] ${item.severity === 'critical' ? 'text-red-500 dark:text-red-400' : item.severity === 'high' ? 'text-orange-500 dark:text-orange-400' : item.severity === 'medium' ? 'text-amber-500 dark:text-amber-400' : 'text-yellow-500 dark:text-yellow-400'}`} title={item.warning}>
                              {item.severity === 'critical' ? '🔴' : item.severity === 'high' ? '🟠' : '🟡'}
                            </span>
                          )}
                          {isRecommended && !isSelected && (
                            <span className="text-[10px] font-medium text-amber-600 dark:text-amber-400 mt-0.5">✨ {safeT('common.recommended', { defaultValue: 'Consigliato' })}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!isDietEnabled && (
                  <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">Disabilitato: attiva la dieta per modificare</p>
                )}

            <div>
              <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
                {safeT('calc_conditions', { defaultValue: 'Condizioni' })}
                <InfoPopup infoKey="calc_conditions" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5 max-w-full">
                {visibleConditions.map(condition => {
                                  const isChecked = formData.conditions.includes(condition);
                                  return (
                                    <button
                                      type="button"
                                      key={condition}
                                      onClick={() => toggleCondition(condition)}
                                      aria-pressed={isChecked}
                                      disabled={!isDietEnabled}
                                      className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all text-center justify-center flex items-center gap-2 border cursor-pointer ${
                                        isChecked
                                          ? 'bg-(--accent-bg) border-(--accent) text-(--accent) font-semibold shadow-xs'
                                          : !isDietEnabled
                                          ? 'bg-(--surface) border-(--border) text-(--text)/50 cursor-not-allowed'
                                          : 'bg-(--surface) border-(--border) text-(--text) hover:border-(--accent)'
                                      }`}
                                   >
                                    <span className="min-w-0">{safeT(`conditions.${condition}`, { defaultValue: condition })}</span>
                                  <span onClick={(e) => { e.stopPropagation(); }} onPointerDown={(e) => { e.stopPropagation(); }} className="inline-flex shrink-0">
                                    <InfoPopup infoKey={`condition_${condition}`} className="shrink-0" buttonClassName={isChecked ? 'bg-(--accent) text-white rounded-full p-0.5' : 'bg-(--accent-bg)/50 text-(--accent) hover:bg-(--accent-bg) rounded-full p-0.5'} />
                                  </span>
                                </button>
                                )}
                              )}
            </div>
          </div>

          {!isDietEnabled && (
            <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">Disabilitato: attiva la dieta per modificare</p>
          )}

          <div>
            <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
              {safeT('calc_allergens_title', { defaultValue: 'Allergeni' })}
              <InfoPopup infoKey="calc_allergens_title" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 max-w-full">
              {ALLERGENS.map(allergen => {
                const isChecked = formData.allergens?.includes(allergen) ?? false;
                return (
                  <button
                    type="button"
                    key={allergen}
                    onClick={() => toggleAllergen(allergen)}
                    aria-pressed={isChecked}
                    disabled={!isDietEnabled}
                    className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all text-center justify-center flex items-center gap-2 border cursor-pointer min-h-11 ${
                      isChecked
                        ? 'bg-(--accent-bg) border-(--accent) text-(--accent) font-semibold shadow-lg hover:bg-(--accent-bg) ring-2 ring-(--accent)/50'
                        : !isDietEnabled
                        ? 'bg-(--surface) border-2 border-(--border) text-(--text)/50 cursor-not-allowed'
                        : 'bg-(--surface) border-2 border-(--border) text-(--text-h) hover:border-(--accent) hover:bg-(--accent-bg)/20 dark:hover:bg-(--accent-bg)/10 focus:ring-2 focus:ring-(--accent)/50 focus:border-(--accent)'
                    }`}
                  >
                    <span className="min-w-0">{safeT(`allergens.${allergen}`, { defaultValue: allergen.charAt(0).toUpperCase() + allergen.slice(1) })}</span>
                    <span onClick={(e) => { e.stopPropagation(); }} onPointerDown={(e) => { e.stopPropagation(); }} className="inline-flex shrink-0">
                      <InfoPopup infoKey={`allergen_${allergen}`} className="shrink-0" buttonClassName={isChecked ? 'bg-(--accent) text-white rounded-full p-0.5' : 'bg-(--accent-bg)/50 text-(--accent) hover:bg-(--accent-bg) rounded-full p-0.5'} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {!isDietEnabled && (
            <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">Disabilitato: attiva la dieta per modificare</p>
          )}

        {/* Workout Settings Panel - Posizionato prima MedicationSelector */}
        <div className="mb-4">
            <WorkoutSettingsPanel
              settings={workoutSettings}
              filter={filter}
              equipmentOptions={equipmentOptions}
              onFilterChange={setFilter}
              onSettingChange={handleSettingChange}
              onGeneratePersonalized={generatePersonalizedPlan}
              onGenerateSuggested={generateSuggestedPlan}
              onReset={resetPlan}
              activityLevel={syncedActivityLevel}
              onActivityLevelChange={setSyncedActivityLevel}
              isDietEnabled={isDietEnabled}
              onDietEnabledChange={setIsDietEnabled}
              isWorkoutEnabled={isWorkoutEnabled}
              onWorkoutEnabledChange={setIsWorkoutEnabled}
            />
        </div>

        <div>
          <MedicationSelector
            formData={formData}
            onChange={(partialData) => setFormData(prev => ({ ...prev, ...partialData }))}
          />
        </div>

        <div>
                      <button
                        type="button"
                        onClick={toggleBioHacking}
                        aria-pressed={formData.bioHacking}
                        className={`w-full px-3 py-3 rounded-xl text-sm font-semibold text-left border transition-all cursor-pointer flex items-center gap-2 min-h-11 ${
                          formData.bioHacking
                            ? 'bg-purple-500/10 border-purple-500 text-purple-600 dark:text-purple-300'
                            : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
                        }`}
                        >
                          <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 ${
                            formData.bioHacking ? 'bg-purple-500 border-purple-500 text-white' : 'border-(--border)'
                          }`}>
                            {formData.bioHacking && '✓'}
                          </span>
                          <span className="flex items-center gap-2 min-w-0 flex-1">
                            <span className="truncate min-w-0">{safeT('calc_bio_hacking', { defaultValue: 'Biohacking' })}</span>
                            <span onClick={(e) => { e.stopPropagation(); }} onPointerDown={(e) => { e.stopPropagation(); }} className="inline-flex shrink-0">
                              <InfoPopup infoKey="bio_hacking" className="shrink-0" />
                            </span>
                          </span>
                        </button>
                        </div>

          <button
          type="submit"
          className="w-full mt-2 py-3.5 sm:py-3 px-4 font-semibold rounded-xl text-white bg-(--accent) hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer shadow-md text-center text-base min-h-11"
          disabled={!isDietEnabled}
        >
          {safeT('calc_btn', { defaultValue: 'Calcola' })}
        </button>
        <button
          type="button"
          id="copy-userdata-btn"
          onClick={handleCopyUserData}
          className="w-full mt-2 py-3.5 sm:py-3 px-4 font-semibold rounded-xl text-(--text) bg-(--code-bg) border border-(--border) hover:bg-(--accent)/10 transition-all cursor-pointer text-sm sm:text-sm"
          aria-label={safeT('copy_userdata', { defaultValue: 'Copia UserData' })}
        >
          📋 {safeT('copy_userdata', { defaultValue: 'Copia UserData' })}
          </button>
        </form>
      </div>

      {/* COLONNA RISULTATI */}
      <div className="min-w-0 p-4 sm:p-6 md:p-7 rounded-2xl bg-(--bg) border border-(--border) shadow-sm">

        {/* Banner condizioni attive */}
        {formData.conditions?.length > 0 && (
          <div className="mb-4 p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 shrink-0">
            <h4 className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-2">📋 {safeT('calc_conditions_active_title', { defaultValue: 'Condizioni attive' })}</h4>
            <ul className="space-y-1.5">
              {formData.conditions.map(condition => (
                <li key={condition} className="text-sm text-(--text) leading-relaxed">
                  <strong className="text-(--text-h)">{safeT(`conditions.${condition}`, { defaultValue: condition })}:</strong>{' '}
                  {safeT(`conditions.${condition}_effect`, { defaultValue: '' })}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Banner FODMAP/Lattosio permanente */}
        <div className="mb-4 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 shrink-0">
          <h4 className="text-sm font-bold text-amber-700 dark:text-amber-300 mb-2">{safeT('fodmap_lactose_banner_title', { defaultValue: 'FODMAP/Lattosio' })}</h4>
          <p className="text-sm text-(--text) leading-relaxed">{safeT('fodmap_lactose_banner_text', { defaultValue: 'Considera i limiti FODMAP e lattulosi nella tua dieta' })}</p>
        </div>


        <div>
          <h2 className="text-lg sm:text-xl font-bold text-(--text-h) mb-5 md:mb-7">{safeT('report_title', { defaultValue: 'Risultati' })}</h2>

          {computedResults ? (
            <div className="space-y-4 sm:space-y-5 animate-fade-in">
              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center items-stretch">
                <div className="p-3 sm:p-4 rounded-xl bg-(--code-bg) border border-(--border) min-w-0 flex flex-col justify-center items-center">
                  <span className="block text-[10px] sm:text-xs uppercase text-(--text) max-w-full">{safeT('report_proteins', { defaultValue: 'Proteine' })}</span>
                  <strong className="text-base sm:text-xl text-(--text-h) wrap-break-word">{computedResults.proteins}g</strong>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-(--code-bg) border border-(--border) min-w-0 flex flex-col justify-center items-center">
                  <span className="block text-[10px] sm:text-xs uppercase text-(--text) max-w-full">{safeT('report_fats', { defaultValue: 'Grassi' })}</span>
                  <strong className="text-base sm:text-xl text-(--text-h) wrap-break-word">{computedResults.fats}g</strong>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-(--code-bg) border border-(--border) min-w-0 flex flex-col justify-center items-center">
                  <span className="block text-[10px] sm:text-xs uppercase text-(--text) max-w-full">{safeT('report_carbs_short', { defaultValue: 'Carboidrati' })}</span>
                  <strong className="text-base sm:text-xl text-(--text-h) wrap-break-word">{computedResults.carbs}g</strong>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-(--code-bg) border border-(--border) space-y-3">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-sm sm:text-base font-medium text-(--text)">🎯 {safeT('report_fiber_target', { defaultValue: 'Fibra giornaliera' })}</span>
                  <strong className="text-base sm:text-lg text-(--text-h)">{computedResults.fiber} {safeT('report_g_day', { defaultValue: 'g' })}</strong>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-sm sm:text-base font-medium text-(--text)">💧 {safeT('report_water_min', { defaultValue: 'Acqua' })}</span>
                  <strong className="text-base sm:text-lg text-(--text-h)">{computedResults.waterLiters} {safeT('report_liters', { defaultValue: 'L' })}</strong>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-purple-500/5 border border-purple-500/20">
                <h4 className="text-sm font-bold text-purple-600 dark:text-purple-300 mb-2">🧬 {safeT('calc_bio_hacking_active', { defaultValue: 'Biohacking attivo' })}</h4>
                <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-(--text)">
                  <li className="wrap-break-word">{safeT('bio_hacking_effect.protein', { defaultValue: 'Aumento proteine' })}</li>
                  <li className="wrap-break-word">{safeT('bio_hacking_effect.meal_window', { defaultValue: 'Finestra pasti' })}</li>
                  <li className="wrap-break-word">{safeT('bio_hacking_effect.micros', { defaultValue: 'Micronutrienti' })}</li>
                </ul>
              </div>

              {safeDetectedMedications.length > 0 && safeDetectedMedications.some(m => m.key !== 'other') && (
                <div className="p-5 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <h4 className="text-sm font-bold text-blue-700 dark:text-blue-300 mb-2">💊 {safeT('calc_medications_warnings_title', { defaultValue: 'Avvertenze medicationi' })}</h4>
                  <ul className="list-disc pl-5 space-y-1.5">
                    {safeDetectedMedications.filter(m => m.key !== 'other').map(med => (
                      <li key={med.key} className="text-xs md:text-sm text-(--text) leading-relaxed wrap-break-word">
                        <strong className="text-(--text-h)">{formatDetectedMedication(med, key => safeT(key, { defaultValue: key }))}:</strong>{' '}
                        {safeT(`medications.${med.key}_warning`, { defaultValue: '' })}
                      </li>
                    ))}
                  </ul>
                </div>
              )}


              {/* Scientific Safe Caffeine Limit & Equivalent Counter */}
              {(() => {
                const conditions = formData.conditions ?? [];
                const isSensitive = conditions.includes('hypertension') || conditions.includes('pregnancy');
                const weightMg = Math.round((formData.weightKg || 70) * (isSensitive ? 2.5 : 3.5));
                const safeCaffeineMg = Math.min(isSensitive ? 200 : 400, Math.max(50, weightMg));
                const espressoCups = Math.round(safeCaffeineMg / 80);
                const teaCups = Math.round(safeCaffeineMg / 30);
                const darkChocolateGrams = Math.round((safeCaffeineMg / 80) * 100);
                const darkChocolateBars = Math.max(1, Math.round(darkChocolateGrams / 100));
                const currentLang = i18n?.language ?? 'en';
                const groupText = isSensitive
                  ? (conditions.includes('pregnancy')
                      ? (currentLang === 'it' ? 'donne in gravidanza' : 'pregnant individuals')
                      : (currentLang === 'it' ? 'soggetti ipertesi' : 'hypertensive individuals'))
                  : (currentLang === 'it' ? 'adulti sani' : 'healthy adults');
                return (
                  <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-3">
                    <h4 className="text-sm font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                      ☕ {safeT('caffeine_scientific_title', { defaultValue: 'Limite caffè scientifico' })}
                    </h4>
                    <div className="space-y-2 text-xs sm:text-sm text-(--text) leading-relaxed">
                      <p>
                        {safeT('caffeine_plain_explanation', {
                          mg: safeCaffeineMg,
                          group: groupText,
                          defaultValue: `${groupText} possono consumare al massimo ${safeCaffeineMg}mg di caffea` })}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-amber-500/25 text-center">
                      <div className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border)">
                        <span className="block text-[10px] sm:text-xs text-(--text) uppercase font-semibold">☕ {safeT('caffeine_espresso', { defaultValue: 'Espresso' })}</span>
                        <strong className="text-sm sm:text:base text-(--text-h)">~{espressoCups}</strong>
                        <span className="block text-[10px] text-(--text)">({safeT('unit_cups', { defaultValue: 'tazzine' })})</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border)">
                        <span className="block text-[10px] sm:text-xs text-(--text) uppercase font-semibold">🍵 {safeT('caffeine_tea', { defaultValue: 'Tè' })}</span>
                        <strong className="text-sm sm:text:base text-(--text-h)">~{teaCups}</strong>
                        <span className="block text-[10px] text-(--text)">({safeT('unit_cups', { defaultValue: 'tazze' })})</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border)">
                        <span className="block text-[10px] sm:text-xs text-(--text) uppercase font-semibold">🍫 {safeT('caffeine_chocolate', { defaultValue: 'Cioccolato 70%' })}</span>
                        <strong className="text-sm sm:text:base text-(--text-h)">~{darkChocolateBars}</strong>
                        <span className="block text-[10px] text-(--text)">({safeT('unit_chocolate_bars', { defaultValue: 'tavolette da 100g' })})</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <p className="text-sm text-(--text) italic mt-3 text-center shrink-0">
                {safeT('report_energy_note', { kcal: computedResults.estimatedTotalEnergyKcal, defaultValue: `Fascicolazione energetica stimata: ${computedResults.estimatedTotalEnergyKcal} kcal` })}
              </p>

              {computedResults.targetCaloriesKcal !== computedResults.estimatedTotalEnergyKcal && (
                <p className="text-sm text-(--accent) font-medium italic text-center shrink-0">
                  {safeT('report_target_calories_note', { kcal: computedResults.targetCaloriesKcal, defaultValue: `Obiettivo: ${computedResults.targetCaloriesKcal} kcal` })}
                </p>
              )}


              <div className="pt-4 border-t border-(--border) flex flex-col sm:flex-row gap-3 mt-auto">
                <button
                  type="button"
                  onClick={() => navigateTo('/diet')}
                  className="flex-1 px-4 py-3 rounded-xl bg-(--accent) text-white font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer text-center min-h-11"
                  disabled={!isDietEnabled}
                >
                  {safeT('calc_go_to_diet', { defaultValue: 'Vai al Diario' })}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/workout')}
                  className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer text-center min-h-11 ${
                    isWorkoutEnabled
                      ? 'bg-(--code-bg) border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent)'
                      : 'bg-(--code-bg)/50 border border-(--border) text-(--text)/50 cursor-not-allowed'
                  }`}
                  disabled={!isWorkoutEnabled}
                >
                  {safeT('calc_go_to_workout', { defaultValue: 'Vai allAllenamento' })}
                </button>
              </div>

              {/* Workout Settings Panel - Expanded */}
              {showWorkoutPanel && isWorkoutEnabled && (
                <div className="mt-6 p-4 rounded-xl border border-(--border) bg-(--code-bg) animate-slide-down">
                  <button
                  onClick={() => setShowWorkoutPanel(false)}
                  className="mb-3 w-full sm:w-auto px-4 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) font-medium hover:border-(--accent) hover:text-(--accent) transition flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94 1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {safeT('workout_hide_settings', { defaultValue: 'Nascondi impostazioni' })}
                  </button>
                  <WorkoutSettingsPanel
                    settings={workoutSettings}
                    filter={filter}
                    equipmentOptions={equipmentOptions}
                    onFilterChange={setFilter}
                    onSettingChange={handleSettingChange}
                    onGeneratePersonalized={generatePersonalizedPlan}
                    onGenerateSuggested={generateSuggestedPlan}
                    onReset={resetPlan}
                    activityLevel={syncedActivityLevel}
                    onActivityLevelChange={setSyncedActivityLevel}
                    isDietEnabled={isDietEnabled}
                    onDietEnabledChange={setIsDietEnabled}
                    isWorkoutEnabled={isWorkoutEnabled}
                    onWorkoutEnabledChange={setIsWorkoutEnabled}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="min-h-40 sm:h-45 flex items-center justify-center border border-dashed border-(--border) rounded-xl text-(--text) italic text-center p-4 sm:p-5 text-sm sm:text-base">
              {safeT('report_placeholder', { defaultValue: 'Inserisci i dati per vedere i risultati' })}
            </div>
          )}
        </div>
        </div>

        {/* Workout Settings Panel Toggle Button */}
        {computedResults && isWorkoutEnabled && (
          <div className="mt-4 flex justify-center">
            <button
              onClick={() => setShowWorkoutPanel(!showWorkoutPanel)}
              className="px-4 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition flex items-center gap-2"
            >
              {showWorkoutPanel ? safeT('workout_hide_settings', { defaultValue: 'Nascondi impostazioni' }) : safeT('workout_show_settings', { defaultValue: 'Mostra impostazioni' })}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}