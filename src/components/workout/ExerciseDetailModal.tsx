import { useEffect, useRef, useState } from 'react';
import { getExerciseGifUrl, getVideoEmbedUrl } from '../../utils/exerciseGifHelpers';
import { getExerciseGifInfo } from '../../utils/exercisesDataset';
import { resolveDatasetId } from '../../utils/exerciseMappings';
import { getExerciseById, getAllExerciseIds, type EquipmentFilter, type PlannedExercise, formatSetsReps } from '../../utils/workoutData';
import { getExerciseAttribution } from '../../utils/exerciseImageMetadata';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import { MultiSelect } from './MultiSelect';

interface ExerciseDetailModalProps {
  exerciseId: string;
  isOpen: boolean;
  onClose: () => void;
  mode?: 'view' | 'add' | 'edit';
  onSave?: (exercise: PlannedExercise) => void;
  filteredExerciseIds?: string[];
  filter?: EquipmentFilter;
}

export default function ExerciseDetailModal({
  exerciseId,
  isOpen,
  onClose,
  mode = 'view',
  onSave,
  filteredExerciseIds = [],
  filter = 'all',
}: ExerciseDetailModalProps) {
  const { t } = useSafeTranslation();
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(exerciseId);
  const [durationMin, setDurationMin] = useState<number>(30);
  const [sets, setSets] = useState<number>(3);
  const [reps, setReps] = useState<string>('10-12');
  const [restSec, setRestSec] = useState<number>(90);
  const [holdSec, setHoldSec] = useState<number>(30);
  const [estimatedLoadKg, setEstimatedLoadKg] = useState<number>(0);
  const [showExerciseList, setShowExerciseList] = useState<boolean>(mode === 'add');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  
    // Helper sicuro per fallback annidati (definiti prima dell'uso nei filtri)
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
  
    const exercise = getExerciseById(selectedExerciseId);
    
    // Apply filter if provided
    const availableExerciseIds = filteredExerciseIds.length > 0
      ? filteredExerciseIds
      : getAllExerciseIds();
    
    const allExercises = availableExerciseIds
      .map(id => getExerciseById(id))
      .filter((ex): ex is NonNullable<typeof ex> => ex !== undefined);
  
    // Applica ricerca testuale e filtro categoria
    const filteredExercises = allExercises.filter((ex) => {
      // Ricerca testuale sul nome tradotto o sull'ID
      const translatedName = safeT(`workout_${ex.id}_name`, { defaultValue: ex.name });
      const matchesSearch = searchQuery.trim() === '' ||
        translatedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ex.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ex.name.toLowerCase().includes(searchQuery.toLowerCase());
  
      // Filtro categoria
      const matchesCategory = categoryFilter.length === 0 || categoryFilter.includes(ex.category);
  
      return matchesSearch && matchesCategory;
    });
  
    // Estrai categorie uniche per il filtro
    const uniqueCategories = Array.from(new Set(allExercises.map(ex => ex.category)));
  

  // Chiudi con ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleOverlayClick = (e: MouseEvent) => {
      if (e.target === overlayRef.current) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    overlayRef.current?.addEventListener('click', handleOverlayClick as EventListener);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      overlayRef.current?.removeEventListener('click', handleOverlayClick as EventListener);
    };
  }, [isOpen, onClose]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      modalRef.current?.focus();
      if (mode !== 'view') {
        setDurationMin(30);
      }
    }
  }, [isOpen, mode]);

  // Non renderizzare nulla se è chiuso
  if (!isOpen) return null;

  // In modalità ADD, mostra l'elenco degli esercizi
  if (showExerciseList) {
    return (
      <div
        ref={overlayRef}
        className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
        aria-label="Seleziona esercizio"
      >
        <div
          ref={modalRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={safeT('workout_select_exercise', { defaultValue: 'Seleziona esercizio' })}
          className="relative bg-(--bg) rounded-xl max-w-md w-full mx-auto focus:outline-none max-h-[80vh] flex flex-col"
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

          <div className="p-6 overflow-y-auto">
          <h2 className="text-xl font-bold text-(--text-h) mb-4">
            {safeT('workout_select_exercise', { defaultValue: 'Seleziona esercizio' })}
          </h2>
          
          {/* Campo di ricerca */}
          <div className="mb-3">
            <input
              type="text"
              placeholder={safeT('workout_search_exercises', { defaultValue: 'Cerca esercizi...' })}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
            />
          </div>

          {/* Filtro per categoria */}
          <div className="mb-3">
            <MultiSelect
              id="category-filter-modal"
              label={safeT('workout_filter_by_category', { defaultValue: 'Filtra per categoria' })}
              options={uniqueCategories.map(cat => ({ value: cat, label: safeT(`workout_category_${cat}`, { defaultValue: cat }), disabled: false }))}
              selected={categoryFilter}
              onChange={setCategoryFilter}
            />
          </div>

          <div className="space-y-2 max-h-[60vh] overflow-y-auto">
              {filteredExercises.map((ex) => {
                const resolvedId = resolveDatasetId(ex.id);
                const gifUrls = getExerciseGifInfo(ex.id) || getExerciseGifInfo(resolvedId) || getExerciseGifUrl(ex.id) || getExerciseGifUrl(resolvedId) || (ex.gifUrl ? { gif: ex.gifUrl, fallback: ex.gifUrl } : null);
                const embedUrl = getVideoEmbedUrl(ex.videoUrl);
                const isCompatible = filter === 'all' ||
                  (Array.isArray(filter)
                    ? ex.equipment.some(eq => filter.includes(eq))
                    : ex.equipment.includes(filter));

                return (
                  <button
                    key={ex.id}
                    onClick={() => {
                      setSelectedExerciseId(ex.id);
                      setDurationMin(ex.recommendedDurationMin || 30);
                      setShowExerciseList(false);
                    }}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg border border-(--border) hover:bg-(--accent)/5 transition text-left ${!isCompatible ? 'opacity-50' : ''}`}
                  >
                    {embedUrl || gifUrls ? (
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-(--bg) flex-shrink-0">
                        {embedUrl ? (
                          <iframe
                            src={embedUrl}
                            title={ex.name}
                            className="w-full h-full object-contain"
                            frameBorder={0}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowFullScreen
                            loading="lazy"
                          />
                        ) : (
                          <img
                            src={gifUrls?.gif}
                            alt={ex.name}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = gifUrls?.fallback ?? '/placeholder-exercise.png';
                            }}
                          />
                        )}
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-(--bg) flex items-center justify-center text-sm font-medium text-(--text) px-1 shrink-0">
                        {ex.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-(--text-h) block">
                        {safeT(`workout_${ex.id}_name`, { defaultValue: ex.name })}
                      </span>
                      <span className="text-xs opacity-70 block mt-0.5">
                        {getTranslationWithFallback(
                          [`workout_${ex.id}_activity`],
                          ex.id
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const resolvedSelectedId = selectedExerciseId ? resolveDatasetId(selectedExerciseId) : '';
  const gifInfo = selectedExerciseId ? (getExerciseGifInfo(selectedExerciseId) || getExerciseGifInfo(resolvedSelectedId) || getExerciseGifUrl(selectedExerciseId) || getExerciseGifUrl(resolvedSelectedId) || (exercise?.gifUrl ? { gif: exercise.gifUrl, fallback: exercise.gifUrl } : null)) : null;
  const embedUrl = getVideoEmbedUrl(exercise?.videoUrl);
  const exerciseAttribution = getExerciseAttribution(selectedExerciseId);

  // Handle save
  const handleSaveClick = () => {
  if (onSave && selectedExerciseId) {
    onSave({
      exerciseId: selectedExerciseId,
      durationMin,
      sets,
      reps: formatSetsReps(`${sets} x ${reps}`),
      restSec,
      holdSec,
      estimatedLoadKg,
      order: 0
    });
  }
};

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
        aria-label={safeT(`workout_${selectedExerciseId}_name`, {
          defaultValue: exercise?.name ?? selectedExerciseId,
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
                  title={safeT(`workout_${selectedExerciseId}_name`, {
                    defaultValue: exercise?.name ?? selectedExerciseId,
                  })}
                  className="w-full h-full object-contain"
                  frameBorder={0}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  loading="lazy"
                />
              ) : gifInfo ? (
                <img
                  src={gifInfo.gif}
                  alt={safeT(`workout_${selectedExerciseId}_name`, {
                    defaultValue: exercise?.name ?? selectedExerciseId,
                  })}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = gifInfo.fallback;
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-center text-(--text) px-4">
                    {safeT(`workout_${selectedExerciseId}_name`, { defaultValue: exercise?.name ?? selectedExerciseId })}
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
                {safeT(`workout_${selectedExerciseId}_name`, { defaultValue: exercise?.name ?? selectedExerciseId })}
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
                    `workout_${selectedExerciseId}_desc`,
                    `workout_${selectedExerciseId}_instructions`,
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
                  const steps = safeT(`workout_${selectedExerciseId}_steps`, { returnObjects: true }) as unknown;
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
                    [`workout_${selectedExerciseId}_equipment`],
                    exercise.equipment.join(', '),
                  )}
                </p>
              </div>
            )}

            {/* Exercise prescription inputs */}
            {mode !== 'view' && exercise && (
              <div className="pt-4 border-t border-(--border)/50 space-y-4">
                <h3 className="text-sm font-medium text-(--text)">
                  {safeT('workout_prescription', { defaultValue: 'Prescrizione' })}
                </h3>
                {exercise.category.includes('cardio') ? (
                  <div>
                    <label className="block text-xs text-(--text) mb-1">
                      {safeT('workout_duration', { defaultValue: 'Durata (min)' })}
                    </label>
                    <input
                      type="number"
                      min={5}
                      max={120}
                      step={5}
                      value={durationMin}
                      onChange={(e) => setDurationMin(parseInt(e.target.value, 10) || 30)}
                      className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-(--text) mb-1">
                        {safeT('workout_sets', { defaultValue: 'Serie' })}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={sets}
                        onChange={(e) => setSets(parseInt(e.target.value, 10) || 3)}
                        className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-(--text) mb-1">
                        {safeT('workout_reps', { defaultValue: 'Reps/Sec' })}
                      </label>
                      <input
                        type="text"
                        value={reps}
                        onChange={(e) => setReps(e.target.value)}
                        placeholder="10-12"
                        className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                      />
                      <p className="text-[10px] text-(--text) opacity-60 mt-1">
                        {formatSetsReps(`${sets} x ${reps}`)}
                      </p>
                    </div>
                    <div>
                      <label className="block text-xs text-(--text) mb-1">
                        {safeT('workout_rest', { defaultValue: 'Riposo (sec)' })}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={180}
                        value={restSec}
                        onChange={(e) => setRestSec(parseInt(e.target.value, 10) || 90)}
                        className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                      />
                    </div>
                    {exercise.category === 'strength_core' && (
                      <div>
                        <label className="block text-xs text-(--text) mb-1">
                          {safeT('workout_hold', { defaultValue: 'Mantenimento (sec)' })}
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={120}
                          value={holdSec}
                          onChange={(e) => setHoldSec(parseInt(e.target.value, 10) || 30)}
                          className="w-full px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                        />
                      </div>
                    )}
                    <div className="col-span-2">
                      <label className="block text-xs text-(--text) mb-1">
                        {safeT('workout_load_kg', { defaultValue: 'Carico stimato (kg)' })}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={500}
                          value={estimatedLoadKg}
                          onChange={(e) => setEstimatedLoadKg(parseInt(e.target.value, 10) || 0)}
                          className="flex-1 px-3 py-2 rounded-lg border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent)"
                        />
                        <span className="text-sm text-(--text)">kg</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Action buttons for add/edit mode */}
            {mode === 'add' || mode === 'edit' ? (
              <div className="pt-4 border-t border-(--border)/50 flex gap-3 justify-end">
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-(--border) text-(--text) hover:bg-(--accent)/5 transition text-sm font-medium"
                >
                  {safeT('workout_cancel', { defaultValue: 'Annulla' })}
                </button>
                <button
                  onClick={handleSaveClick}
                  disabled={!selectedExerciseId}
                  className="px-4 py-2 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {mode === 'add'
                    ? safeT('workout_add_exercise', { defaultValue: 'Aggiungi esercizio' })
                    : safeT('workout_save_exercise', { defaultValue: 'Salva esercizio' })}
                </button>
              </div>
            ) : (
              <div className="pt-4 border-t border-(--border)/50 flex gap-3 justify-end">
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition text-sm font-medium"
                >
                  {safeT('workout_close_modal', { defaultValue: 'Chiudi' })}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}