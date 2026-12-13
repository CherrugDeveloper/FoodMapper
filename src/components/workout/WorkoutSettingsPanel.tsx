import { useEffect, useState } from 'react';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import { SettingSelect } from './SettingSelect';
import { MultiSelect } from './MultiSelect';
import type { EquipmentType, EquipmentFilter } from '../../utils/workoutData';
import type { UserData } from '../../utils/nutritionEngine';
import {
  WORKOUT_TYPES,
  FOCUS_AREAS,
  WORKOUT_GOALS,
  INTENSITIES,
  PLAN_GENERATION_APPROACHES,
  type WorkoutType,
  type FocusArea,
  type WorkoutGoal,
  type Intensity,
  type PlanGenerationApproach
} from '../../constants/workout';

// Helper per mappare WorkoutPlanSettings -> UserData (senza prefisso)
type WorkoutPlanFieldName = keyof UserData;

const toUserDataKey = (key: string): WorkoutPlanFieldName => {
  const mapping: Record<string, WorkoutPlanFieldName> = {
    'activityLevel': 'activityLevel',
    'goal': 'workoutGoal',
    'preferences': 'workoutPreferences',
    'equipment': 'workoutEquipment',
    'daysPerWeek': 'workoutDaysPerWeek',
    'sessionDurationMin': 'workoutSessionDurationMin',
    'intensity': 'workoutIntensity',
    'focusAreas': 'workoutFocusAreas',
    'compensateCalories': 'workoutCompensateCalories',
    'planGenerationApproach': 'planGenerationApproach',
  };
  return mapping[key] as WorkoutPlanFieldName;
};

interface WorkoutSettingsPanelProps {
  userData: UserData;
  filter: EquipmentFilter;
  equipmentOptions?: { value: EquipmentType; label: string }[];
  onFilterChange: (filter: EquipmentFilter) => void;
  onSettingChange: <K extends WorkoutPlanFieldName>(key: K, value: UserData[K]) => void;
  isWorkoutEnabled: boolean;
  onValidationChange?: (isValid: boolean) => void;
}

