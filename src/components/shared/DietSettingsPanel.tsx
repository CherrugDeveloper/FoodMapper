import { useMemo } from 'react';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import { EnableToggle } from './EnableToggle';
import { SettingSelect } from '../workout/SettingSelect';
import type { DietGoal, AllergenKey } from '../../utils/nutritionEngine';
import type { SyncedActivityLevel } from '../../hooks/useWorkoutPlan';

const ALL_CONDITIONS = [
  'celiac',
  'diabetes_type1',
  'diabetes_type2',
  'hypertension',
  'pregnancy',
  'menopause',
  'pcos',
  'hyperthyroidism',
] as const;

const DIABETES_CONDITIONS = ['diabetes_type1', 'diabetes_type2'] as const;
const THYROID_CONDITIONS = ['hyperthyroidism', 'hypothyroidism'] as const;

const FEMALE_ONLY_CONDITIONS = ['pregnancy', 'menopause', 'pcos'] as const;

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

// Options for activity level dropdown
const activityLevelOptions: { value: SyncedActivityLevel; label: string }[] = [
  { value: 'sedentary', label: 'workout_activity_sedentary' },
  { value: 'lightly_active', label: 'workout_activity_light' },
  { value: 'moderately_active', label: 'workout_activity_moderate' },
  { value: 'very_active', label: 'workout_activity_very' },
];

interface DietSettingsPanelProps {
  isDietEnabled: boolean;
  setIsDietEnabled: (enabled: boolean) => void;
  // Nuove props per activityLevel sincronizzato
  activityLevel: SyncedActivityLevel;
  onActivityLevelChange: (level: SyncedActivityLevel) => void;
  ibsType: 'none' | 'unknown' | 'IBS-D' | 'IBS-C' | 'IBS-M';
  onIbsTypeChange: (ibsType: 'none' | 'unknown' | 'IBS-D' | 'IBS-C' | 'IBS-M') => void;
  dietGoal: DietGoal;
  onDietGoalChange: (goal: DietGoal) => void;
  mealCount: number;
  onMealCountChange: (count: number) => void;
  conditions: readonly string[];
  onConditionToggle: (conditions: readonly string[]) => void;
  allergens: readonly string[];
  onAllergenToggle: (allergens: readonly string[]) => void;
  biologicalSex: 'male' | 'female';
  bioHacking: boolean;
  onBioHackingToggle: () => void;
}

