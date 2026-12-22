import { useState, useEffect, useRef, useCallback } from 'react';
import { getExerciseById } from '../../utils/workoutData';
import ExerciseGif from '../ExerciseGif';
import { getExerciseMedia } from '../../utils/exerciseGifHelpers';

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

// Circular progress indicator component
function CircularProgress({ progress, timeRemaining }: { progress: number; timeRemaining: number }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeWidth = 8;
  const strokeDashoffset = circumference * (1 - progress / 100);
  
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg className="w-36 h-36 -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          className="text-(--border) opacity-30"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          className="text-(--accent) transition-all duration-500 ease-out"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-extrabold text-(--text-h) tracking-tight">
          {formatTime(timeRemaining)}
        </span>
        <span className="text-xs font-medium text-(--text-m) uppercase tracking-wider mt-0.5">
          Rimanente
        </span>
      </div>
    </div>
  );
}

export default function WorkoutTimer({ exercises, onComplete, onClose }: WorkoutTimerProps) {
  const [state, setState] = useState<TimerState>('ready');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentExercise = exercises[currentExerciseIndex];
  const nextExercise = exercises[currentExerciseIndex + 1];

  // Initialize time remaining for current exercise
  useEffect(() => {
    if (exercises.length > 0 && currentExercise) {
      const initialSeconds = (currentExercise.durationMin || 1) * 60;
      setTimeRemaining(initialSeconds);
    }
  }, [currentExerciseIndex, exercises]);

  // Countdown timer effect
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
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      setState('ready');
    } else {
      setState('completed');
      onComplete?.();
    }
  }, [currentExerciseIndex, exercises.length, onComplete]);

  const handleStart = () => setState('running');
  const handlePause = () => setState('paused');
  const handleResume = () => setState('running');
  

  const handleNext = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setState('ready');
    } else {
      setState('completed');
      onComplete?.();
    }
  };

  const handlePrev = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      setState('ready');
    }
  };

  const exerciseItem = currentExercise ? getExerciseById(currentExercise.exerciseId) : null;
  const mediaInfo = currentExercise ? getExerciseMedia(currentExercise.exerciseId) : null;

  const progress = currentExercise && currentExercise.durationMin > 0
    ? ((currentExercise.durationMin * 60 - timeRemaining) / (currentExercise.durationMin * 60)) * 100
    : 0;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-(--code-bg) border border-(--border) rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header / Progress bar */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs sm:text-sm font-semibold text-(--text-m) uppercase tracking-wider">
            Esercizio {currentExerciseIndex + 1} di {exercises.length}
          </span>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-(--bg) border border-(--border) flex items-center justify-center text-(--text-m) hover:text-(--accent) hover:border-(--accent) transition"
            aria-label="Chiudi"
          >
            ✕
          </button>
        </div>

        {/* Exercise Name */}
        <h2 className="text-xl sm:text-2xl font-black text-(--text-h) mb-4 truncate px-2">
          {exerciseItem?.name || currentExercise?.exerciseId || 'Esercizio'}
        </h2>

        {/* Exercise GIF Animation in Passion4Profession style */}
        <div className="mb-6 flex justify-center">
          {currentExercise ? (
            <div className="w-full max-w-xs h-48 sm:h-56 rounded-2xl overflow-hidden shadow-inner bg-(--bg) border border-(--border) flex items-center justify-center">
              <ExerciseGif
                exerciseId={currentExercise.exerciseId}
                gifUrl={mediaInfo?.gif}
                fallbackImageUrl={mediaInfo?.fallback}
                className="w-full h-full object-cover"
                height={220}
              />
            </div>
          ) : null}
        </div>

        {/* Circular Timer Display */}
        <div className="flex flex-col items-center justify-center mb-6">
          <CircularProgress progress={progress} timeRemaining={timeRemaining} />
        </div>

        {/* Next Exercise Preview */}
        {nextExercise && (
          <div className="mb-6 p-3 rounded-xl bg-(--bg) border border-(--border) flex items-center justify-between text-left">
            <div>
              <div className="text-[10px] uppercase font-bold text-(--text-m) tracking-wider">Prossimo esercizio</div>
              <div className="text-sm font-semibold text-(--text-h)">
                {getExerciseById(nextExercise.exerciseId)?.name || nextExercise.exerciseId}
              </div>
            </div>
            <div className="text-xs font-medium text-(--accent)">
              {nextExercise.durationMin} min
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-center gap-3 mt-auto">
          {currentExerciseIndex > 0 && (
            <button
              onClick={handlePrev}
              className="px-4 py-2.5 rounded-xl border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition text-sm font-medium"
            >
              Precedente
            </button>
          )}

          {state === 'ready' && (
            <button
              onClick={handleStart}
              className="flex-1 px-6 py-3 rounded-xl bg-(--accent) text-white hover:opacity-90 transition font-bold shadow-lg text-base"
            >
              Inizia
            </button>
          )}

          {state === 'running' && (
            <button
              onClick={handlePause}
              className="flex-1 px-6 py-3 rounded-xl bg-amber-500 text-white hover:opacity-90 transition font-bold shadow-lg text-base"
            >
              Pausa
            </button>
          )}

          {state === 'paused' && (
            <button
              onClick={handleResume}
              className="flex-1 px-6 py-3 rounded-xl bg-(--accent) text-white hover:opacity-90 transition font-bold shadow-lg text-base"
            >
              Riprendi
            </button>
          )}

          <button
            onClick={handleNext}
            className="px-4 py-2.5 rounded-xl border border-(--border) text-(--text-h) hover:border-(--accent) hover:text-(--accent) transition text-sm font-medium"
          >
            Salta
          </button>
        </div>

      </div>
    </div>
  );
}