export default function WorkoutSettingsPanel({
  userData,
  filter,
  onFilterChange,
  onSettingChange,
  isWorkoutEnabled,
  onValidationChange,
}: WorkoutSettingsPanelProps) {
  const { t } = useSafeTranslation();

  // ALL HOOKS MUST BE DECLARED AT THE TOP LEVEL, BEFORE ANY CONDITIONAL RETURNS
  // This is critical for React 19 Concurrent Mode compatibility
  const [hasInteracted, setHasInteracted] = useState(false);

  // Opzioni per il filtro attrezzatura (RIMOSSA l'opzione 'all' perché ridondante con pulsante "Seleziona tutti")
  const equipmentFilterOptions: { value: EquipmentType; label: string; disabled: boolean }[] = [
    { value: 'bodyweight', label: 'workout_equip_bodyweight', disabled: false },
    { value: 'dumbbells', label: 'workout_equip_dumbbells', disabled: false },
    { value: 'bands', label: 'workout_equip_bands', disabled: false },
    { value: 'barbell', label: 'workout_equip_barbell', disabled: false },
    { value: 'kettlebell', label: 'workout_equip_kettlebell', disabled: false },
    { value: 'pullup_bar', label: 'workout_equip_pullup_bar', disabled: false },
    { value: 'bench', label: 'workout_equip_bench', disabled: false },
    { value: 'machine', label: 'workout_equip_machine', disabled: false },
    { value: 'cardio_machine', label: 'workout_equip_cardio_machine', disabled: false }
  ];

  // Opzioni per le preferenze di workout (dropdown multiplo)
  const preferenceOptions = [
    { value: WORKOUT_TYPES.CARDIO, label: 'workout_pref_cardio', disabled: false },
    { value: WORKOUT_TYPES.STRENGTH, label: 'workout_pref_strength', disabled: false },
    { value: WORKOUT_TYPES.YOGA, label: 'workout_pref_yoga', disabled: false },
    { value: WORKOUT_TYPES.MIXED, label: 'workout_pref_mixed', disabled: false }
  ];

  // Opzioni per le aree di focus (dropdown multiplo)
  const focusAreaOptions = [
    { value: FOCUS_AREAS.CORE, label: 'workout_focus_core', disabled: false },
    { value: FOCUS_AREAS.GLUTES, label: 'workout_focus_glutes', disabled: false },
    { value: FOCUS_AREAS.UPPER_BODY, label: 'workout_focus_upper_body', disabled: false },
    { value: FOCUS_AREAS.LEGS, label: 'workout_focus_legs', disabled: false },
    { value: FOCUS_AREAS.CARDIO, label: 'workout_focus_cardio', disabled: false },
    { value: FOCUS_AREAS.MOBILITY, label: 'workout_focus_mobility', disabled: false }
  ];

  // Opzioni per obiettivi (con placeholder iniziale)
  const goalOptions: { value: WorkoutGoal | ''; label: string; disabled?: boolean }[] = [
    { value: '', label: 'common.select_option', disabled: true },
    { value: WORKOUT_GOALS.WEIGHT_LOSS, label: 'workout_goal_weight_loss' },
    { value: WORKOUT_GOALS.MUSCLE_GAIN, label: 'workout_goal_muscle_gain' },
    { value: WORKOUT_GOALS.MAINTENANCE, label: 'workout_goal_maintenance' },
    { value: WORKOUT_GOALS.HEALTH, label: 'workout_goal_health' },
    { value: WORKOUT_GOALS.ENDURANCE, label: 'workout_goal_endurance' }
  ];

  // Opzioni per intensità (con placeholder iniziale)
  const intensityOptions: { value: Intensity | ''; label: string; disabled?: boolean }[] = [
    { value: '', label: 'common.select_option', disabled: true },
    { value: INTENSITIES.LOW, label: 'workout_intensity_low' },
    { value: INTENSITIES.MODERATE, label: 'workout_intensity_moderate' },
    { value: INTENSITIES.HIGH, label: 'workout_intensity_high' }
  ];

  // Opzioni per l'approccio di generazione del piano (con placeholder iniziale)
  const planGenerationApproachOptions: { value: PlanGenerationApproach | ''; label: string; disabled?: boolean }[] = [
    { value: '', label: 'common.select_option', disabled: true },
    { value: PLAN_GENERATION_APPROACHES.LINEAR, label: 'workout_plan_approach_linear' },
    { value: PLAN_GENERATION_APPROACHES.PERIODIZED, label: 'workout_plan_approach_periodized' },
    { value: PLAN_GENERATION_APPROACHES.AUTO_REGULATED, label: 'workout_plan_approach_autoregulated' }
  ];

  // Opzioni per giorni di allenamento (con placeholder iniziale)
  const daysPerWeekOptions: { value: string; label: string; disabled?: boolean }[] = [
    { value: '', label: 'common.select_option', disabled: true },
    { value: '3', label: '3' },
    { value: '4', label: '4' },
    { value: '5', label: '5' },
    { value: '6', label: '6' }
  ];

  // Opzioni per durata sessione (con placeholder iniziale)
  const sessionDurationOptions: { value: string; label: string; disabled?: boolean }[] = [
    { value: '', label: 'common.select_option', disabled: true },
    { value: '20', label: '20' },
    { value: '30', label: '30' },
    { value: '40', label: '40' },
    { value: '45', label: '45' },
    { value: '60', label: '60' }
  ];

  // Gestione filtro attrezzatura
  // Quando selected è vuoto significa che l'utente ha usato "Deseleziona tutti"
  // Passiamo direttamente l'array vuoto; la validazione bloccherà il calcolo
  // finché non viene selezionata almeno un'attrezzatura
  const handleFilterChange = (selected: string[]) => {
    setHasInteracted(true);
    // Quando l'utente deseleziona tutto, passa un array vuoto che sarà
    // interpretato da getEquipmentSelected come "nessuna attrezzatura selezionata"
    onFilterChange(selected.length === 0 ? [] : (selected as EquipmentType[]));
  };

  const DEFAULT_PREFERENCES: WorkoutType[] = [WORKOUT_TYPES.MIXED];
  const DEFAULT_FOCUS_AREAS: FocusArea[] = [FOCUS_AREAS.UPPER_BODY, FOCUS_AREAS.LEGS];

  // Helper per determinare quali opzioni sono selezionate nel MultiSelect
  const getEquipmentSelected = (): string[] => {
    // Priorità 1: se userData ha workoutEquipment DEFINITO (anche [] quando
    // l'utente ha cliccato "Deseleziona tutti"), rispetta la scelta esplicita.
    // NB: usare `!== undefined` e NON `?.length > 0` — altrimenti un array
    // vuoto esplicito verrebbe confuso con lo stato iniziale non configurato,
    // perdendo la selezione vuota dell'utente.
    if (userData.workoutEquipment !== undefined && userData.workoutEquipment !== null) {
      return userData.workoutEquipment;
    }
    // Priorità 2: quando filter è 'all' (retrocompatibilità storage), seleziona TUTTE
    if (filter === 'all') {
      return equipmentFilterOptions.map(o => o.value);
    }
    // Priorità 3: se filter è un array NON VUOTO, usalo direttamente.
    if (Array.isArray(filter) && filter.length > 0) {
      return filter;
    }
    // Priorità 4: stato iniziale (filter [] + userData.workoutEquipment undefined)
    // Se l'utente ha interagito e ha deselezionato tutto, mostra vuoto
    if (hasInteracted && Array.isArray(filter) && filter.length === 0) {
      return [];
    }
    // Altro caso: nessun filtro applicato -> mostra tutte le attrezzature
    return equipmentFilterOptions.map(o => o.value);
  };

  // Gestione modifica impostazioni - converte i nomi interni ai nomi di UserData
  const handleSettingChange = <K extends WorkoutPlanFieldName>(key: string, value: UserData[K]) => {
    setHasInteracted(true);
    onSettingChange(toUserDataKey(key), value);
  };

  // Gestione preferenze workout - riceve direttamente l'array selezionato
  const handlePreferenceChange = (selected: string[]) => {
    setHasInteracted(true);
    handleSettingChange('preferences', selected as WorkoutType[]);
  };

  // Gestione aree di focus - riceve direttamente l'array selezionato
  const handleFocusAreaChange = (selected: string[]) => {
    setHasInteracted(true);
    handleSettingChange('focusAreas', selected as FocusArea[]);
  };

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  // Validazione: almeno una preferenza o area di focus deve essere selezionata
  const hasPreferences = (userData.workoutPreferences ?? []).length > 0;
  const hasFocusAreas = (userData.workoutFocusAreas ?? []).length > 0;
  const isSelectionValid = hasPreferences || hasFocusAreas;

  // Validazione attrezzatura: almeno un'attrezzatura deve essere selezionata
  const equipmentSelected = getEquipmentSelected();
  const isEquipmentValid = equipmentSelected.length > 0;

  // Calcolo validità: se l'utente non ha ancora interagito, consideriamo valido
  // (così i nuovi utenti possono calcolare, ma chi seleziona e poi deseleziona tutto sarà bloccato)
  const isValid = isWorkoutEnabled ? (!hasInteracted || (isSelectionValid && isEquipmentValid)) : true;

  // Notifica il genitore quando lo stato di validazione cambia
  useEffect(() => {
    if (onValidationChange) {
      onValidationChange(isValid);
    }
  }, [isValid, onValidationChange]);

  // Early return moved AFTER all hook declarations to comply with React Rules of Hooks
  if (!isWorkoutEnabled) {
    return null;
  }

  // Messaggi di errore di validazione (mostrati solo se l'utente ha interagito)
  const showSelectionError = isWorkoutEnabled && hasInteracted && !isSelectionValid;
  const showEquipmentError = isWorkoutEnabled && hasInteracted && !isEquipmentValid;

  return (
    <div className="p-4 rounded-xl border border-(--border) bg-(--code-bg) mb-6 space-y-4">
      {/* Equipment Filter MultiSelect - selezione multipla di attrezzature */}
      <MultiSelect
        id="equipment-filter"
        label="workout_filter_label"
        infoKey="workout_filter_label"
        options={equipmentFilterOptions}
        selected={getEquipmentSelected()}
        onChange={handleFilterChange}
        dataTestId="equipment-filter"
      />
      {showEquipmentError && (
        <p className="text-xs text-red-600 dark:text-red-400 mt-1" data-testid="equipment-validation-error">
          {safeT('workout_equipment_validation', { defaultValue: 'Seleziona almeno un tipo di attrezzatura' })}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingSelect
          id="workout-goal"
          label="workout_goal"
          value={userData.workoutGoal ?? WORKOUT_GOALS.WEIGHT_LOSS}
          onChange={(value) => onSettingChange('workoutGoal', value as UserData['workoutGoal'])}
          options={goalOptions as { value: string; label: string; disabled?: boolean }[]}
          infoKey="workout_goal"
        />

        <SettingSelect
          id="workout-days-per-week"
          label="workout_days_per_week"
          value={String(userData.workoutDaysPerWeek ?? 3)}
          onChange={(value) => onSettingChange('workoutDaysPerWeek', parseInt(value, 10))}
          options={daysPerWeekOptions}
        />

        <SettingSelect
          id="workout-session-duration"
          label="workout_session_duration"
          value={String(userData.workoutSessionDurationMin ?? 30)}
          onChange={(value) => onSettingChange('workoutSessionDurationMin', parseInt(value, 10))}
          options={sessionDurationOptions}
        />

        <SettingSelect
          id="workout-intensity"
          label="workout_intensity"
          value={userData.workoutIntensity ?? ''}
          onChange={(value) => onSettingChange('workoutIntensity', value as UserData['workoutIntensity'])}
          options={intensityOptions as { value: string; label: string; disabled?: boolean }[]}
          infoKey="workout_intensity"
        />
      </div>

      {/* Preferenze workout come dropdown multiplo */}
          <MultiSelect
            id="workout-preferences"
            label="workout_preferences"
            infoKey="workout_preferences"
            options={preferenceOptions}
            selected={userData.workoutPreferences?.length > 0 ? userData.workoutPreferences : DEFAULT_PREFERENCES}
            onChange={handlePreferenceChange}
          />
          {showSelectionError && (
            <p className="text-xs text-red-600 dark:text-red-400 mt-1" data-testid="selection-validation-error">
              {safeT('workout_selection_validation', { defaultValue: "Seleziona almeno una preferenza o un'area di focus" })}
            </p>
          )}
    
          {/* Aree di focus come dropdown multiplo */}
          <MultiSelect
            id="workout-focus-areas"
            label="workout_focus_areas"
            infoKey="workout_focus_areas"
            options={focusAreaOptions}
            selected={userData.workoutFocusAreas?.length > 0 ? userData.workoutFocusAreas : DEFAULT_FOCUS_AREAS}
            onChange={handleFocusAreaChange}
          />

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={userData.workoutCompensateCalories ?? false}
            onChange={(e) => onSettingChange('workoutCompensateCalories', e.target.checked)}
            className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
            aria-label={safeT('workout_compensate_calories', { defaultValue: 'workout_compensate_calories' })}
          />
          <span className="text-sm text-(--text)">{safeT('workout_compensate_calories', { defaultValue: 'workout_compensate_calories' })}</span>
          <InfoPopup infoKey="workout_compensate_calories" className="ml-1" />
        </label>
      </div>

      {/* Selezione approccio generazione piano */}
      <SettingSelect
        id="plan-generation-approach"
        label="workout_plan_approach"
        value={userData.planGenerationApproach ?? ''}
        onChange={(value) => onSettingChange('planGenerationApproach', value as UserData['planGenerationApproach'])}
        options={planGenerationApproachOptions as { value: string; label: string; disabled?: boolean }[]}
        infoKey="workout_plan_approach"
      />

      {/* Nota: la generazione del piano avviene tramite il tasto "Calcola requisiti
          strutturali" nel form, che unifica piano workout + requisiti nutrizionali */}
    </div>
  );
}