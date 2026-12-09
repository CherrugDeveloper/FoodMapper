import type { WeeklyWorkoutPlan } from '../../utils/workoutData';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';

interface WorkoutSummaryProps {
  generatedPlan: WeeklyWorkoutPlan | null;
  settings: {
    intensity: string;
    compensateCalories: boolean;
  };
  suggestion?: {
    reasonKey: string;
    lowImpact: boolean;
  };
  calcResults?: {
    targetCaloriesKcal: number;
  } | null;
  userData?: {
    weightKg: number;
    activityLevel?: string;
  } | null;
  weeklyCaloriesBurned?: number;
}

export default function WorkoutSummary({
  generatedPlan,
  settings,
  suggestion,
  calcResults,
  userData,
  weeklyCaloriesBurned = 0,
}: WorkoutSummaryProps) {
  const { t } = useSafeTranslation();

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  return (
    <div className="mt-8 p-4 rounded-xl border border-(--accent) bg-(--accent)/5">
      {/* Suggestion Section - Spostata in cima */}
      <div className="p-4 rounded-xl border border-(--border) bg-(--code-bg) mb-6">
        <div className="text-sm text-(--text) space-y-1">
          <p className="font-medium text-(--text-h)">{safeT('workout_suggestion_title')}</p>
          <p>{safeT(suggestion?.reasonKey ?? 'workout_suggestion_no_data')}</p>
          {calcResults && userData && (
            <>
              <p className="text-xs opacity-80">
                {safeT('workout_suggestion_metrics', {
                  kcal: calcResults.targetCaloriesKcal,
                  activity: safeT(`calc_act_${{
                    sedentary: 'sed',
                    lightly_active: 'light',
                    moderately_active: 'mod',
                    very_active: 'very'
                  }[userData.activityLevel] ?? 'sed'}`)
                })}
              </p>
              {suggestion?.lowImpact && (
                <p className="text-xs text-(--accent) font-medium">
                  {safeT('workout_suggestion_low_impact', { defaultValue: 'Consigliato per livello di intensità ridotto' })}
                </p>
              )}
            </>
          )}
          {userData && (
          <p className="text-xs text-(--text) font-medium">
            {safeT('workout_weekly_calories_burned', {
              calories: weeklyCaloriesBurned,
              defaultValue: `Calorie stimate settimana: {calories} kcal`
            })}
            {settings.compensateCalories && (
              <span className="ml-2 text-green-600">✓ {safeT('workout_compensated')}</span>
            )}
          </p>
          )}
        </div>
      </div>

      {/* Workout Generated Plan Summary */}
      {generatedPlan && (
        <div>
          <h3 className="font-semibold text-(--text-h) mb-2">{safeT('workout_generated_plan_summary')}</h3>
          <p className="text-sm text-(--text) mb-2">{safeT('workout_generated_plan_notes', { defaultValue: generatedPlan.notes })}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
            <div className="p-2 bg-(--bg) rounded">
              <span className="text-(--text)">{safeT('workout_sessions_per_week')}</span>
              <div className="font-bold text-(--accent)">{generatedPlan.totalSessionsPerWeek}</div>
            </div>
            <div className="p-2 bg-(--bg) rounded">
              <span className="text-(--text)">{safeT('workout_est_weekly_calories')}</span>
              <div className="font-bold text-(--accent)">{generatedPlan.estimatedWeeklyCaloriesBurned} {safeT('unit_kcal', { defaultValue: 'kcal' })}</div>
            </div>
            <div className="p-2 bg-(--bg) rounded">
              <span className="text-(--text)">{safeT('workout_avg_daily_calories')}</span>
              <div className="font-bold text-(--accent)">{Math.round(generatedPlan.estimatedWeeklyCaloriesBurned / generatedPlan.totalSessionsPerWeek)} {safeT('unit_kcal', { defaultValue: 'kcal' })}</div>
            </div>
            <div className="p-2 bg-(--bg) rounded">
              <span className="text-(--text)">{safeT('workout_plan_intensity', { defaultValue: 'Intensity' })}</span>
              <div className="font-bold text-(--accent)">{safeT(`workout_intensity_${settings.intensity}`, { defaultValue: safeT(`workout_intensity_${settings.intensity}_label`, { defaultValue: settings.intensity }) })}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}