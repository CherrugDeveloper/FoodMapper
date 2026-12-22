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

// Componente per l'indicatore circolare - dichiarato fuori dal render
function CircularProgress({ progress, timeRemaining }: { progress: number; timeRemaining: number }) {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeWidth = 4;
  const strokeDashoffset = circumference * (1 - progress / 100);
  
  return (
    <div className="relative inline-block">
      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72">
        {/* Background circle */}
        <circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke="hsl(0 0% 90% / 0.1)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke="hsl(274 90% 65%)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
        {/* Inner content */}
        <text
          x="36"
          y="42"
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-2xl font-bold fill-(--text-h)"
        >
          {formatTime(timeRemaining)}
        </text>
      </svg>
    </div>
  );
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

  const progress = exercises.length > 0 
    ? ((currentExerciseIndex) / (exercises.length - 1)) * 100 
    : 0;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl">
        <div className="mb-6">
          <h3 className="text-lg sm:text-xl font-semibold text-(--text-m) mb-2">
            Esercizio {currentExerciseIndex + 1} di {exercises.length}
          </h3>
          <h4 className="text-xl sm:text-2xl font-bold text-(--text-h) mb-4">
            {currentExercise ? getExerciseById(currentExercise.exerciseId)?.name || currentExercise.exerciseId : 'Esercizio'}
          </h4>
          
          <div className="flex flex-col items-center justify-center mb-6">
            <CircularProgress progress={progress} timeRemaining={timeRemaining} />
            <div className="mt-4 text-sm text-(--text-m)">
              {formatTime(timeRemaining)} rimanente
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          {state === 'ready' && (
            <>
              <button
                onClick={handleStart}
                className="px-5 py-2.5 rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition font-medium shadow-md hover:shadow-lg"
              >
                Inizia
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition font-medium"
              >
                Annulla
              </button>
            </>
          )}
          
          {state === 'running' && (
            <button
              onClick={handlePause}
              className="px-5 py-2.5 rounded-lg border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition font-medium"
            >
              Pausa
            </button>
          )}
          
          {state === 'paused' && (
            <>
              <button
                onClick={handleResume}
                className="px-5 py-2.5 rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition font-medium shadow-md hover:shadow-lg"
              >
                Riprendi
              </button>
              <button
                onClick={handleReset}
                className="px-5 py-2.5 rounded-lg border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition font-medium"
              >
                Reset
              </button>
            </>
          )}
        </div>

        {currentExerciseIndex > 0 && (
          <div className="mt-5 text-center">
            <button
              onClick={handleNext}
              className="text-sm text-(--accent) hover:text-(--accent-hover) font-medium underline decoration-1 underline-offset-4"
            >
              Salta esercizio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}