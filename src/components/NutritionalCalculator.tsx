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
import DietSettingsPanel from './shared/DietSettingsPanel';
import { EnableToggle } from './shared/EnableToggle';
import { SettingSelect } from './workout/SettingSelect';
import { useWorkoutPlan as useWorkoutPlanHook } from '../hooks/useWorkoutPlan';
import type { EquipmentFilter } from '../utils/workoutData';

const DRAFT_STORAGE_KEY = 'foodmapper_calculator_draft';

/**
 * Mostra un warning quando l'utente modifica i dati dopo un calcolo precedente.
 * Questo aiuta a prevenire ricalcoli accidentali non richiesti.
 */

const FEMALE_ONLY_CONDITIONS: HealthCondition[] = ['pregnancy', 'menopause', 'pcos'];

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
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { setUserData, isDietEnabled, setDietEnabled, isWorkoutEnabled, setWorkoutEnabled, isMedicationEnabled, setMedicationEnabled } = useAppContext();
  
  // Activity level options (moved from DietSettingsPanel)
  const activityLevelOptions = [
    { value: 'sedentary', label: 'workout_activity_sedentary' },
    { value: 'lightly_active', label: 'workout_activity_light' },
    { value: 'moderately_active', label: 'workout_activity_moderate' },
    { value: 'very_active', label: 'workout_activity_very' },
  ];

  // Workout settings integration (from useWorkoutPlan for workout generation)
  // Solo le funzioni necessarie sono estratte - i valori sono letti direttamente da AppContext e formData
  const {
    filter,
    setFilter,
    equipmentOptions,
    computePersonalizedPlan,
    weeklyCaloriesBurned,
  } = useWorkoutPlanHook();

  // Carica draft da localStorage se disponibile
  // Solo i campi obbligatori vengono inizializzati con valori di default
  // equipment, preferences e focusAreas NON hanno valori di default per consentire la validazione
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
          // I valori workout non hanno default: l'utente deve selezionarli
          // workoutGoal, workoutDaysPerWeek, workoutSessionDurationMin, workoutIntensity, workoutCompensateCalories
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
      mealCount: 3,
      // I valori workout non hanno default: l'utente deve selezionarli
      // workoutGoal, workoutDaysPerWeek, workoutSessionDurationMin, workoutIntensity, workoutCompensateCalories
    };
  });

  // Gestore per modifiche alle impostazioni workout
  // Aggiorna direttamente formData (Single Source of Truth)
  const handleWorkoutSettingsChange = <K extends keyof UserData>(key: K, value: UserData[K]) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Gestore per il filtro attrezzatura: mantiene sincronizzato il filtro
  // di useWorkoutPlan con lo stato formData (incluso nel backup UserData)
  // Nota: 'all' viene convertito in array vuoto nel formData (retrocompatibilità storage)
  const handleFilterChange = (newFilter: EquipmentFilter) => {
    setFilter(newFilter);
    if (newFilter === 'all') {
      setFormData(prev => ({ ...prev, workoutEquipment: [] }));
    } else {
      setFormData(prev => ({ ...prev, workoutEquipment: newFilter }));
    }
  };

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

  // Informazioni dinamiche per il modal di avviso sovrascrittura
  // Mostra all'utente ESATTAMENTE cosa verrà sovrascritto dal ricalcolo,
  // così può decidire con cognizione di causa prima di confermare.
  const recalcWarningDetails = useMemo(() => {
    const details: { key: string; params?: Record<string, unknown> }[] = [];

    // 1. Calorie target e macro (sempre ricalcolati)
    details.push({ key: 'calc_recalc_warning_changes_calories' });

    // 2. Piano alimentare (solo se la dieta è abilitata)
    if (isDietEnabled) {
      details.push({ key: 'calc_recalc_warning_changes_diet' });
    }

    // 3. Piano di allenamento (solo se il workout è abilitato)
    if (isWorkoutEnabled) {
      details.push({
        key: 'calc_recalc_warning_changes_workout',
        params: {
          days: formData.workoutDaysPerWeek ?? 3,
          duration: formData.workoutSessionDurationMin ?? 30,
          intensity: formData.workoutIntensity ?? 'moderate',
        },
      });
    }

    return details;
  }, [isDietEnabled, isWorkoutEnabled, formData.workoutDaysPerWeek, formData.workoutSessionDurationMin, formData.workoutIntensity]);

  // Stato di validazione per il workout (preferences/focus areas/equipment)
  // Inizialmente valido perché l'utente non ha ancora interagito
  // Il componente figlio aggiornerà questo valore dopo l'interazione
  const [isWorkoutValid, setIsWorkoutValid] = useState(true);
  
  // Determine if we should compensate calories based on workout settings
  // Usa weeklyCaloriesBurned calcolato internamente da useWorkoutPlan
  const shouldCompensateCalories = isWorkoutEnabled && formData.workoutCompensateCalories && weeklyCaloriesBurned > 0;

  // Salva draft quando formData cambia
  useEffect(() => {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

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

  const handleConditionToggle = (nextConditions: readonly string[]) => {
    setFormData(prev => ({ ...prev, conditions: nextConditions as HealthCondition[] }));
  };

  const handleAllergenToggle = (nextAllergens: readonly string[]) => {
    setFormData(prev => ({ ...prev, allergens: nextAllergens as AllergenKey[] }));
  };

  const toggleBioHacking = () => {
    setFormData(prev => ({ ...prev, bioHacking: !prev.bioHacking }));
  };

  const handleDietGoalChange = (goal: DietGoal) => {
    setFormData(prev => ({ ...prev, dietGoal: goal }));
  };

  // Calcola le calorie bruciate per il workout
  // Se la compensazione è attiva, usa le calorie bruciate calcolate dal piano
  const burnedCaloriesForCalc = shouldCompensateCalories ? weeklyCaloriesBurned : 0;

  // Esegue il calcolo effettivo (usato sia dal submit diretto che dalla conferma del warning)
  // NOTA: non usiamo startTransition() perché i calcoli nutrizionali sono operazioni sincrone leggere
  // e l'uso di Concurrent Mode causava race condition con i componenti figli che dipendono da hook memoizzati.
  //
  // UNIFICAZIONE: il tasto "calcola requisiti strutturali" rigenera anche il piano di
  // allenamento personalizzato (se il workout è abilitato) così che le calorie bruciate
  // usate nel calcolo siano sempre allineate alle spunte correnti, senza bisogno dei
  // 3 bottoni separati nel pannello impostazioni.
  const performCalculation = useCallback((data: UserData) => {
    // Rigenera il piano workout personalizzato se il workout è abilitato
    let freshBurnedCalories = burnedCaloriesForCalc;
    if (isWorkoutEnabled) {
      const computed = computePersonalizedPlan();
      if (computed) {
        freshBurnedCalories = shouldCompensateCalories ? computed.weeklyCaloriesBurned : 0;
      }
    }

    console.log('[DEBUG CALC] performCalculation called with data:', JSON.stringify(data, null, 2));
    console.log('[DEBUG CALC] burnedCaloriesForCalc:', freshBurnedCalories);
    console.log('[DEBUG CALC] shouldCompensateCalories:', shouldCompensateCalories);
    console.log('[DEBUG CALC] weeklyCaloriesBurned:', weeklyCaloriesBurned);
    try {
      console.log('[DEBUG CALC] Calling calculateNutritionalNeeds');
      // Usa le calorie bruciate calcolate dal piano di allenamento se la compensazione è attiva
      const nutritionalNeeds = calculateNutritionalNeeds(data, freshBurnedCalories);
      console.log('[DEBUG CALC] nutritionalNeeds result:', JSON.stringify(nutritionalNeeds, null, 2));
      onCalculate(nutritionalNeeds, data, freshBurnedCalories);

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
  }, [shouldCompensateCalories, weeklyCaloriesBurned, onCalculate, hasCalculatedBefore, burnedCaloriesForCalc, isWorkoutEnabled, computePersonalizedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Se esiste già un piano calcolato, mostra il warning di conferma prima di sovrascrivere
    if (hasPreviousResults) {
      setPendingFormData(formData);
      setShowRecalculateWarning(true);
      return;
    }
    performCalculation(formData);
  };

  const handleConfirmRecalculate = useCallback(() => {
    const data = pendingFormData ?? formData;
    setShowRecalculateWarning(false);
    setPendingFormData(null);
    performCalculation(data);
  }, [pendingFormData, formData, performCalculation]);

  const handleCancelRecalculate = useCallback(() => {
    setShowRecalculateWarning(false);
    setPendingFormData(null);
  }, []);

  const handleCopyUserData = useCallback(() => {
    // JSON.stringify omette le chiavi con valore undefined: il replacer le
    // converte in null così che il backup contenga SEMPRE tutti i campi
    // (inclusi i workout setting opzionali mai toccati dall'utente)
    const userDataText = JSON.stringify(
      formData,
      (_key: string, value: unknown) => (value === undefined ? null : value),
      2
    );

    // Copia di fallback per contesti non sicuri (http) o API clipboard assente
    const legacyCopy = () => {
      const textarea = document.createElement('textarea');
      textarea.value = userDataText;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        if (!document.execCommand('copy')) throw new Error('execCommand failed');
        showToast(safeT('copy_userdata_success', { defaultValue: 'UserData copiato negli appunti!' }), 'success');
      } catch {
        showToast(safeT('copy_userdata_error', { defaultValue: 'Errore nella copia' }), 'error');
      } finally {
        document.body.removeChild(textarea);
      }
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(userDataText)
        .then(() => showToast(safeT('copy_userdata_success', { defaultValue: 'UserData copiato negli appunti!' }), 'success'))
        .catch(legacyCopy);
    } else {
      legacyCopy();
    }
  }, [formData, showToast]);

  const detectedMedications = useMemo(() => {
    return detectMedicationsWithBrands(formData.medications ?? '');
  }, [formData.medications]);

  const safeDetectedMedications = detectedMedications ?? [];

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
              
              {/* Sezione dettagli cambiamenti */}
              {recalcWarningDetails.length > 0 && (
                <div className="mb-5 p-4 bg-(--code-bg) rounded-xl border border-(--border)">
                  <h4 className="text-sm font-semibold text-(--text-h) mb-3">{safeT('calc_recalc_warning_changes_title', { defaultValue: 'Cosa verrà sovrascritto:' })}</h4>
                  <ul className="space-y-2">
                    {recalcWarningDetails.map((detail, index) => {
                      const params = detail.params || {};
                      
                      // Calcola il testo in base alla chiave del dettaglio
                      const getText = (): string => {
                        if (detail.key === 'calc_recalc_warning_changes_calories') {
                          return safeT('calc_recalc_warning_changes_calories', { defaultValue: 'Calorie target e macro: ricalcolati in base ai nuovi dati biometrici' });
                        } else if (detail.key === 'calc_recalc_warning_changes_diet') {
                          return safeT('calc_recalc_warning_changes_diet', { defaultValue: 'Piano alimentare: rigenerato con le nuove calorie target' });
                        } else if (detail.key === 'calc_recalc_warning_changes_workout') {
                          return safeT('calc_recalc_warning_changes_workout', {
                            days: params.days,
                            duration: params.duration,
                            intensity: params.intensity,
                            defaultValue: `Piano di allenamento: rigenerato con ${params.days} giorni, ${params.duration} min, intensità ${params.intensity}`
                          });
                        }
                        return detail.key;
                      };
                      
                      return (
                        <li key={index} className="flex items-start gap-2 text-sm text-(--text)">
                          <span className="text-(--accent) mt-0.5">•</span>
                          <span>{getText()}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              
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
                  <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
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
                  <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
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
                  <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-end">
                <div className="mb-6 sm:mb-0">
                  <SettingSelect
                    id="activity-level-select"
                    dataTestId="activity-level-select"
                    label="workout_activity_level"
                    value={formData.activityLevel}
                    onChange={(value) => setFormData(prev => ({ ...prev, activityLevel: value as UserData['activityLevel'] }))}
                    options={activityLevelOptions}
                    infoKey="workout_activity_level"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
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

              {/* Diet Enable Toggle - PRIMA di DietSettingsPanel */}
              <div className="mb-4">
                <EnableToggle
                  checked={isDietEnabled}
                  onChange={setDietEnabled}
                  label={safeT('diet_enable_label', { defaultValue: 'Abilita Dieta' })}
                  infoKey="diet_enable"
                />
              </div>

              {/* Riga 3: Parametro Clinico Primario - Sottotipo IBS - tutta larghezza */}
              <DietSettingsPanel
                isDietEnabled={isDietEnabled}
                ibsType={formData.ibsType}
                onIbsTypeChange={(ibsType) => setFormData(prev => ({ ...prev, ibsType }))}
                dietGoal={formData.dietGoal}
                onDietGoalChange={handleDietGoalChange}
                mealCount={formData.mealCount ?? 3}
                onMealCountChange={handleMealCountChange}
                conditions={formData.conditions}
                onConditionToggle={handleConditionToggle}
                allergens={formData.allergens ?? []}
                onAllergenToggle={handleAllergenToggle}
                biologicalSex={formData.biologicalSex}
                bioHacking={formData.bioHacking}
                onBioHackingToggle={toggleBioHacking}
              />

              {/* Workout Enable Toggle - DOPO DietSettingsPanel ma PRIMA di WorkoutSettingsPanel */}
              <div className="mb-4">
                <EnableToggle
                  checked={isWorkoutEnabled}
                  onChange={setWorkoutEnabled}
                  label={safeT('workout_enable_label', { defaultValue: 'Abilita Allenamento' })}
                  infoKey="workout_enable"
                />
              </div>

              {/* Workout Settings Panel */}
              <div className="mb-4">
                <WorkoutSettingsPanel
                  userData={formData}
                  filter={filter}
                  equipmentOptions={equipmentOptions}
                  onFilterChange={handleFilterChange}
                  onSettingChange={handleWorkoutSettingsChange}
                  isWorkoutEnabled={isWorkoutEnabled}
                  onValidationChange={setIsWorkoutValid}
                />
              </div>

              {/* Medication Enable Toggle - PRIMA di MedicationSelector */}
              <div className="mb-4">
                <EnableToggle
                  checked={isMedicationEnabled}
                  onChange={setMedicationEnabled}
                  label={safeT('medication_enable_label', { defaultValue: 'Assume farmaci' })}
                  infoKey="medication_enable"
                />
              </div>

              {isMedicationEnabled && (
                <div className="mb-4">
                  <MedicationSelector
                    formData={formData}
                    onChange={(partialData) => {
                      const next = { ...formData, ...partialData };
                      setFormData(next);
                      setUserData(next);
                    }}
                  />
                </div>
              )}

              <button
               type="submit"
               className="w-full mt-2 py-3.5 sm:py-3 px-4 font-semibold rounded-xl text-white bg-(--accent) hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer shadow-md text-center text-base min-h-11"
               disabled={!isDietEnabled && !isWorkoutEnabled || (isWorkoutEnabled && !isWorkoutValid)}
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
                    {safeT('calc_go_to_workout', { defaultValue: 'Vai agli esercizi' })}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('/meds')}
                    className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer text-center min-h-11 ${
                      isMedicationEnabled
                        ? 'bg-(--code-bg) border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent)'
                        : 'bg-(--code-bg)/50 border border-(--border) text-(--text)/50 cursor-not-allowed'
                    }`}
                    disabled={!isMedicationEnabled}
                  >
                    {safeT('calc_go_to_meds', { defaultValue: 'Vai ai farmaci' })}
                  </button>
                </div>

                </div>
              ) : (
                <div className="min-h-40 sm:h-45 flex items-center justify-center border border-dashed border-(--border) rounded-xl text-(--text) italic text-center p-4 sm:p-5 text-sm sm:text-base">
                  {safeT('report_placeholder', { defaultValue: 'Inserisci i dati per vedere i risultati' })}
                </div>
              )}
            </div>
          </div>
        </div>
    </div>
  );
}