export default function DietSettingsPanel({
  isDietEnabled,
  setIsDietEnabled,
  activityLevel,
  onActivityLevelChange,
  ibsType,
  onIbsTypeChange,
  dietGoal,
  onDietGoalChange,
  mealCount,
  onMealCountChange,
  conditions,
  onConditionToggle,
  allergens,
  onAllergenToggle,
  biologicalSex,
  bioHacking,
  onBioHackingToggle,
}: DietSettingsPanelProps) {
  const { t } = useSafeTranslation();
  
  const safeT = (key: string, options?: { defaultValue?: string; [key: string]: unknown }) => {
    if (!t) return options?.defaultValue ?? key;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  const dietGoals: DietGoal[] = ['maintenance', 'deficit', 'surplus'];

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
  }, [t]);

  const visibleConditions = useMemo(() => {
    return (ALL_CONDITIONS as readonly string[]).filter(condition => {
      if ((FEMALE_ONLY_CONDITIONS as readonly string[]).includes(condition)) {
        return biologicalSex === 'female';
      }
      return true;
    });
  }, [biologicalSex]);

  return (
    <div className="p-4 rounded-xl border border-(--border) bg-(--code-bg) mb-6 space-y-4">
      {/* Activity Level - Sempre visibile, prima del toggle */}
      <SettingSelect
        id="activity-level-select"
        dataTestId="activity-level-select"
        label="workout_activity_level"
        value={activityLevel}
        onChange={(value) => onActivityLevelChange(value as SyncedActivityLevel)}
        options={activityLevelOptions}
        infoKey="workout_activity_level"
      />

      {/* Toggle Abilitazione Dieta */}
      <EnableToggle
        checked={isDietEnabled}
        onChange={setIsDietEnabled}
        label="workout_enable_diet"
        infoKey="workout_enable_diet"
      />

      {/* Sezioni condizionali della dieta */}
      {isDietEnabled && (
        <>
          {/* IBS Type */}
          <div className="w-full">
            <label className="flex items-center gap-1.5 text-sm font-medium text-(--text) min-h-6 mb-1">
              {safeT('calc_ibs', { defaultValue: 'IBS' })}
              <InfoPopup infoKey="calc_ibs" className="shrink-0" />
            </label>
            <select
              name="ibsType"
              value={ibsType}
              onChange={(e) => onIbsTypeChange(e.target.value as typeof ibsType)}
              className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none pr-10"
            >
              <option value="none">{safeT('calc_ibs_none', { defaultValue: 'Nessuno' })}</option>
              <option value="unknown">{safeT('calc_ibs_unknown', { defaultValue: 'Sconosciuto' })}</option>
              <option value="IBS-D">{safeT('calc_ibs_d', { defaultValue: 'IBS-D' })}</option>
              <option value="IBS-C">{safeT('calc_ibs_c', { defaultValue: 'IBS-C' })}</option>
              <option value="IBS-M">{safeT('calc_ibs_m', { defaultValue: 'IBS-M' })}</option>
            </select>
          </div>

          {/* Diet Goal */}
          <div className="w-full">
            <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
              {safeT('calc_diet_goal', { defaultValue: 'Obiettivo dietetico' })}
              <InfoPopup infoKey="diet_goal" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {dietGoals.map(goal => {
                const isSelected = dietGoal === goal;
                return (
                  <button
                    type="button"
                    key={goal}
                    onClick={() => onDietGoalChange(goal)}
                    aria-pressed={isSelected}
                    className={`px-3 py-3 rounded-xl text-sm font-semibold text-center border transition-all cursor-pointer min-h-11 ${
                      isSelected
                        ? 'bg-(--accent-bg) border-(--accent) text-(--accent)'
                        : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
                    }`}
                  >
                    {safeT(`calc_diet_goal_${goal}`, { defaultValue: goal.charAt(0).toUpperCase() + goal.slice(1) })}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Meal Count */}
          <div className="w-full">
            <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
              {safeT('diet_meal_count', { defaultValue: 'Pasti/giorno' })}
              <InfoPopup infoKey="diet_meal_count" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
            </label>
            <div className="grid grid-cols-7 sm:grid-cols-7 gap-2">
              {mealCountOptions.map(item => {
                const isSelected = mealCount === item.count;
                const isRecommended = item.recommended === true;
                return (
                  <button
                    type="button"
                    key={item.count}
                    onClick={() => onMealCountChange(item.count)}
                    aria-pressed={isSelected}
                    className={`px-3 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all border cursor-pointer flex flex-col items-center justify-center text-center min-h-12 relative ${
                      isSelected
                        ? 'bg-(--accent) text-white border-(--accent) shadow-md'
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

          {/* Conditions */}
          <div>
            <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
              {safeT('calc_conditions', { defaultValue: 'Condizioni' })}
              <InfoPopup infoKey="calc_conditions" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5 max-w-full">
              {visibleConditions.map(condition => {
                const isChecked = conditions.includes(condition);
                return (
                  <button
                    type="button"
                    key={condition}
                    onClick={() => {
                      const isChecked = conditions.includes(condition);
                      let nextConditions: string[] = isChecked
                        ? conditions.filter(c => c !== condition)
                        : [...conditions, condition];
      
                      // Ipertiroidismo e ipotiroidismo sono mutuamente esclusivi
                      if (!isChecked && (THYROID_CONDITIONS as readonly string[]).includes(condition)) {
                        const otherThyroid = THYROID_CONDITIONS.find(c => c !== condition);
                        if (otherThyroid) {
                          nextConditions = nextConditions.filter(c => c !== otherThyroid);
                        }
                      }
      
                      // Diabete tipo 1 e tipo 2 sono mutuamente esclusivi
                      if (!isChecked && (DIABETES_CONDITIONS as readonly string[]).includes(condition)) {
                        const otherDiabetes = DIABETES_CONDITIONS.find(c => c !== condition);
                        if (otherDiabetes) {
                          nextConditions = nextConditions.filter(c => c !== otherDiabetes);
                        }
                      }
                      onConditionToggle(nextConditions);
                    }}
                    aria-pressed={isChecked}
                    className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all text-center justify-center flex items-center gap-2 border cursor-pointer ${
                      isChecked
                        ? 'bg-(--accent-bg) border-(--accent) text-(--accent) font-semibold shadow-xs'
                        : 'bg-(--surface) border-(--border) text-(--text) hover:border-(--accent)'
                    }`}
                  >
                    <span className="min-w-0">{safeT(`conditions.${condition}`, { defaultValue: condition })}</span>
                    <span onClick={(e) => { e.stopPropagation(); }} onPointerDown={(e) => { e.stopPropagation(); }} className="inline-flex shrink-0">
                      <InfoPopup infoKey={`condition_${condition}`} className="shrink-0" buttonClassName={isChecked ? 'bg-(--accent) text-white rounded-full p-0.5' : 'bg-(--accent-bg)/50 text-(--accent) hover:bg-(--accent-bg) rounded-full p-0.5'} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Allergens */}
          <div>
            <label className="flex items-center gap-1 text-sm font-medium text-(--text) min-h-6 mb-2">
              {safeT('calc_allergens_title', { defaultValue: 'Allergeni' })}
              <InfoPopup infoKey="calc_allergens_title" className="ml-1 shrink-0" buttonClassName="text-(--accent) hover:text-(--accent-hover) transition-colors" />
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 max-w-full">
              {ALLERGENS.map(allergen => {
                const isChecked = allergens.includes(allergen);
                return (
                  <button
                    type="button"
                    key={allergen}
                    onClick={() => {
                      const isChecked = allergens.includes(allergen);
                      const nextAllergens = isChecked
                        ? allergens.filter(a => a !== allergen)
                        : [...allergens, allergen];
                      onAllergenToggle(nextAllergens);
                    }}
                    aria-pressed={isChecked}
                    className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all text-center justify-center flex items-center gap-2 border cursor-pointer min-h-11 ${
                      isChecked
                        ? 'bg-(--accent-bg) border-(--accent) text-(--accent) font-semibold shadow-lg hover:bg-(--accent-bg) ring-2 ring-(--accent)/50'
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

          {/* BioHacking */}
          <div>
            <button
              type="button"
              onClick={onBioHackingToggle}
              aria-pressed={bioHacking}
              className={`w-full px-3 py-3 rounded-xl text-sm font-semibold text-left border transition-all cursor-pointer flex items-center gap-2 min-h-11 ${
                bioHacking
                  ? 'bg-purple-500/10 border-purple-500 text-purple-600 dark:text-purple-300'
                  : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
              }`}
            >
              <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 ${
                bioHacking ? 'bg-purple-500 border-purple-500 text-white' : 'border-(--border)'
              }`}>
                {bioHacking && '✓'}
              </span>
              <span className="flex items-center gap-2 min-w-0 flex-1">
                <span className="truncate min-w-0">{safeT('calc_bio_hacking', { defaultValue: 'Biohacking' })}</span>
                <span onClick={(e) => { e.stopPropagation(); }} onPointerDown={(e) => { e.stopPropagation(); }} className="inline-flex shrink-0">
                  <InfoPopup infoKey="bio_hacking" className="shrink-0" />
                </span>
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
