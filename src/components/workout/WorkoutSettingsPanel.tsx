import { useTranslation } from 'react-i18next';
import InfoPopup from '../InfoPopup';
import type { EquipmentType, EquipmentFilter } from '../../utils/workoutData';
import type { WorkoutPlanSettings } from '../../hooks/useWorkoutPlan';

type SyncedActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';

interface WorkoutSettingsPanelProps {
  settings: WorkoutPlanSettings;
  filter: EquipmentFilter;
  equipmentOptions: { value: EquipmentType; label: string }[];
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

export default function WorkoutSettingsPanel({
  settings,
  filter,
  equipmentOptions,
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
  const { t } = useTranslation();

  return (
    <div className="p-4 rounded-xl border border-(--border) bg-(--code-bg) mb-6 space-y-4 animate-slide-down">
      <h3 className="font-semibold text-(--text-h) flex items-center gap-2">
        {t('workout_plan_settings')}
        <InfoPopup infoKey="workout_plan_settings" className="shrink-0" />
      </h3>

          {/* Toggle per abilitare/disabilitare generazione dieta e workout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDietEnabled}
                  onChange={(e) => onDietEnabledChange(e.target.checked)}
                  className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
                />
                <span className="text-sm text-(--text)">{t('workout_enable_diet')}</span>
                <InfoPopup infoKey="workout_enable_diet" className="shrink-0 ml-1" />
              </label>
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
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isWorkoutEnabled}
                  onChange={(e) => onWorkoutEnabledChange(e.target.checked)}
                  className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
                />
                <span className="text-sm text-(--text)">{t('workout_enable_workout')}</span>
                <InfoPopup infoKey="workout_enable_workout" className="shrink-0 ml-1" />
              </label>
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
        <label htmlFor="equipment-filter" className="block text-sm font-medium text-(--text) mb-2 flex items-center gap-2">
          {t('workout_filter_label')}
          <InfoPopup infoKey="workout_filter_label" className="shrink-0" />
        </label>
        <select
          id="equipment-filter"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value as EquipmentFilter)}
          className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
        >
          <option value="all">{t('workout_filter_all')}</option>
          <option value="bodyweight">{t('workout_equip_bodyweight')}</option>
          <option value="dumbbells">{t('workout_equip_dumbbells')}</option>
          <option value="bands">{t('workout_equip_bands')}</option>
          <option value="barbell">{t('workout_equip_barbell')}</option>
          <option value="kettlebell">{t('workout_equip_kettlebell')}</option>
          <option value="pullup_bar">{t('workout_equip_pullup_bar')}</option>
          <option value="bench">{t('workout_equip_bench')}</option>
          <option value="machine">{t('workout_equip_machine')}</option>
          <option value="cardio_machine">{t('workout_equip_cardio_machine')}</option>
        </select>
      </div>

      {/* Activity Level - Punti unico per dieta e workout */}
      {isDietEnabled ? (
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
            {t('workout_activity_level')}
            <InfoPopup infoKey="workout_activity_level" className="shrink-0" />
          </label>
          <select
            data-testid="activity-level-select"
            value={activityLevel}
            onChange={(e) => onActivityLevelChange(e.target.value as SyncedActivityLevel)}
            className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) appearance-none pr-10"
          >
            <option value="sedentary">{t('workout_activity_sedentary')}</option>
            <option value="lightly_active">{t('workout_activity_light')}</option>
            <option value="moderately_active">{t('workout_activity_moderate')}</option>
            <option value="very_active">{t('workout_activity_very')}</option>
          </select>
        </div>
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
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
              {t('workout_goal')}
              <InfoPopup infoKey="workout_goal" className="shrink-0" />
            </label>
            <select
              value={settings.goal}
              onChange={(e) => onSettingChange('goal', e.target.value as WorkoutPlanSettings['goal'])}
              className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) appearance-none pr-10"
            >
              <option value="weight_loss">{t('workout_goal_weight_loss')}</option>
              <option value="muscle_gain">{t('workout_goal_muscle_gain')}</option>
              <option value="maintenance">{t('workout_goal_maintenance')}</option>
              <option value="health">{t('workout_goal_health')}</option>
              <option value="endurance">{t('workout_goal_endurance')}</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
              {t('workout_days_per_week')}
              <InfoPopup infoKey="workout_days_per_week" className="shrink-0" />
            </label>
            <select
              value={settings.daysPerWeek}
              onChange={(e) => onSettingChange('daysPerWeek', parseInt(e.target.value, 10))}
              className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) appearance-none pr-10"
            >
              {[3, 4, 5, 6].map(d => <option key={d} value={d}>{d} {t('workout_days')}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-(--text) min-h-6 mb-1">{t('workout_session_duration')}</label>
            <select
              value={settings.sessionDurationMin}
              onChange={(e) => onSettingChange('sessionDurationMin', parseInt(e.target.value, 10))}
              className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) appearance-none pr-10"
            >
              {[20, 30, 40, 45, 60].map(d => <option key={d} value={d}>{d} min</option>)}
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
              {t('workout_intensity')}
              <InfoPopup infoKey="workout_intensity" className="shrink-0" />
            </label>
            <select
              value={settings.intensity}
              onChange={(e) => onSettingChange('intensity', e.target.value as WorkoutPlanSettings['intensity'])}
              className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) appearance-none pr-10"
            >
              <option value="low">{t('workout_intensity_low')}</option>
              <option value="moderate">{t('workout_intensity_moderate')}</option>
              <option value="high">{t('workout_intensity_high')}</option>
            </select>
          </div>
        </div>
      )}

