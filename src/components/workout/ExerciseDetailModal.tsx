import { useEffect, useRef } from 'react';
import { getExerciseGifUrl, getVideoEmbedUrl } from '../../utils/exerciseGifHelpers';
import { getExerciseById } from '../../utils/workoutData';
import { getExerciseAttribution } from '../../utils/exerciseImageMetadata';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import type { ExerciseInfo } from '../../utils/workoutData';

interface ExerciseDetailModalProps {
  exerciseId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ExerciseDetailModal({
  exerciseId,
  isOpen,
  onClose,
}: ExerciseDetailModalProps) {
  const { t } = useSafeTranslation();
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const exercise = getExerciseById(exerciseId);
  const gifUrls = getExerciseGifUrl(exerciseId);
  const embedUrl = getVideoEmbedUrl(exercise?.videoUrl);
  const exerciseAttribution = getExerciseAttribution(exerciseId);

  // Helper sicuro per fallback annidati
  const getTranslationWithFallback = (keys: string[], staticFallback: string) => {
    if (!t) return staticFallback;
    for (const key of keys) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = (t as any)(key);
      if (result && result !== key) return result;
    }
    return staticFallback;
  };

  // Safe translate function for concurrent mode
  const safeT = (key: string, options?: { defaultValue?: string; [key: string]: unknown }) => {
    if (!t) return options?.defaultValue ?? key;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  // Chiudi con ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === overlayRef.current) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    overlayRef.current?.addEventListener('click', handleOverlayClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      overlayRef.current?.removeEventListener('click', handleOverlayClick);
    };
  }, [isOpen, onClose]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      modalRef.current?.focus();
    }
  }, [isOpen]);

  // Non renderizzare nulla se è chiuso
  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
      aria-label="Dettaglio esercizio"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={safeT(`workout_${exerciseId}_name`, {
          defaultValue: exercise?.name ?? exerciseId,
        })}
        className="relative bg-(--bg) rounded-xl max-w-4xl w-full mx-auto focus:outline-none"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
          aria-label={safeT('workout_close_modal', { defaultValue: 'Chiudi' })}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-6 md:p-8">
          {/* Media Section - GIF or Video */}
          <div className="space-y-3">
            <div className="w-full aspect-square rounded-lg overflow-hidden bg-(--bg) border border-(--border) flex items-center justify-center">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={safeT(`workout_${exerciseId}_name`, {
                    defaultValue: exercise?.name ?? exerciseId,
                  })}
                  className="w-full h-full object-contain"
                  frameBorder={0}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  loading="lazy"
                />
              ) : gifUrls ? (
                <img
                  src={gifUrls.gif}
                  alt={safeT(`workout_${exerciseId}_name`, {
                    defaultValue: exercise?.name ?? exerciseId,
                  })}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = gifUrls.fallback;
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-center text-(--text) px-4">
                    {safeT(`workout_${exerciseId}_name`, { defaultValue: exercise?.name ?? exerciseId })}
                  </span>
                </div>
              )}
            </div>

            {exerciseAttribution && (
              <div
                className="text-xs text-(--text) opacity-70 px-2"
                dangerouslySetInnerHTML={{ __html: exerciseAttribution }}
              />
            )}
          </div>

          {/* Content Section */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {/* Header */}
            <div>
              <h2 className="text-2xl font-bold text-(--text-h) mb-1">
                {safeT(`workout_${exerciseId}_name`, { defaultValue: exercise?.name ?? exerciseId })}
              </h2>
              {exercise && (
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-0.5 text-xs rounded bg-(--accent) text-white">
                    {getTranslationWithFallback(
                      [`workout_category_${exercise.category}`, `workout_category_${exercise.category}_label`],
                      exercise.category,
                    )}
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded bg-(--code-bg) border border-(--border) text-(--text)">
                    {getTranslationWithFallback(
                      [`workout_difficulty_${exercise.difficulty}`, `workout_difficulty_${exercise.difficulty}_label`],
                      exercise.difficulty,
                    )}
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded bg-(--code-bg) border border-(--border) text-(--text)">
                    {getTranslationWithFallback(
                      [`workout_intensity_${exercise.intensity}`, `workout_intensity_${exercise.intensity}_label`],
                      exercise.intensity,
                    )}
                  </span>
                  <span className="px-2 py-0.5 text-xs rounded bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                    {safeT(`workout_type_${exercise.type}`, { defaultValue: exercise.type.toUpperCase() })}
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-(--text-h) mb-2">
                {safeT('workout_description')}
              </h3>
              <p className="text-sm text-(--text) leading-relaxed">
                {getTranslationWithFallback(
                  [
                    `workout_${exerciseId}_desc`,
                    `workout_${exerciseId}_instructions`,
                    `workout_no_instructions`,
                  ],
                  safeT('workout_no_instructions', { defaultValue: 'Nessuna istruzione disponibile' }),
                )}
              </p>
            </div>

            {/* Steps */}
            <div>
              <h3 className="text-lg font-semibold text-(--text-h) mb-2">
                {safeT('workout_steps')}
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-sm text-(--text)">
                {(() => {
                  const steps = safeT(`workout_${exerciseId}_steps`, { returnObjects: true }) as unknown;
                  if (Array.isArray(steps)) {
                    return steps.map((step, i) => <li key={i}>{step}</li>);
                  }
                  // Fallback: mostra i passi se disponibili
                  if (exercise?.steps && exercise.steps.length > 0) {
                    return exercise.steps.map((step, i) => <li key={i}>{step}</li>);
                  }
                  return <li>{safeT('workout_no_steps', { defaultValue: 'Nessun passo disponibile' })}</li>;
                })()}
              </ol>
            </div>

            {/* Equipment */}
            {exercise?.equipment && exercise.equipment.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-(--text-h) mb-2">
                  {safeT('workout_equipment', { defaultValue: 'Attrezzatura' })}
                </h3>
                <p className="text-sm text-(--text)">
                  {getTranslationWithFallback(
                    [`workout_${exerciseId}_equipment`],
                    exercise.equipment.join(', '),
                  )}
                </p>
              </div>
            )}

            {/* Duration input */}
            <div className="pt-4 border-t border-(--border)/50">
              <label className="block text-sm font-medium text-(--text) mb-2">
                {safeT('workout_duration', { defaultValue: 'Durata' })}
              </label>
              <p className="text-sm text-(--text-h) bg-(--code-bg) rounded px-3 py-2">
                {safeT('workout_duration_placeholder', { defaultValue: '30 min' })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}