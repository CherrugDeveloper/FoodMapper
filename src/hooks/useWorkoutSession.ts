import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import type {
  WorkoutSessionPhase,
  ExerciseSessionConfig,
  UseWorkoutSessionReturn,
  AudioConfig,
  WorkoutSessionState
} from '../types/workoutSession';
import { useAudioController } from './useAudioController';
import type { UserData } from '../utils/nutritionEngine';
import { INTENSITIES, WORKOUT_GOALS } from '../constants/workout';

const DEFAULT_TIME_PER_SET = 45; // secondi
const DEFAULT_REPS_STRENGTH = 6;
const DEFAULT_REPS_HYPERTROPHY = 10;
const DEFAULT_REPS_ENDURANCE = 15;

// Genera profilo sets/reps basato su obiettivo e intensità
function generateSetsRepsProfile(
  workoutGoal: string,
  workoutIntensity: string | undefined,
  workoutDaysPerWeek: number,
  numExercises: number
): { sets: number; reps: number; restSeconds: number }[] {
  // Determina l'intensità effettiva
  const isHighIntensity = workoutIntensity === INTENSITIES.HIGH || 
    (workoutIntensity === undefined && workoutGoal === WORKOUT_GOALS.MUSCLE_GAIN);
  const isLowIntensity = workoutIntensity === INTENSITIES.LOW || 
    workoutGoal === WORKOUT_GOALS.WEIGHT_LOSS;
  
  // Calcola sets per esercizio (massimo 5 esercizi/giorno)
  const maxExercisesPerDay = 5;
  const exercisesToday = Math.min(numExercises, maxExercisesPerDay);
  
  let setsPerExercise: number;
  if (workoutGoal === WORKOUT_GOALS.WEIGHT_LOSS) {
    setsPerExercise = 3;
  } else if (isHighIntensity) {
    setsPerExercise = 4;
  } else {
    setsPerExercise = 3;
  }

  // Regola i sets in base ai giorni allenamento
  const totalSetsAvailable = Math.max(8, workoutDaysPerWeek * exercisesToday * setsPerExercise * 0.7);
  setsPerExercise = Math.floor(totalSetsAvailable / (workoutDaysPerWeek * exercisesToday)) || setsPerExercise;

  // Genera i profili per ogni esercizio
  const profiles = [];
  for (let i = 0; i < exercisesToday; i++) {
    // Alterna le ripetizioni per target muscolare diverso (non perfetto ma buona alternanza)
    let reps: number;
    if (workoutGoal === WORKOUT_GOALS.MUSCLE_GAIN) {
      if (isHighIntensity) {
        reps = DEFAULT_REPS_STRENGTH; // 5-6 reps
      } else {
        reps = DEFAULT_REPS_HYPERTROPHY; // 8-12 reps
      }
    } else if (workoutGoal === WORKOUT_GOALS.WEIGHT_LOSS) {
      reps = DEFAULT_REPS_ENDURANCE; // 15+ reps
    } else {
      reps = DEFAULT_REPS_HYPERTROPHY;
    }

    // Rest in base all'intensità
    const restSeconds = isHighIntensity ? 90 : (isLowIntensity ? 45 : 60);

    profiles.push({
      sets: setsPerExercise,
      reps,
      restSeconds,
    });
  }

  return profiles;
}