      {isWorkoutEnabled && (
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
            {t('workout_preferences')}
            <InfoPopup infoKey="workout_preferences" className="shrink-0" />
          </label>
          <div className="flex flex-wrap gap-2">
            {['cardio', 'strength', 'yoga', 'mixed'].map(pref => (
              <label key={pref} className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.preferences.includes(pref as WorkoutPlanSettings['preferences'][0])}
                  onChange={(e) => onSettingChange('preferences',
                    e.target.checked
                      ? [...settings.preferences, pref as 'cardio' | 'strength' | 'yoga' | 'mixed']
                      : settings.preferences.filter(p => p !== pref)
                  )}
                  className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
                />
                <span className="text-sm text-(--text)">{t(`workout_pref_${pref}`, { defaultValue: pref })}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {isWorkoutEnabled && (
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
            {t('workout_equipment_available')}
            <InfoPopup infoKey="workout_equipment_available" className="shrink-0" />
          </label>
          <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
            {equipmentOptions.map(opt => (
              <label key={opt.value} className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.equipment.includes(opt.value)}
                  onChange={(e) => onSettingChange('equipment',
                    e.target.checked
                      ? [...settings.equipment, opt.value]
                      : settings.equipment.filter(e => e !== opt.value)
                  )}
                  className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
                />
                <span className="text-sm text-(--text)">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {isWorkoutEnabled && (
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1">
            {t('workout_focus_areas')}
            <InfoPopup infoKey="workout_focus_areas" className="shrink-0" />
          </label>
          <div className="flex flex-wrap gap-2">
            {['core', 'glutes', 'upper_body', 'legs', 'cardio', 'mobility'].map(area => (
              <label key={area} className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.focusAreas.includes(area)}
                  onChange={(e) => onSettingChange('focusAreas',
                    e.target.checked
                      ? [...settings.focusAreas, area]
                      : settings.focusAreas.filter(f => f !== area)
                  )}
                  className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
                />
                <span className="text-sm text-(--text)">{t(`workout_focus_${area}`, { defaultValue: area })}</span>
              </label>
            ))}
          </div>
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
            />
            <span className="text-sm text-(--text)">{t('workout_compensate_calories')}</span>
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
            {t('workout_generate_personalized')}
          </button>
          <button
            onClick={onGenerateSuggested}
            className="px-4 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) font-medium hover:border-(--accent) hover:text-(--accent) transition"
          >
            {t('workout_generate_suggested')}
          </button>
          <button
            onClick={onReset}
            className="px-4 py-2 rounded-lg border border-(--border) text-(--text-h) font-medium hover:bg-(--bg) transition"
          >
            {t('workout_reset')}
          </button>
        </div>
      )}
    </div>
  );
}