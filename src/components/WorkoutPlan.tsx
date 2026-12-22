import { useState, useMemo } from 'react';
import { useWorkoutPlan } from '../hooks/useWorkoutPlan';
import WorkoutDayCard from './workout/WorkoutDayCard';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import WorkoutTimer from './workout/WorkoutTimer';

const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

export default function WorkoutPlan() {
  const { t } = useSafeTranslation();
  const {
    filter,
    workoutPlan,
    filteredExerciseIds,
    handleAddExercise,
    handleRemoveExercise,
    handleNoteChange,
    handleLoadChange,
    handleGoToDiet,
    handleGoToCalculator,
    userData,
    isWorkoutEnabled,
    settings,
    // Week navigation props
    weekIndex,
    totalWeeks,
    goToPreviousWeek,
    goToNextWeek,
  } = useWorkoutPlan();

  // Timer state
  const [showTimer, setShowTimer] = useState(false);

  // Costruisci l'elenco degli esercizi per il timer
  const timerExercises = useMemo(() => {
    return DAYS.map(day => {
      const dayPlan = workoutPlan[day];
      if (!dayPlan) return null;
      
      // Se ci sono esercizi specifici, usali; altrimenti crea un'entrata base
      if (dayPlan.exercises && dayPlan.exercises.length > 0) {
        return dayPlan.exercises.map(ex => ({
          exerciseId: ex.exerciseId,
          durationMin: ex.durationMin ?? settings.sessionDurationMin
        }));
      }
      
      // Esercizio singolo della giornata
      return [{
        exerciseId: dayPlan.exerciseId,
        durationMin: settings.sessionDurationMin
      }];
    }).filter(Boolean).flat() as Array<{ exerciseId: string; durationMin: number }>;
  }, [workoutPlan, settings.sessionDurationMin]);

  // Verifica se ci sono esercizi da eseguire
  const hasExercises = timerExercises.length > 0;

  // Return null when workout is disabled to hide the page completely
  if (!isWorkoutEnabled) {
    return null;
  }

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
            {hasExercises && (
              <button
                onClick={() => setShowTimer(true)}
                className="flex-1 sm:flex-none px-3 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) font-medium hover:border-(--accent) hover:text-(--accent) transition text-xs sm:text-sm"
              >
                {t('workout_start_session')}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm text-(--text-m)">
          {t('workout_week', { defaultValue: 'Settimana' })} {weekIndex + 1} {t('workout_of', { defaultValue: 'di' })} {totalWeeks}
        </div>
        <div className="flex gap-2">
          <button
            onClick={goToPreviousWeek}
            className="px-3 py-1 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition text-sm"
            aria-label={t('workout_prev_week', { defaultValue: 'Settimana precedente' })}
          >
            {t('workout_prev_week', { defaultValue: 'Precedente' })}
          </button>
          <button
            onClick={goToNextWeek}
            className="px-3 py-1 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition text-sm"
            aria-label={t('workout_next_week', { defaultValue: 'Settimana successiva' })}
          >
            {t('workout_next_week', { defaultValue: 'Successiva' })}
          </button>
        </div>
      </div>

      {/* Timer Modal */}
      {showTimer && (
        <WorkoutTimer
          exercises={timerExercises}
          onComplete={() => setShowTimer(false)}
          onClose={() => setShowTimer(false)}
        />
      )}

      {/* Weekly Plan */}
      <div className="space-y-6">
        {DAYS.map(day => {
          const dayPlan = workoutPlan[day];
          // Estrai il carico stimato del primo esercizio della giornata (se esiste)
          const currentLoadKg = dayPlan.exercises?.[0]?.estimatedLoadKg;
          return (
            <WorkoutDayCard
              key={day}
              day={day}
              plan={dayPlan}
              filter={filter}
              filteredExerciseIds={filteredExerciseIds}
              userData={userData}
              onAddExercise={handleAddExercise}
              onRemoveExercise={handleRemoveExercise}
              onNoteChange={handleNoteChange}
              onLoadChange={handleLoadChange}
              currentLoadKg={currentLoadKg}
              sessionDurationMin={settings.sessionDurationMin}
            />
          );
        })}
      </div>
    </div>
  );
}