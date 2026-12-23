import { useState, useEffect, useMemo, useCallback } from 'react';
import { useWorkoutSession } from '../../hooks/useWorkoutSession';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import type { WorkoutSessionProps, ExerciseSessionConfig } from '../../types/workoutSession';
import { getAllExercises } from '../../utils/workoutData';
import type { ExerciseInfo } from '../../utils/workoutData';

// Helper per formattare il tempo
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Helper per calcolare il BPM basato su intensità
function getBpmFromIntensity(intensity: string | undefined): number {
  if (intensity === 'high') return 100;
  if (intensity === 'low') return 60;
  return 80;
}

// Componente principale
export default function WorkoutSession({ 
  exercises: propsExercises, 
  onComplete, 
  onClose,
  initialConfig 
}: WorkoutSessionProps) {
  const { t } = useSafeTranslation();
  
  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  // Stato per illeveraging WorkoutSettingsPanel
  const [workoutGoal] = useState<'weight_loss' | 'muscle_gain' | 'maintenance' | 'health' | 'endurance'>('weight_loss');
  const [workoutIntensity] = useState<'low' | 'moderate' | 'high'>('moderate');

  // Genera gli esercizi da utilizzare
  const sessionExercises: ExerciseSessionConfig[] = useMemo(() => {
    if (propsExercises.length > 0) {
      return propsExercises;
    }

    return [];
  }, [propsExercises]);

  // Dati utente necessari per il calcolo
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userData: any = {
    weightKg: 70,
    heightCm: 175,
    ageYears: 30,
    biologicalSex: 'male' as const,
    activityLevel: 'moderate' as const,
    medicalConditions: [],
    medications: [],
    dietPreferences: [],
    allergies: [],
    intolerances: [],
    bmi: 22.5,
    ibsType: 'none',
    dietStartDate: null,
    calcResults: null,
    handleDietPlanStartDateChange: null,
    setDietPlanStartDate: null,
    dietPlan: null,
    isDietPlanLoading: false,
    dietPlanError: null,
    workoutGoal: workoutGoal,
    workoutIntensity: workoutIntensity,
    workoutDaysPerWeek: 3,
    userDetails: null,
    foodRestrictions: [],
  };

  // Hook principale per la logica del timer
  const {
    state,
    startSession,
    pauseSession,
    resumeSession,
    completeSet,
    incrementRep,
    decrementRep,
    skipToRest,
    moveExerciseToBottom,
    goPrevExercise,
    toggleAudio,
    setVolume,
    setBpm,
    isLoading,
    error,
  } = useWorkoutSession(userData, sessionExercises, {
    ...initialConfig,
    bpm: initialConfig?.bpm ?? getBpmFromIntensity(workoutIntensity),
  });

  // Calcola total sets per i controlli (usato anche in progress calculation)
  const totalSets = sessionExercises.reduce((sum, ex) => sum + (ex.sets || 3), 0);

  // Aggiorna BPM quando l'intensità cambia
  useEffect(() => {
    const newBpm = getBpmFromIntensity(workoutIntensity);
    setBpm(newBpm);
  }, [workoutIntensity, setBpm]);

  // Handler per il completamento
  const handleComplete = useCallback(() => {
    if (onComplete) onComplete();
  }, [onComplete]);

  // CAPTURE PHASE EARLY WITH TYPE ASSERTION
  // Cast to 'any' to preserve full union type throughout the component
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const phase = state.phase as any;

  // Gestione tasti per operazioni veloci (per "mano libera")
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Use phase variable with preserved union type
    switch (e.key) {
      case ' ':
        e.preventDefault();
        if (phase === 'running') pauseSession();
        else if (phase === 'paused' || phase === 'ready') startSession();
        break;
      case 'ArrowUp':
        e.preventDefault();
        incrementRep();
        break;
      case 'ArrowDown':
        e.preventDefault();
        decrementRep();
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        if (phase === 'rest') completeSet();
        break;
    }
  }, [phase, pauseSession, startSession, incrementRep, decrementRep, completeSet]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Renderizza il timer circolare
  const renderCircularProgress = useCallback(() => {
    // phase has full union type preserved via 'as any' cast
    if (phase === 'rest' || phase === 'idle' || phase === 'completed') return null;

    const progress = phase === 'running'
      ? (state.timeRemaining / 45) * 100
      : 0;

    return (
      <div className="absolute -top-2 -left-2 w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="49" fill="none" stroke="hsl(var(--border))" strokeWidth="2" />
          <circle 
            cx="50" 
            cy="50" 
            r="49" 
            fill="none" 
            stroke="hsl(var(--accent))" 
            strokeWidth="2"
            strokeDasharray={310}
            strokeDashoffset={310 * (1 - progress / 100)}
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }, [phase, state.timeRemaining]);

  // Stato di caricamento
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-(--accent) border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>{safeT('workout_session_loading', { defaultValue: 'Caricamento...' })}</p>
        </div>
      </div>
    );
  }

  // Stato di errore
  if (error) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
        <div className="text-center p-6 bg-(--bg) rounded-xl border border-(--border)">
          <p className="text-red-500 mb-4">{error}</p>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-(--accent) text-white rounded-lg hover:opacity-90"
          >
            {safeT('common_ok', { defaultValue: 'OK' })}
          </button>
        </div>
      </div>
    );
  }

  // Stato completato - controlla prima prima di altri early returns
  if (phase === 'completed') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-green-900/50 to-emerald-900/50 backdrop-blur-sm">
        <div className="text-center p-8 bg-(--bg) rounded-2xl border border-(--border) mx-4">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-(--text) mb-2">
            {safeT('workout_session_completed', { defaultValue: 'Sessione Completata!' })}
          </h2>
          <p className="text-muted-foreground mb-6">
            {safeT('workout_session_completed_subtitle', { defaultValue: 'Ottimo lavoro! Hai completato tutti gli esercizi.' })}
          </p>
          <div className="flex gap-3 justify-center">
            <button 
              onClick={handleComplete}
              className="px-6 py-3 bg-(--accent) text-white rounded-lg hover:opacity-90 font-medium"
            >
              {safeT('common_finish', { defaultValue: 'Fine' })}
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-3 bg-(--border) text-(--text) rounded-lg hover:bg-(--card) font-medium"
            >
              {safeT('common_cancel', { defaultValue: 'Annulla' })}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Stato idle/running/paused/ready/rest
  if (phase === 'idle') {
    return (
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="relative w-full max-w-md mx-auto">
          <button
            onClick={startSession}
            className="w-full py-3 rounded-xl bg-(--accent) text-white font-medium text-lg hover:opacity-90 transition-colors"
          >
            {safeT('common_start', { defaultValue: 'Inizia Sessione' })}
          </button>
          <button
            onClick={onClose}
            className="mt-4 w-full py-2 rounded-lg bg-(--border) text-(--text) hover:bg-(--card-hover) font-medium transition-colors"
          >
            {safeT('common_close', { defaultValue: 'Chiudi' })}
          </button>
        </div>
      </div>
    );
  }

  // Ottieni l'esercizio corrente con info dettagliate
  const currentExerciseConfig = sessionExercises[state.currentExerciseIndex];
  const allExercises = getAllExercises();
  const currentExerciseData: ExerciseInfo | undefined = allExercises.find(ex => ex.id === currentExerciseConfig?.exerciseId);

  // Calcola progress percent
  const completedSets = state.currentSet;
  const progressPercent = ((state.currentExerciseIndex * sessionExercises.reduce((s, e) => s + (e.sets || 3), 0)) + completedSets) / totalSets * 100;

  // Helper functions using phase (full union type preserved via 'as any' cast)
  const showTimerAndReps = phase !== 'idle' && phase !== 'completed' && phase !== 'rest';
  const isPrevDisabled = phase === 'idle' || phase === 'completed' || state.currentExerciseIndex === 0;
  const isMainButtonDisabled = phase === 'idle' || phase === 'completed';
  const isSkipToRestDisabled = phase === 'idle' || phase === 'completed' || phase === 'rest' || phase === 'paused' || phase === 'ready';
  const isMoveToBottomDisabled = phase === 'idle' || phase === 'completed' || phase === 'rest' || phase === 'paused' || phase === 'ready';

  // Helper per etichetta pulsante principale
  const getMainButtonAriaLabel = () => {
    if (phase === 'running') return safeT('common_pause', { defaultValue: 'Pausa' });
    if (phase === 'paused') return safeT('common_resume', { defaultValue: 'Riprendi' });
    if (phase === 'ready' || phase === 'rest') return safeT('common_resume', { defaultValue: 'Riprendi' });
    return safeT('common_start', { defaultValue: 'Inizia' });
  };

  // Helper per icona pulsante principale
  const getMainButtonIcon = () => (phase === 'running' ? '⏸' : '▶');

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md mx-auto">
        {/* Progress Bar */}
        <div className="w-full bg-(--border) rounded-full h-2 mb-6 overflow-hidden">
          <div 
            className="h-full bg-(--accent) transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Esercizio e GIF */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-6 bg-(--card) border border-(--border)">
          {currentExerciseData && currentExerciseConfig && (
            <>
              <div className="relative w-full h-48 sm:h-56">
                <img 
                  src={`/exercise-images/${currentExerciseConfig.exerciseId}.gif`}
                  alt={currentExerciseData.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder-exercise.png';
                  }}
                />
                {renderCircularProgress()}
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-semibold text-(--text) mb-2">
                  {currentExerciseData?.name || safeT('workout_exercise', { defaultValue: 'Esercizio' })}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {phase === 'running' || phase === 'paused' ? (
                    <>
                      <span className="font-medium">{state.currentSet}</span> / {currentExerciseConfig.sets} sets
                    </>
                  ) : (
                    `${state.currentExerciseIndex + 1} / ${sessionExercises.length} exercises`
                  )}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Timer e Ripetizioni */}
        {showTimerAndReps && (
          <div className="bg-(--card) rounded-xl border border-(--border) p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-muted-foreground">{safeT('workout_timer', { defaultValue: 'Timer' })}</p>
                <p className="text-2xl font-bold text-(--text)">{formatTime(state.timeRemaining)}</p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">{safeT('workout_reps', { defaultValue: 'Ripetizioni' })}</p>
                <p className="text-2xl font-bold text-(--text)">
                  {state.repetitions} / {state.targetReps}
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">{safeT('workout_bpm', { defaultValue: 'BPM' })}</p>
                <p className="text-xl font-bold text-(--accent)">{state.bpm}</p>
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.audioEnabled}
                  onChange={toggleAudio}
                  className="w-4 h-4 rounded border-(--border) text-(--accent) focus:ring-(--accent)"
                />
                <span className="text-sm text-(--text)">
                  {safeT('workout_audio_enabled', { defaultValue: 'Audio attivo' })}
                </span>
              </label>
              
              <input
                type="range"
                min="0"
                max="100"
                value={state.volume}
                onChange={(e) => setVolume(parseInt(e.target.value))}
                className="w-24"
                aria-label={safeT('workout_volume', { defaultValue: 'Volume' })}
              />
            </div>
          </div>
        )}

        {/* Controlli Principali */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <button
            onClick={goPrevExercise}
            disabled={isPrevDisabled}
            className="p-3 rounded-xl bg-(--card) border border-(--border) hover:bg-(--card-hover) disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label={safeT('common_previous', { defaultValue: 'Precedente' })}
          >
            ←
          </button>
          
          <button
            onClick={phase === 'running' ? pauseSession :
                     phase === 'paused' || phase === 'ready' || phase === 'rest' ? resumeSession : startSession}
            disabled={isMainButtonDisabled}
            className="col-span-2 p-3 rounded-xl bg-(--accent) text-white font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label={getMainButtonAriaLabel()}
          >
            {getMainButtonIcon()}
          </button>
        </div>

        {/* Controlli Secondari */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={skipToRest}
            disabled={isSkipToRestDisabled}
            className="p-2 rounded-lg bg-(--card) border border-(--border) hover:bg-(--card-hover) text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label={safeT('workout_skip_to_rest', { defaultValue: 'Salta al riposo' })}
          >
            {safeT('workout_rest', { defaultValue: 'Riposo' })}
          </button>
          
          <button
            onClick={state.currentSet < totalSets ? completeSet : () => {}}
            disabled={phase !== 'running'}
            className="p-2 rounded-lg bg-(--card) border border-(--border) hover:bg-(--card-hover) text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label={safeT('workout_complete_set', { defaultValue: 'Fine set' })}
          >
            {safeT('workout_complete', { defaultValue: 'Fine' })}
          </button>
          
          <button
            onClick={moveExerciseToBottom}
            disabled={isMoveToBottomDisabled}
            className="p-2 rounded-lg bg-(--card) border border-(--border) hover:bg-(--card-hover) text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label={safeT('workout_move_to_bottom', { defaultValue: 'Sposta in fondo' })}
          >
            ⬇
          </button>
        </div>

        {/* Pulsante Chiudi */}
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 rounded-lg bg-(--border) text-(--text) hover:bg-(--card-hover) font-medium transition-colors"
          aria-label={safeT('common_close', { defaultValue: 'Chiudi'})}
        >
          {safeT('common_close', { defaultValue: 'Chiudi' })}
        </button>
      </div>
    </div>
  );
}