import { useEffect, useState } from 'react';
import ExerciseFigure from '../ExerciseFigure';
import { getExerciseGifUrl, getVideoEmbedUrl } from '../../utils/exerciseGifHelpers';
import { parseDuration } from '../../hooks/useWorkoutPlan';
import type { DayKey, DayPlan } from '../../hooks/useWorkoutPlan';
import { getExerciseById, calculateExerciseCalories, type EquipmentFilter } from '../../utils/workoutData';
import { EDUCATIONAL_ARTICLES } from '../../utils/educationalData';
import { getExerciseAttribution, ensureExerciseMetadataLoaded } from '../../utils/exerciseImageMetadata';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';

interface WorkoutDayCardProps {
  day: DayKey;
  plan: DayPlan;
  filter: EquipmentFilter;
  filteredExerciseIds: string[];
  userData: { weightKg: number } | null;
  onExerciseChange: (day: DayKey, exerciseId: string) => void;
  onDurationChange: (day: DayKey, duration: string) => void;
  onNoteChange: (day: DayKey, note: string) => void;
  onExcludeExercise: (day: DayKey, exerciseId: string) => void;
}

export default function WorkoutDayCard({
  day,
  plan,
  filter,
  filteredExerciseIds,
  userData,
  onExerciseChange,
  onDurationChange,
  onNoteChange,
  onExcludeExercise,
}: WorkoutDayCardProps) {
  const { t } = useSafeTranslation();
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  // Helper sicuro per fallback annidati - evita la valutazione eager del defaultValue
  const getTranslationWithFallback = (keys: string[], staticFallback: string) => {
    if (!t) return staticFallback;
    for (const key of keys) {
      // Cast to any to avoid i18next's branded TFunction type issues
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = (t as any)(key);
      if (result && result !== key) return result;
    }
    return staticFallback;
  };

  const exerciseId = plan.exerciseId;
  const exercise = getExerciseById(exerciseId);
  const isCompatible = filter === 'all' ||
    (Array.isArray(filter)
      ? exercise?.equipment?.some(eq => filter.includes(eq))
      : exercise?.equipment?.includes(filter));
  const gifUrls = getExerciseGifUrl(exerciseId);
  const embedUrl = getVideoEmbedUrl(exercise?.videoUrl);
  const durationMin = parseDuration(plan.duration);
  const caloriesBurned = userData ? calculateExerciseCalories(exerciseId, userData.weightKg, durationMin) : 0;
  const exerciseAttribution = getExerciseAttribution(exerciseId);

  // Carica metadati al montaggio
  useEffect(() => {
    ensureExerciseMetadataLoaded();
  }, []);

  return (
  <div className="p-4 sm:p-5 rounded-xl border border-(--border) bg-(--code-bg)">
    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
      <div className="min-w-0 flex-1">
        <h3 className="text-base sm:text-lg font-semibold text-(--text-h)">{safeT(`days.${day}`)}</h3>
        <div className="flex justify-between items-center gap-2">
          <p className="text-sm text-(--text)">{safeT(`workout_activity_${plan.activity}`, { defaultValue: plan.activity })}</p>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-xs text-(--accent) hover:underline"
          >
            {isEditing ? safeT('workout_done') : safeT('workout_edit')}
          </button>
        </div>
        {!isCompatible && (
          <p className="text-xs text-(--accent) mt-1">{safeT('workout_incompatible_filter', { defaultValue: 'Esercizio non compatibile' })}</p>
        )}
        {userData && (
          <p className="text-xs text-(--accent) font-medium mt-1">
            {safeT('workout_calories_burned', { defaultValue: '🔥 ~{calories} kcal', calories: caloriesBurned })}
          </p>
        )}
      </div>
    </div>

    {/* Dropdown and Duration Select - visible only in edit mode */}
    {isEditing && (
      <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2 sm:gap-3 mb-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={exerciseId}
            onChange={(e) => onExerciseChange(day, e.target.value)}
            className="w-full sm:w-auto px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) text-sm"
          >
            {filteredExerciseIds.map(id => {
              const optionExercise = getExerciseById(id);
              return (
                <option key={id} value={id}>
                  {safeT(`workout_${id}_name`, { defaultValue: optionExercise?.name ?? id })}
                </option>
              );
            })}
          </select>
        </div>
        <input
          type="text"
          value={plan.duration}
          onChange={(e) => onDurationChange(day, e.target.value)}
          className="w-full sm:w-auto px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) text-sm"
          placeholder={safeT('workout_duration_placeholder', { defaultValue: '30 min' })}
        />
      </div>
    )}

    {/* Main Exercise Section with GIF */}
      <div className="mt-4">
        <div className="flex items-start gap-4">
          <div className="w-24 h-24 rounded-lg overflow-hidden bg-(--bg) flex-shrink-0">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={safeT(`workout_${exerciseId}_name`, { defaultValue: exercise?.name ?? exerciseId })}
                className="w-full h-full object-contain"
                frameBorder={0}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            ) : gifUrls ? (
              <img
                src={gifUrls.gif}
                alt={safeT(`workout_${exerciseId}_name`, { defaultValue: exercise?.name ?? exerciseId })}
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = gifUrls.fallback;
                }}
              />
            ) : (
              <ExerciseFigure
                anim={exercise?.anim ?? 'free'}
                className="h-full w-full object-contain"
                useGif={false}
              />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-lg font-semibold text-(--text-h) mb-1">
              {safeT(`workout_${exerciseId}_name`, { defaultValue: exercise?.name ?? exerciseId })}
            </h4>
            {exerciseAttribution && (
              <div className="text-xs text-(--text) opacity-60 mb-2"
                dangerouslySetInnerHTML={{ __html: exerciseAttribution }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Extra Exercises Section */}
      {plan.exercises && plan.exercises.length > 1 && (
         <div className="mt-4 p-3 rounded-lg border border-(--border)/50 bg-(--bg)/50">
           <p className="text-xs font-medium text-(--text-h) mb-3">{safeT('workout_exercises_list', { defaultValue: 'Esercizi:' })}</p>
           <ul className="space-y-3">
             {plan.exercises.map((ex, idx) => {
               const extraExercise = getExerciseById(ex.exerciseId);
               const extraGifUrls = getExerciseGifUrl(ex.exerciseId);
               const extraEmbedUrl = getVideoEmbedUrl(extraExercise?.videoUrl);
               const extraAttribution = getExerciseAttribution(ex.exerciseId);
               const isExcluded = plan.excludedExerciseIds?.includes(ex.exerciseId);

               return (
                 <li key={idx} className={`flex items-start gap-3 ${isExcluded ? 'opacity-50' : ''}`}>
                   <button
                     onClick={() => onExcludeExercise(day, ex.exerciseId)}
                     className="mt-1 text-sm"
                     title={isExcluded ? safeT('workout_include_exercise') : safeT('workout_exclude_exercise')}
                   >
                     {isExcluded ? '✅' : '❌'}
                   </button>
                   <button
                     onClick={() => {
                        // TODO: Implement Step Modal/Navigation logic
                        console.log('Navigate to steps for:', ex.exerciseId);
                     }}
                     className="flex flex-1 items-start gap-3 text-left hover:bg-(--accent)/5 p-1 rounded transition"
                   >
                     {extraEmbedUrl || extraGifUrls ? (
                       <div className="w-16 h-16 rounded-lg overflow-hidden bg-(--bg) flex-shrink-0">
                         {extraEmbedUrl ? (
                           <iframe
                             src={extraEmbedUrl}
                             title={safeT(`workout_${ex.exerciseId}_name`, { defaultValue: extraExercise?.name ?? ex.exerciseId })}
                             className="w-full h-full object-contain"
                             frameBorder={0}
                             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                             allowFullScreen
                             loading="lazy"
                           />
                         ) : (
                           <img
                             src={extraGifUrls?.gif}
                             alt={safeT(`workout_${ex.exerciseId}_name`, { defaultValue: extraExercise?.name ?? ex.exerciseId })}
                             className="w-full h-full object-contain"
                             onError={(e) => {
                               (e.target as HTMLImageElement).src = extraGifUrls?.fallback ?? '/placeholder-exercise.png';
                             }}
                           />
                         )}
                       </div>
                     ) : (
                       <div className="w-16 h-16 rounded-lg overflow-hidden bg-(--bg) flex-shrink-0 flex items-center justify-center">
                         <span className="text-xs text-(--text) text-center px-1">
                           {extraExercise?.name ?? ex.exerciseId}
                         </span>
                       </div>
                     )}
                     <div className="flex-1 min-w-0">
                       <div className="flex justify-between items-start">
                         <span className="text-sm font-medium text-(--text-h)">
                           {safeT(`workout_${ex.exerciseId}_name`, { defaultValue: extraExercise?.name ?? ex.exerciseId })}
                         </span>
                         <span className="text-xs opacity-70 whitespace-nowrap ml-2">{ex.durationMin} min</span>
                       </div>
                       {extraAttribution && (
                         <div className="text-xs text-(--text) opacity-60 mt-1"
                           dangerouslySetInnerHTML={{ __html: extraAttribution }}
                         />
                       )}
                     </div>
                   </button>
                 </li>
               );
             })}
           </ul>
         </div>
       )}

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="text-sm text-(--text)">
          <button
            onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
            className="flex items-center gap-1 font-medium text-(--text-h) mb-1 hover:underline"
          >
            {safeT('workout_description')}
            {isDescriptionExpanded ? '▲' : '▼'}
          </button>
          {isDescriptionExpanded && (
            <>
              <p>{getTranslationWithFallback(
                [`workout_${exerciseId}_desc`, `workout_${exerciseId}_instructions`, `workout_no_instructions`
                ], safeT('workout_no_instructions', { defaultValue: 'Nessuna istruzione disponibile' }))}</p>
              {exercise && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 text-xs rounded bg-(--accent) text-white">
                    {getTranslationWithFallback(
                      [`workout_category_${exercise.category}`, `workout_category_${exercise.category}_label`],
                      exercise.category
                    )}
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded bg-(--code-bg) border border-(--border) text-(--text)">
                    {getTranslationWithFallback(
                      [`workout_difficulty_${exercise.difficulty}`, `workout_difficulty_${exercise.difficulty}_label`],
                      exercise.difficulty
                    )}
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded bg-(--code-bg) border border-(--border) text-(--text)">
                    {getTranslationWithFallback(
                      [`workout_intensity_${exercise.intensity}`, `workout_intensity_${exercise.intensity}_label`],
                      exercise.intensity
                    )}
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                    {safeT(`workout_type_${exercise.type}`, { defaultValue: exercise.type.toUpperCase() })}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
            <div className="text-sm text-(--text)">
              <p className="font-medium text-(--text-h) mb-1">{safeT('workout_steps')}</p>
              <ol className="list-decimal list-inside space-y-1">
                {(() => {
                  const steps = safeT(`workout_${exerciseId}_steps`, { returnObjects: true }) as unknown;
                  if (Array.isArray(steps)) {
                    return steps.map((step, i) => <li key={i}>{step}</li>);
                  }
                  return null;
                })()}
              </ol>
            </div>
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
    
          {/* Scientific Info Integration */}
          {exercise && (
            <div className="mt-3 p-3 rounded-xl bg-(--code-bg) border border-(--border) animate-fade-in">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const articleId = `workout_${exercise.id}_info`;
                    const foundArticle = EDUCATIONAL_ARTICLES.find(a => a.id === articleId);
                    if (foundArticle) {
                      window.open(`/educational/${articleId}`, '_blank');
                    }
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-(--accent) hover:bg-(--accent)/10 transition-all cursor-pointer"
                  aria-label="Visualizza informazioni scientifiche"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-5h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 7.5l3.134 5.318m0 0-3.134 5.318m0-10.636 3.134 5.318" />
                  </svg>
                  {safeT('hub_info')}
                </button>
                <span className="text-xs text-(--text) opacity-70">
                  {safeT(`workout_${exercise.id}_info_desc`, { defaultValue: 'Informazioni scientifiche sull\'esercizio' })}</span>
              </div>
            </div>
          )}
    </div>
  );
}