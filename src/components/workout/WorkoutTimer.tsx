import { useState, useEffect, useRef, useCallback } from 'react';
import { getExerciseById } from '../../utils/workoutData';

interface WorkoutTimerProps {
  exercises: Array<{ exerciseId: string; durationMin: number }>;
  onComplete?: () => void;
  onClose?: () => void;
}

type TimerState = 'idle' | 'ready' | 'running' | 'paused' | 'break' | 'completed';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function WorkoutTimer({ exercises, onComplete, onClose }: WorkoutTimerProps) {
  const [state, setState] = useState<TimerState>('idle');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentExercise = exercises[currentExerciseIndex];

  // Calcola il tempo totale
  useEffect(() => {
    const totalSeconds = exercises.reduce((sum, ex) => {
      return sum + (ex.durationMin * 60);
    }, 0);
    setTotalTime(totalSeconds);
    setTimeRemaining(totalSeconds);
  }, [exercises]);

  // Gestisce il countdown
  useEffect(() => {
    if (state === 'running' && timeRemaining > 0) {
      timerRef.current = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (state === 'running' && timeRemaining === 0) {
      handleExerciseComplete();
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state, timeRemaining]);

  const handleExerciseComplete = useCallback(() => {
    if (currentExerciseIndex < exercises.length - 1) {
      // Vai all'esercizio successivo
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      setTimeRemaining((exercises[nextIndex]?.durationMin || 0) * 60);
      setState('ready');
    } else {
      // Sessione completata
      setState('completed');
      onComplete?.();
    }
  }, [currentExerciseIndex, exercises, onComplete]);

  const handleStart = () => {
    setState('running');
  };

  const handlePause = () => {
    setState('paused');
  };

  const handleResume = () => {
    setState('running');
  };

  const handleReset = () => {
    setState('idle');
    setCurrentExerciseIndex(0);
    setTimeRemaining(totalTime);
  };

  const handleNext = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      setTimeRemaining((exercises[nextIndex]?.durationMin || 0) * 60);
      setState('ready');
    } else {
      setState('completed');
      onComplete?.();
    }
  };

  if (state === 'completed') {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-6 sm:p-8 max-w-md w-full text-center">
          <div className="text-4xl mb-4">✅</div>
          <h3 className="text-xl font-bold text-(--text-h) mb-2">Sessione completata!</h3>
          <p className="text-(--text) mb-4">Hai completato tutti gli esercizi della giornata.</p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition"
            >
              Chiudi
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (state === 'idle') {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-6 sm:p-8 max-w-md w-full">
          <h3 className="text-xl font-bold text-(--text-h) mb-4">Avvia Allenamento</h3>
          
          <div className="mb-6">
            <p className="text-sm text-(--text-m) mb-2">Esercizi di oggi:</p>
            <ul className="space-y-2">
              {exercises.map((ex, idx) => {
                const exData = getExerciseById(ex.exerciseId);
                return (
                  <li key={ex.exerciseId} className="flex items-center gap-2 text-sm">
                    <span className="text-(--text-muted)">{idx + 1}.</span>
                    <span>{exData?.name || ex.exerciseId}</span>
                    <span className="text-(--text-muted) text-xs">({ex.durationMin} min)</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex gap-2 justify-center">
            <button
              onClick={handleStart}
              className="px-4 py-2 rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition"
            >
              Inizia
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition"
            >
              Annulla
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-6 sm:p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-(--text-h) mb-2">
            {currentExercise ? getExerciseById(currentExercise.exerciseId)?.name || currentExercise.exerciseId : 'Esercizio'}
          </h3>
          <div className="text-4xl font-mono font-bold text-(--accent) mb-4">
            {formatTime(timeRemaining)}
          </div>
          <p className="text-sm text-(--text-m)">
            Esercizio {currentExerciseIndex + 1} di {exercises.length}
          </p>
        </div>

        <div className="flex gap-2 justify-center">
          {state === 'ready' && (
            <>
              <button
                onClick={handleStart}
                className="px-4 py-2 rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition"
              >
                Inizia
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition"
              >
                Annulla
              </button>
            </>
          )}
          
          {state === 'running' && (
            <button
              onClick={handlePause}
              className="px-4 py-2 rounded-lg border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition"
            >
              Pausa
            </button>
          )}
          
          {state === 'paused' && (
            <>
              <button
                onClick={handleResume}
                className="px-4 py-2 rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition"
              >
                Riprendi
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-lg border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition"
              >
                Reset
              </button>
            </>
          )}
        </div>

        {currentExerciseIndex > 0 && (
          <div className="mt-4 text-center">
            <button
              onClick={handleNext}
              className="text-sm text-(--accent) hover:text-(--accent-hover) font-medium"
            >
              Salta esercizio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}