export function useWorkoutSession(
  userData: UserData,
  exercises: ExerciseSessionConfig[],
  options?: Partial<AudioConfig> & { bpm?: number; volume?: number }
): UseWorkoutSessionReturn {
  const [phase, setPhase] = useState<WorkoutSessionPhase>('idle');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [repetitions, setRepetitions] = useState(0);
  // targetReps is managed via setTargetReps in startSession, value comes from calculateExerciseSettings()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_targetReps, setTargetReps] = useState(0);
    const [isResting, setIsResting] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [exerciseMovedUp, setExerciseMovedUp] = useState(false);
    
    // Genera i profili per ogni esercizio
  const exerciseProfiles = useMemo(() => {
    return generateSetsRepsProfile(
      userData.workoutGoal ?? WORKOUT_GOALS.WEIGHT_LOSS,
      userData.workoutIntensity,
      userData.workoutDaysPerWeek ?? 3,
      exercises.length
    );
  }, [userData.workoutGoal, userData.workoutIntensity, userData.workoutDaysPerWeek, exercises.length]);

  // Configurazione attuale per l'esercizio corrente
  const currentExercise = exercises[currentExerciseIndex];
  const currentProfile = exerciseProfiles[currentExerciseIndex] || { sets: 3, reps: 10, restSeconds: 60 };

  // Audio controller
  const audioController = useAudioController(options);

  // Calcola target reps e tempo iniziale
  const calculateExerciseSettings = useCallback(() => {
    if (!currentExercise) return { targetReps: 0, time: 0, sets: 0, restSeconds: 0 };
    
    const profile = currentProfile;
    
    // Determina se time_focus o rep_focus
    const targetRepsValue = currentExercise.targetReps ?? profile.reps;
    const durationSeconds = currentExercise.durationSeconds ?? DEFAULT_TIME_PER_SET;
    
    return {
      targetReps: targetRepsValue,
      time: durationSeconds,
      sets: profile.sets,
      restSeconds: profile.restSeconds,
    };
  }, [currentExercise, currentProfile]);

  const { targetReps: targetRepsVal, time: initialTime, sets: totalSets, restSeconds } = calculateExerciseSettings();

  // Timer con setInterval
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0) return 0;
        return prev - 0.1;
      });
    }, 100);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // State machine transitions
  const startSession = useCallback(() => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Imposta le configurazioni iniziali
      setTargetReps(targetRepsVal);
      setTimeRemaining(initialTime);
      setRepetitions(0);
      setCurrentSet(1);
      setCurrentExerciseIndex(0);
      setExerciseMovedUp(false);
      
      setPhase('ready');
      audioController.initAudio();
      audioController.playStartSound();
    } catch {
      setError('Errore inizializzazione sessione');
    } finally {
      setIsLoading(false);
    }
  }, [initialTime, targetRepsVal, audioController]);

  const pauseSession = useCallback(() => {
    setPhase('paused');
    stopTimer();
    audioController.stopBeat();
  }, [stopTimer, audioController]);

  const resumeSession = useCallback(() => {
    if (phase === 'rest') {
      setPhase('running');
      startTimer();
      if (audioController.config.sounds.beat) {
        audioController.startBeat();
      }
    } else if (phase === 'paused') {
      setPhase('ready');
    }
  }, [phase, startTimer, audioController]);

  const stopSession = useCallback(() => {
    setPhase('idle');
    stopTimer();
    setCurrentExerciseIndex(0);
    setCurrentSet(1);
    setTimeRemaining(0);
    setRepetitions(0);
    setIsResting(false);
  }, [stopTimer]);

  const completeSet = useCallback(() => {
    stopTimer();
    audioController.stopBeat();
    audioController.playSetCompleteSound();
    
    if (currentSet < totalSets) {
      setCurrentSet(prev => prev + 1);
      setRepetitions(0);
      setPhase('rest');
      setIsResting(true);
      setTimeRemaining(restSeconds);
      startTimer();
    } else {
      // Vai al prossimo esercizio o completa
      if (currentExerciseIndex < exercises.length - 1) {
        setCurrentExerciseIndex(prev => prev + 1);
        setCurrentSet(1);
        setRepetitions(0);
        setPhase('ready');
      } else {
        setPhase('completed');
      }
    }
  }, [currentSet, totalSets, restSeconds, currentExerciseIndex, exercises.length, stopTimer, startTimer, audioController]);

  const incrementRep = useCallback(() => {
    setRepetitions(prev => {
      const newRep = prev + 1;
      if (newRep >= targetRepsVal && phase === 'running') {
        completeSet();
        return newRep;
      }
      if (newRep < targetRepsVal && audioController.config.sounds.repComplete) {
        // Play ding ogni 3 ripetizioni per feedback
        if (newRep % 3 === 0) {
          audioController.playRepCompleteSound();
        }
      }
      return newRep;
    });
  }, [targetRepsVal, phase, completeSet, audioController]);

  const decrementRep = useCallback(() => {
    setRepetitions(prev => Math.max(0, prev - 1));
  }, []);

  const skipToRest = useCallback(() => {
    setPhase('rest');
    setIsResting(true);
    setTimeRemaining(restSeconds);
    startTimer();
  }, [restSeconds, startTimer]);

  const moveExerciseUp = useCallback(() => {
    if (currentExerciseIndex === 0) return;
    setCurrentExerciseIndex(prev => prev - 1);
    setCurrentSet(1);
    setRepetitions(0);
    setPhase('ready');
    setExerciseMovedUp(true);
  }, [currentExerciseIndex]);

  const moveExerciseToBottom = useCallback(() => {
    // Sposta l'esercizio corrente in fondo alla lista
    if (currentExerciseIndex < exercises.length - 1) {
      const newExercises = [...exercises];
      const [moved] = newExercises.splice(currentExerciseIndex, 1);
      newExercises.push(moved);
      
      // Aggiorna lo stato locale
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSet(1);
      setRepetitions(0);
      setPhase('ready');
      setExerciseMovedUp(false);
    }
  }, [currentExerciseIndex, exercises.length]);

  const goPrevExercise = useCallback(() => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      setCurrentSet(1);
      setRepetitions(0);
      setPhase('ready');
    }
  }, [currentExerciseIndex]);

  const goNextExercise = useCallback(() => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSet(1);
      setRepetitions(0);
      setPhase('ready');
    }
  }, [currentExerciseIndex, exercises.length]);

  // Timer per riposo
  useEffect(() => {
    if (phase === 'rest' && timeRemaining <= 0 && isResting) {
      audioController.playRestEndSound();
      setIsResting(false);
    }
  }, [phase, timeRemaining, isResting, audioController]);

  // Pulizia timer
  useEffect(() => {
    return () => {
      stopTimer();
      audioController.stopBeat();
    };
  }, [stopTimer, audioController]);

  // Type assertion for proper type inference
  const state: WorkoutSessionState = {
    phase,
    currentExerciseIndex,
    currentSet,
    timeRemaining,
    repetitions,
    targetReps: targetRepsVal,
    isResting,
    audioEnabled: audioController.config.enabled,
    volume: audioController.config.volume,
    bpm: audioController.config.bpm,
    exerciseMovedUp,
    currentConfig: currentExercise,
  };

  return {
    state,
    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    completeSet,
    incrementRep,
    decrementRep,
    skipToRest,
    moveExerciseUp,
    moveExerciseToBottom,
    goPrevExercise,
    goNextExercise,
    toggleAudio: audioController.toggleAudio,
    setVolume: audioController.setVolume,
    setBpm: audioController.setBpm,
    isLoading,
    error,
  };
}