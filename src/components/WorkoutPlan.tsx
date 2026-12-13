import { useWorkoutPlan } from '../hooks/useWorkoutPlan';
import WorkoutDayCard from './workout/WorkoutDayCard';
import { useSafeTranslation } from '../hooks/useSafeTranslation';

export default function WorkoutPlan() {
  const { t } = useSafeTranslation();
  const {
    filter,
    workoutPlan,
    currentDay,
    filteredExerciseIds,
    setCurrentDay,
    handleExerciseChange,
    handleDurationChange,
    handleNoteChange,
    handleExcludeExercise,
    handleGoToDiet,
    handleGoToCalculator,
    userData,
    isWorkoutEnabled,
  } = useWorkoutPlan();

  // Return null when workout is disabled to hide the page completely
  if (!isWorkoutEnabled) {
    return null;
  }

  const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 text-left">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-(--text-h)">{t('workout_title')}</h2>
        {isWorkoutEnabled && (
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <button
              onClick={handleGoToCalculator}
              className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition text-xs sm:text-sm"
            >
              {t('workout_go_to_calculator')}
            </button>
            <button
              onClick={handleGoToDiet}
              className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) font-medium hover:border-(--accent) hover:text-(--accent) transition text-xs sm:text-sm"
            >
              {t('workout_go_to_diet', { defaultValue: 'Vai alla dieta' })}
            </button>
          </div>
        )}
      </div>

      {/* Weekly Plan */}
      <div className="space-y-6">
        {DAYS.map(day => (
          <WorkoutDayCard
            key={day}
            day={day}
            plan={workoutPlan[day]}
            filter={filter}
            filteredExerciseIds={filteredExerciseIds}
            userData={userData}
            onExerciseChange={handleExerciseChange}
            onDurationChange={handleDurationChange}
            onNoteChange={handleNoteChange}
            onExcludeExercise={handleExcludeExercise}
          />
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-(--border)">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-sm text-(--text)">
            {t('workout_current_day', { day: DAYS.indexOf(currentDay) + 1, total: DAYS.length })}
          </span>
          <div className="flex space-x-3">
            <button
              onClick={() => {
                const currentIndex = DAYS.indexOf(currentDay);
                const prevIndex = (currentIndex - 1 + DAYS.length) % DAYS.length;
                setCurrentDay(DAYS[prevIndex]);
              }}
              className="px-3 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition"
              aria-label={t('workout_prev_day')}
            >
              ‹
            </button>
            <button
              onClick={() => {
                const currentIndex = DAYS.indexOf(currentDay);
                const nextIndex = (currentIndex + 1) % DAYS.length;
                setCurrentDay(DAYS[nextIndex]);
              }}
              className="px-3 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition"
              aria-label={t('workout_next_day')}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
