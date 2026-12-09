import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import type { InfoPopupKey } from '../InfoPopup';
import { CheckboxGroup } from './CheckboxGroup';
import { SettingSelect } from './SettingSelect';
import type { EquipmentType, EquipmentFilter } from '../../utils/workoutData';
import type { WorkoutPlanSettings } from '../../hooks/useWorkoutPlan';
import {
  WORKOUT_TYPES,
  FOCUS_AREAS,
  ACTIVITY_LEVELS,
  WORKOUT_GOALS,
  INTENSITIES,
  type WorkoutType,
  type FocusArea,
  type ActivityLevel,
  type WorkoutGoal,
  type Intensity
} from '../../constants/workout';

type SyncedActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';

interface WorkoutSettingsPanelProps {
  settings: WorkoutPlanSettings;
  filter: EquipmentFilter;
  equipmentOptions?: { value: EquipmentType; label: string }[];
  onFilterChange: (filter: EquipmentFilter) => void;
  onSettingChange: <K extends keyof WorkoutPlanSettings>(key: K, value: WorkoutPlanSettings[K]) => void;
  onGeneratePersonalized: () => void;
  onGenerateSuggested: () => void;
  onReset: () => void;
  // Nuove props per sincronizzazione unica activityLevel
  activityLevel: SyncedActivityLevel;
  onActivityLevelChange: (level: SyncedActivityLevel) => void;
  // Toggle per abilitare/disabilitare generazione
  isDietEnabled: boolean;
  onDietEnabledChange: (enabled: boolean) => void;
  isWorkoutEnabled: boolean;
  onWorkoutEnabledChange: (enabled: boolean) => void;
}

// Componente Toggle semplice per abilitazione/disabilitazione
const EnableToggle = ({
  checked,
  onChange,
  label,
  infoKey
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  infoKey: InfoPopupKey;
}) => {
  const { t } = useSafeTranslation();
  // Protezione per t() in React 19 Concurrent Mode
  const safeLabel = t ? (t(label, { defaultValue: label }) ?? label) : label;
  
    return (
      <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
        aria-label={safeLabel}
      />
      <span className="text-sm text-(--text)">{safeLabel}</span>
      <InfoPopup infoKey={infoKey as InfoPopupKey} className="shrink-0 ml-1" />
    </label>
  );
};

