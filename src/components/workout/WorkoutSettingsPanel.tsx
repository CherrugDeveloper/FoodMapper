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
}

export default function WorkoutSettingsPanel({
  userData,
  filter,
  onFilterChange,
  onSettingChange,
  isWorkoutEnabled,
}: WorkoutSettingsPanelProps) {
  const { t } = useSafeTranslation();

  // Se il workout è disabilitato, non mostrare nulla
  if (!isWorkoutEnabled) {
    return null;
  }

  // Opzioni per il filtro attrezzatura
  const equipmentFilterOptions = [
    { value: 'all', label: 'workout_filter_all' },
    { value: 'bodyweight', label: 'workout_equip_bodyweight' },
    { value: 'dumbbells', label: 'workout_equip_dumbbells' },
    { value: 'bands', label: 'workout_equip_bands' },
    { value: 'barbell', label: 'workout_equip_barbell' },
    { value: 'kettlebell', label: 'workout_equip_kettlebell' },
    { value: 'pullup_bar', label: 'workout_equip_pullup_bar' },
    { value: 'bench', label: 'workout_equip_bench' },
    { value: 'machine', label: 'workout_equip_machine' },
    { value: 'cardio_machine', label: 'workout_equip_cardio_machine' }
  ];

  // Opzioni per le preferenze di workout (dropdown multiplo)
  const preferenceOptions: { value: WorkoutType; label: string }[] = [
    { value: WORKOUT_TYPES.CARDIO, label: 'workout_pref_cardio' },
    { value: WORKOUT_TYPES.STRENGTH, label: 'workout_pref_strength' },
    { value: WORKOUT_TYPES.YOGA, label: 'workout_pref_yoga' },
    { value: WORKOUT_TYPES.MIXED, label: 'workout_pref_mixed' }
  ];

  // Opzioni per le aree di focus (dropdown multiplo)
  const focusAreaOptions: { value: FocusArea; label: string }[] = [
    { value: FOCUS_AREAS.CORE, label: 'workout_focus_core' },
    { value: FOCUS_AREAS.GLUTES, label: 'workout_focus_glutes' },
    { value: FOCUS_AREAS.UPPER_BODY, label: 'workout_focus_upper_body' },
    { value: FOCUS_AREAS.LEGS, label: 'workout_focus_legs' },
    { value: FOCUS_AREAS.CARDIO, label: 'workout_focus_cardio' },
    { value: FOCUS_AREAS.MOBILITY, label: 'workout_focus_mobility' }
  ];

  // Opzioni per obiettivi
  const goalOptions: { value: WorkoutGoal; label: string }[] = [
    { value: WORKOUT_GOALS.WEIGHT_LOSS, label: 'workout_goal_weight_loss' },
    { value: WORKOUT_GOALS.MUSCLE_GAIN, label: 'workout_goal_muscle_gain' },
    { value: WORKOUT_GOALS.MAINTENANCE, label: 'workout_goal_maintenance' },
    { value: WORKOUT_GOALS.HEALTH, label: 'workout_goal_health' },
    { value: WORKOUT_GOALS.ENDURANCE, label: 'workout_goal_endurance' }
  ];

  // Opzioni per intensità
  const intensityOptions: { value: Intensity; label: string }[] = [
    { value: INTENSITIES.LOW, label: 'workout_intensity_low' },
    { value: INTENSITIES.MODERATE, label: 'workout_intensity_moderate' },
    { value: INTENSITIES.HIGH, label: 'workout_intensity_high' }
  ];

  // Opzioni per l'approccio di generazione del piano
  const planGenerationApproachOptions: { value: PlanGenerationApproach; label: string }[] = [
    { value: PLAN_GENERATION_APPROACHES.LINEAR, label: 'workout_plan_approach_linear' },
    { value: PLAN_GENERATION_APPROACHES.PERIODIZED, label: 'workout_plan_approach_periodized' },
    { value: PLAN_GENERATION_APPROACHES.AUTO_REGULATED, label: 'workout_plan_approach_autoregulated' }
  ];

  // Gestione filtro attrezzatura - trasforma i valori selezionati
  const handleFilterChange = (value: string, checked: boolean) => {
    if (value === 'all') {
      // Se si seleziona 'all', seleziona tutti gli altri
      if (checked) {
        const allEquipment = equipmentFilterOptions.filter(o => o.value !== 'all').map(o => o.value as EquipmentType);
        onFilterChange(allEquipment);
      } else {
        onFilterChange('all');
      }
      return;
    }
    const equipmentValue = value as EquipmentType;
    const currentFilter = filter;
    let newFilter: EquipmentFilter;
    
    if (Array.isArray(currentFilter)) {
      if (checked) {
        newFilter = [...currentFilter, equipmentValue];
      } else {
        newFilter = currentFilter.filter(e => e !== equipmentValue);
        // Se l'array è vuoto, torna a 'all'
        if (newFilter.length === 0) {
          newFilter = 'all';
        }
      }
    } else {
      // currentFilter è 'all'
      if (checked) {
        newFilter = [equipmentValue];
      } else {
        newFilter = 'all';
      }
    }
    
    onFilterChange(newFilter);
  };

  // Helper per determinare quali opzioni sono selezionate nel MultiSelect
  const getEquipmentSelected = (): string[] => {
    if (filter === 'all') {
      // Quando filter è 'all', seleziona tutte le opzioni tranne 'all' in sé
      return equipmentFilterOptions.filter(o => o.value !== 'all').map(o => o.value);
    }
    if (Array.isArray(filter)) {
      return filter;
    }
    return [];
  };

  // Gestione modifica impostazioni - converte i nomi interni ai nomi di UserData
  const handleSettingChange = <K extends WorkoutPlanFieldName>(key: string, value: UserData[K]) => {
    onSettingChange(toUserDataKey(key), value);
  };

  // Gestione preferenze workout - riceve direttamente il valore corrente come argomento
  const handlePreferenceChange = (value: WorkoutType, checked: boolean) => {
    const prefs = userData.workoutPreferences ?? [];
    handleSettingChange('preferences',
      checked
        ? [...prefs, value]
        : prefs.filter(p => p !== value)
    );
  };

  // Gestione aree di focus - riceve direttamente il valore corrente come argomento
  const handleFocusAreaChange = (value: FocusArea, checked: boolean) => {
    const focusAreas = userData.workoutFocusAreas ?? [];
    handleSettingChange('focusAreas',
      checked
        ? [...focusAreas, value]
        : focusAreas.filter(f => f !== value)
    );
  };

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SettingSelect
          id="workout-goal"
          label="workout_goal"
          value={userData.workoutGoal ?? 'health'}
          onChange={(value) => onSettingChange('workoutGoal', value as UserData['workoutGoal'])}
          options={goalOptions}
          infoKey="workout_goal"
        />

        <SettingSelect
          id="workout-days-per-week"
          label="workout_days_per_week"
          value={String(userData.workoutDaysPerWeek ?? 3)}
          onChange={(value) => onSettingChange('workoutDaysPerWeek', parseInt(value, 10))}
          options={[
            { value: '3', label: '3' },
            { value: '4', label: '4' },
            { value: '5', label: '5' },
            { value: '6', label: '6' }
          ]}
        />

        <SettingSelect
          id="workout-session-duration"
          label="workout_session_duration"
          value={String(userData.workoutSessionDurationMin ?? 30)}
          onChange={(value) => onSettingChange('workoutSessionDurationMin', parseInt(value, 10))}
          options={[
            { value: '20', label: '20' },
            { value: '30', label: '30' },
            { value: '40', label: '40' },
            { value: '45', label: '45' },
            { value: '60', label: '60' }
          ]}
        />

        <SettingSelect
          id="workout-intensity"
          label="workout_intensity"
          value={userData.workoutIntensity ?? 'moderate'}
          onChange={(value) => onSettingChange('workoutIntensity', value as UserData['workoutIntensity'])}
          options={intensityOptions}
          infoKey="workout_intensity"
        />
      </div>

      {/* Preferenze workout come dropdown multiplo */}
      <MultiSelect
        id="workout-preferences"
        label="workout_preferences"
        infoKey="workout_preferences"
        options={preferenceOptions}
        selected={userData.workoutPreferences ?? []}
        onChange={handlePreferenceChange}
      />

      {/* Aree di focus come dropdown multiplo */}
      <MultiSelect
        id="workout-focus-areas"
        label="workout_focus_areas"
        infoKey="workout_focus_areas"
        options={focusAreaOptions}
        selected={userData.workoutFocusAreas ?? []}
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
        value={userData.planGenerationApproach ?? 'linear'}
        onChange={(value) => onSettingChange('planGenerationApproach', value as UserData['planGenerationApproach'])}
        options={planGenerationApproachOptions}
        infoKey="workout_plan_approach"
      />

      {/* Nota: la generazione del piano avviene tramite il tasto "Calcola requisiti
          strutturali" nel form, che unifica piano workout + requisiti nutrizionali */}
    </div>
  );
}