import { useEffect, useState } from 'react';
import { parseDuration } from '../../hooks/useWorkoutPlan';
import type { DayKey, DayPlan } from '../../hooks/useWorkoutPlan';
import { getExerciseById, calculateExerciseCalories, type EquipmentFilter, type PlannedExercise, formatSetsReps } from '../../utils/workoutData';
import { ensureExerciseMetadataLoaded } from '../../utils/exerciseImageMetadata';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import { getExerciseGifUrl, getVideoEmbedUrl } from '../../utils/exerciseGifHelpers';
import { getExerciseGifInfo } from '../../utils/exercisesDataset';
import { resolveDatasetId } from '../../utils/exerciseMappings';
import ExerciseDetailModal from './ExerciseDetailModal';

interface WorkoutDayCardProps {
  day: DayKey;
  plan: DayPlan;
  filter: EquipmentFilter;
  filteredExerciseIds: string[];
  userData: { weightKg: number } | null;
  onNoteChange: (day: DayKey, note: string) => void;
  onAddExercise: (day: DayKey, exerciseId: string, prescription: PlannedExercise) => void;
  onRemoveExercise: (day: DayKey, exerciseId: string) => void;
  sessionDurationMin?: number;
}

export default function WorkoutDayCard({
  day,
  plan,
  filter,
  filteredExerciseIds,
  userData,
  // onExerciseChange e onDurationChange non più usati - le logiche sono state spostate in Modal
  onNoteChange,
  onAddExercise,
  onRemoveExercise,
  sessionDurationMin = 30,
}: WorkoutDayCardProps) {
  const { t } = useSafeTranslation();
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const [modalMode, setModalMode] = useState<'view' | 'add' | 'edit'>('view');

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  // Calcola tutte le calorie degli esercizi del giorno
  // Usa plan.exercises se disponibile, altrimenti crea un array con il singolo esercizio
  const allExercises: PlannedExercise[] = plan.exercises?.length
    ? plan.exercises.map(ex => ({ ...ex, durationMin: ex.durationMin ?? parseDuration(plan.duration) }))
    : [{ exerciseId: plan.exerciseId, durationMin: parseDuration(plan.duration), order: 0 }];

  const weightKg = userData?.weightKg ?? 70;
  const totalCaloriesBurned = allExercises.reduce((total, ex) => {
    return total + calculateExerciseCalories(ex.exerciseId, weightKg, ex.durationMin);
  }, 0);

  const exerciseId = plan.exerciseId;
  const exercise = getExerciseById(exerciseId);
  const isCompatible = filter === 'all' ||
    (Array.isArray(filter)
      ? exercise?.equipment?.some(eq => filter.includes(eq))
      : exercise?.equipment?.includes(filter));

  // Carica metadati al montaggio
  useEffect(() => {
    ensureExerciseMetadataLoaded();
  }, []);

  const handleOpenModal = (id: string, mode: 'view' | 'add' | 'edit') => {
    setSelectedExerciseId(id);
    setModalMode(mode);
  };

  const handleCloseModal = () => {
    setSelectedExerciseId(null);
    setModalMode('view');
  };

  const handleSaveExercise = (exercise: PlannedExercise) => {
    if (modalMode === 'add') {
      onAddExercise(day, exercise.exerciseId, exercise);
    } else if (modalMode === 'edit' && selectedExerciseId) {
      // Per modifica, rimuoviamo il vecchio e aggiungiamo il nuovo
      onRemoveExercise(day, selectedExerciseId);
      onAddExercise(day, exercise.exerciseId, exercise);
    }
    handleCloseModal();
  };

  return (
    <>
      <div className="p-4 sm:p-5 rounded-xl border border-(--border) bg-(--code-bg)">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-semibold text-(--text-h)">{safeT(`days.${day}`)}</h3>
            {!isCompatible && (
              <p className="text-xs text-(--accent) mt-1">{safeT('workout_incompatible_filter', { defaultValue: 'Esercizio non compatibile' })}</p>
            )}
            <p className="text-xs text-(--accent) font-medium mt-1">
              {safeT('workout_calories_burned', { defaultValue: '🔥 ~{calories} kcal', calories: totalCaloriesBurned })}
            </p>
          </div>
        </div>

        {/* Tasto Aggiungi Esercizio */}
        <button
          onClick={() => handleOpenModal('ADD_NEW', 'add')}
          className="w-full py-2 px-4 rounded-lg border border-dashed border-(--border) text-(--accent) hover:bg-(--accent)/10 transition text-sm font-medium flex items-center justify-center gap-2 mb-4"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {safeT('workout_add_exercise', { defaultValue: 'Aggiungi esercizio' })}
        </button>

        {/* Unified Exercises List */}
        <div className="mt-4 space-y-3">
          {allExercises.map((ex, idx) => {
            const exData = getExerciseById(ex.exerciseId);
            const isExcluded = plan.excludedExerciseIds?.includes(ex.exerciseId);

            return (
              <div
                key={`${ex.exerciseId}-${idx}`}
                className={`flex items-start gap-3 p-3 rounded-lg border border-(--border) hover:bg-(--accent)/5 transition text-left ${isExcluded ? 'opacity-50' : ''}`}
              >
                <button
                  onClick={() => handleOpenModal(ex.exerciseId, 'edit')}
                  className="flex-1 flex items-start gap-3"
                >
                  {(() => {
                    // Prima prova il lookup manuale, poi quello dal dataset GymVisual con risoluzione ID
                    const resolvedId = resolveDatasetId(ex.exerciseId);
                    const exGifUrls = getExerciseGifUrl(ex.exerciseId) || getExerciseGifUrl(resolvedId);
                    const datasetGifInfo = getExerciseGifInfo(ex.exerciseId) || getExerciseGifInfo(resolvedId);
                    const directGifUrl = exData?.gifUrl;
                    const finalGifUrls = exGifUrls || datasetGifInfo || (directGifUrl ? { gif: directGifUrl, fallback: directGifUrl } : null);
                    const exEmbedUrl = getVideoEmbedUrl(exData?.videoUrl);

                    return exEmbedUrl || finalGifUrls ? (
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-(--bg) flex-shrink-0">
                        {exEmbedUrl ? (
                          <iframe
                            src={exEmbedUrl}
                            title={safeT(`workout_${ex.exerciseId}_name`, { defaultValue: exData?.name ?? ex.exerciseId })}
                            className="w-full h-full object-contain"
                            frameBorder={0}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowFullScreen
                            loading="lazy"
                          />
                        ) : (
                          <img
                            src={finalGifUrls?.gif}
                            alt={safeT(`workout_${ex.exerciseId}_name`, { defaultValue: exData?.name ?? ex.exerciseId })}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = finalGifUrls?.fallback ?? '/placeholder-exercise.png';
                            }}
                          />
                        )}
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-(--bg) flex items-center justify-center text-xs text-(--text) px-1 shrink-0">
                        {exData?.name ?? ex.exerciseId}
                      </div>
                    );
                  })()}
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-(--text-h) block truncate">
                      {safeT(`workout_${ex.exerciseId}_name`, { defaultValue: exData?.name ?? ex.exerciseId })}
                    </span>
                    <span className="text-xs opacity-70 block mt-0.5">
                      {exData?.recommendedSetsReps ? formatSetsReps(exData.recommendedSetsReps) : (ex.durationMin ? `${ex.durationMin} min` : '')}
                    </span>
                    {/* Carico stimato - visualizzazione separata */}
                    {ex.estimatedLoadKg && ex.estimatedLoadKg > 0 && (
                      <span className="text-xs opacity-60 block mt-0.25 text-(--text)">
                        {ex.estimatedLoadKg} kg
                      </span>
                    )}
                  </div>
                </button>
                
                {/* Remove button */}
                <button
                  onClick={() => onRemoveExercise(day, ex.exerciseId)}
                  className="p-1.5 rounded-full hover:bg-red-500/10 text-red-500 transition-colors shrink-0"
                  aria-label={safeT('workout_remove_exercise', { defaultValue: 'Rimuovi esercizio' })}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-(--text) mb-2">
            {safeT('workout_note')}
          </label>
          <textarea
            value={plan.note || ''}
            onChange={(e) => onNoteChange(day, e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) h-20 resize-none"
            placeholder={safeT('workout_note_placeholder', { defaultValue: 'Note...' })}
          />
        </div>
      </div>

      {/* Modal for Exercise Details */}
      {selectedExerciseId && (
        <ExerciseDetailModal
          exerciseId={selectedExerciseId === 'ADD_NEW' ? '' : selectedExerciseId}
          isOpen={!!selectedExerciseId}
          onClose={handleCloseModal}
          mode={modalMode}
          onSave={handleSaveExercise}
          filteredExerciseIds={filteredExerciseIds}
          filter={filter}
          sessionDurationMin={sessionDurationMin}
        />
      )}
    </>
  );
}