export default function WorkoutSettingsPanel({
  settings,
  filter,
  onFilterChange,
  onSettingChange,
  onGeneratePersonalized,
  onGenerateSuggested,
  onReset,
  activityLevel,
  onActivityLevelChange,
  isDietEnabled,
  onDietEnabledChange,
  isWorkoutEnabled,
  onWorkoutEnabledChange,
}: WorkoutSettingsPanelProps) {
  const { t } = useSafeTranslation();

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

  // Opzioni per le preferenze di workout
  const preferenceOptions: { value: WorkoutType; label: string; translationKey: string }[] = [
    { value: WORKOUT_TYPES.CARDIO, label: WORKOUT_TYPES.CARDIO, translationKey: 'workout_pref_cardio' },
    { value: WORKOUT_TYPES.STRENGTH, label: WORKOUT_TYPES.STRENGTH, translationKey: 'workout_pref_strength' },
    { value: WORKOUT_TYPES.YOGA, label: WORKOUT_TYPES.YOGA, translationKey: 'workout_pref_yoga' },
    { value: WORKOUT_TYPES.MIXED, label: WORKOUT_TYPES.MIXED, translationKey: 'workout_pref_mixed' }
  ];

  // Opzioni per le aree di focus
  const focusAreaOptions: { value: FocusArea; label: string; translationKey: string }[] = [
    { value: FOCUS_AREAS.CORE, label: FOCUS_AREAS.CORE, translationKey: 'workout_focus_core' },
    { value: FOCUS_AREAS.GLUTES, label: FOCUS_AREAS.GLUTES, translationKey: 'workout_focus_glutes' },
    { value: FOCUS_AREAS.UPPER_BODY, label: FOCUS_AREAS.UPPER_BODY, translationKey: 'workout_focus_upper_body' },
    { value: FOCUS_AREAS.LEGS, label: FOCUS_AREAS.LEGS, translationKey: 'workout_focus_legs' },
    { value: FOCUS_AREAS.CARDIO, label: FOCUS_AREAS.CARDIO, translationKey: 'workout_focus_cardio' },
    { value: FOCUS_AREAS.MOBILITY, label: FOCUS_AREAS.MOBILITY, translationKey: 'workout_focus_mobility' }
  ];

  // Opzioni per obiettivi
  const goalOptions: { value: WorkoutGoal; label: string; translationKey: string }[] = [
    { value: WORKOUT_GOALS.WEIGHT_LOSS, label: 'weight_loss', translationKey: 'workout_goal_weight_loss' },
    { value: WORKOUT_GOALS.MUSCLE_GAIN, label: 'muscle_gain', translationKey: 'workout_goal_muscle_gain' },
    { value: WORKOUT_GOALS.MAINTENANCE, label: 'maintenance', translationKey: 'workout_goal_maintenance' },
    { value: WORKOUT_GOALS.HEALTH, label: 'health', translationKey: 'workout_goal_health' },
    { value: WORKOUT_GOALS.ENDURANCE, label: 'endurance', translationKey: 'workout_goal_endurance' }
  ];

  // Opzioni per intensità
  const intensityOptions: { value: Intensity; label: string; translationKey: string }[] = [
    { value: INTENSITIES.LOW, label: 'low', translationKey: 'workout_intensity_low' },
    { value: INTENSITIES.MODERATE, label: 'moderate', translationKey: 'workout_intensity_moderate' },
    { value: INTENSITIES.HIGH, label: 'high', translationKey: 'workout_intensity_high' }
  ];

  // Opzioni per livelli di attività
  const activityLevelOptions: { value: ActivityLevel; label: string; translationKey: string }[] = [
    { value: ACTIVITY_LEVELS.SEDENTARY, label: 'sedentary', translationKey: 'workout_activity_sedentary' },
    { value: ACTIVITY_LEVELS.LIGHTLY_ACTIVE, label: 'lightly_active', translationKey: 'workout_activity_light' },
    { value: ACTIVITY_LEVELS.MODERATELY_ACTIVE, label: 'moderately_active', translationKey: 'workout_activity_moderate' },
    { value: ACTIVITY_LEVELS.VERY_ACTIVE, label: 'very_active', translationKey: 'workout_activity_very' }
  ];

  // Gestione filtro attrezzatura
  const handleFilterChange = (value: string) => {
    onFilterChange(value as EquipmentFilter);
  };

  // Gestione modifica impostazioni
  const handleSettingChange = <K extends keyof WorkoutPlanSettings>(key: K, value: WorkoutPlanSettings[K]) => {
    onSettingChange(key, value);
  };

  // Gestione preferenze workout
  const handlePreferenceChange = (value: string, checked: boolean) => {
    handleSettingChange('preferences',
      checked
        ? [...(settings.preferences ?? []), value as WorkoutType]
        : (settings.preferences ?? []).filter(p => p !== value)
    );
  };

  // Gestione aree di focus
  const handleFocusAreaChange = (value: string, checked: boolean) => {
    handleSettingChange('focusAreas',
      checked
        ? [...(settings.focusAreas ?? []), value as FocusArea]
        : (settings.focusAreas ?? []).filter(f => f !== value)
    );
  };

  // Validazione: almeno un'area di focus deve essere selezionata
  const hasFocusAreas = (settings.focusAreas?.length ?? 0) > 0;

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  return (
    <div className="p-4 rounded-xl border border-(--border) bg-(--code-bg) mb-6 space-y-4 animate-slide-down">
      <h3 className="font-semibold text-(--text-h) flex items-center gap-2">
        {safeT('workout_plan_settings')}
        <InfoPopup infoKey="workout_plan_settings" className="shrink-0" />
      </h3>

      {/* Toggle per abilitare/disabilitare generazione dieta e workout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <EnableToggle
            checked={isDietEnabled}
            onChange={onDietEnabledChange}
            label="workout_enable_diet"
            infoKey="workout_enable_diet"
          />
          {!isDietEnabled && (
            <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">
              <InfoPopup
                infoKey="workout_enable_diet_disabled"
                className="inline-block shrink-0"
                buttonClassName="text-(--accent) hover:text-(--accent-hover)"
              />
            </p>
          )}
        </div>
        <div>
          <EnableToggle
            checked={isWorkoutEnabled}
            onChange={onWorkoutEnabledChange}
            label="workout_enable_workout"
            infoKey="workout_enable_workout"
          />
          {!isWorkoutEnabled && (
            <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">
              <InfoPopup
                infoKey="workout_enable_workout_disabled"
                className="inline-block shrink-0"
                buttonClassName="text-(--accent) hover:text-(--accent-hover)"
              />
            </p>
          )}
        </div>
      </div>

      {/* Equipment Filter Dropdown */}
      <div className="p-3 rounded-lg border border-(--border) bg-(--bg)">
        <SettingSelect
          id="equipment-filter"
          label="workout_filter_label"
          value={filter}
          options={equipmentFilterOptions}
          onChange={handleFilterChange}
        />
      </div>

      {/* Activity Level - Punti unico per dieta e workout */}
      {isDietEnabled ? (
        <SettingSelect
          id="activity-level-select"
          dataTestId="activity-level-select"
          label="workout_activity_level"
          value={activityLevel}
          onChange={(value) => onActivityLevelChange(value as SyncedActivityLevel)}
          options={activityLevelOptions}
          infoKey="workout_activity_level"
        />
      ) : (
        <div className="text-sm text-(--text)/50 p-3 rounded-lg border border-(--border) bg-(--bg)/50">
          <InfoPopup
            infoKey="workout_activity_level_disabled"
            className="inline-block shrink-0"
            buttonClassName="text-sm text-(--accent) hover:text-(--accent-hover) font-medium cursor-pointer"
          />
        </div>
      )}

      {isWorkoutEnabled && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SettingSelect
            id="workout-goal"
            label="workout_goal"
            value={settings.goal}
            onChange={(value) => onSettingChange('goal', value as WorkoutPlanSettings['goal'])}
            options={goalOptions}
            infoKey="workout_goal"
          />

          <SettingSelect
            id="workout-days-per-week"
            label="workout_days_per_week"
            value={String(settings.daysPerWeek)}
            onChange={(value) => onSettingChange('daysPerWeek', parseInt(value, 10))}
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
            value={String(settings.sessionDurationMin)}
            onChange={(value) => onSettingChange('sessionDurationMin', parseInt(value, 10))}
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
            value={settings.intensity}
            onChange={(value) => onSettingChange('intensity', value as WorkoutPlanSettings['intensity'])}
            options={intensityOptions}
            infoKey="workout_intensity"
          />
        </div>
      )}

      {isWorkoutEnabled && (
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
            {safeT('workout_preferences')}
            <InfoPopup infoKey="workout_preferences" className="shrink-0" />
          </label>
          <CheckboxGroup
            id="workout-preferences"
            label="workout_preferences"
            options={preferenceOptions}
            selected={settings.preferences}
            onChange={handlePreferenceChange}
            gridCols={4}
          />
        </div>
      )}

      {isWorkoutEnabled && (
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
            {safeT('workout_focus_areas')}
            <InfoPopup infoKey="workout_focus_areas" className="shrink-0" />
          </label>
          <CheckboxGroup
            id="workout-focus-areas"
            label="workout_focus_areas"
            options={focusAreaOptions}
            selected={settings.focusAreas}
            onChange={handleFocusAreaChange}
            gridCols={3}
          />
          {!hasFocusAreas && isWorkoutEnabled && (
            <p className="text-xs text-(--text)/50 mt-1" aria-hidden="true">
              {safeT('workout_focus_areas_warning')}
            </p>
          )}
        </div>
      )}

      {isWorkoutEnabled && (
        <div className="sm:col-span-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.compensateCalories}
              onChange={(e) => onSettingChange('compensateCalories', e.target.checked)}
              className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
              aria-label={safeT('workout_compensate_calories', { defaultValue: 'workout_compensate_calories' })}
            />
            <span className="text-sm text-(--text)">{safeT('workout_compensate_calories', { defaultValue: 'workout_compensate_calories' })}</span>
            <InfoPopup infoKey="workout_compensate_calories" className="ml-1" />
          </label>
        </div>
      )}

      {isWorkoutEnabled && (
        <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-(--border)">
          <button
            onClick={onGeneratePersonalized}
            className="px-4 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition"
          >
            {safeT('workout_generate_personalized')}
          </button>
          <button
            onClick={onGenerateSuggested}
            className="px-4 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) font-medium hover:border-(--accent) hover:text-(--accent) transition"
          >
            {safeT('workout_generate_suggested')}
          </button>
          <button
            onClick={onReset}
            className="px-4 py-2 rounded-lg border border-(--border) text-(--text-h) font-medium hover:bg-(--bg) transition"
          >
            {safeT('workout_reset')}
          </button>
        </div>
      )}
    </div>
  );
}