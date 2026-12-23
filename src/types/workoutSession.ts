/**
 * Tipi per il Workout Session Timer Avanzato
 * Integrazione con WorkoutSettingsPanel filtri
 */

// Stato principale del timer
export type WorkoutSessionPhase = 'idle' | 'ready' | 'running' | 'paused' | 'rest' | 'completed';

export interface WorkoutSessionState {
  phase: WorkoutSessionPhase;
  currentExerciseIndex: number;
  currentSet: number;
  timeRemaining: number; // in secondi
  repetitions: number;     // ripetizioni completate nel set corrente
  targetReps: number;      // ripetizioni target per il set
  isResting: boolean;
  audioEnabled: boolean;
  volume: number;
  bpm: number;
  // Nuovo: stato per il movimento esercizio
  exerciseMovedUp: boolean; // indica che l'esercizio corrente è stato spostato in cima
  // Configurazione attuale usata per generazione esercizi
  currentConfig: ExerciseSessionConfig | null;
}

export interface AudioConfig {
  bpm: number;     // Beats per minute (es: 60-120 BPM)
  volume: number;  // 0-100
  enabled: boolean;
  sounds: {
    beat: boolean;   // bebep periodico per countdown
    repComplete: boolean; // ding alla fine ripetizione
    setComplete: boolean;  // ding alla fine set
    restEnd: boolean;      // suono fine riposo
    start: boolean;        // suono avvio
  };
}

// Types da integrazione con WorkoutSettingsPanel
export type SetsRepsProfileType = 'strength' | 'hypertrophy' | 'endurance' | 'custom';
export type WorkoutSessionIntensity = 'rep_focus' | 'time_focus' | 'mixed';

export interface SetsRepsProfile {
  type: SetsRepsProfileType;
  sets: number;
  reps: number[];
  restSeconds: number;
}

// Integration con filtri WorkoutSettingsPanel
export interface ExerciseSessionConfig {
  exerciseId: string;
  durationSeconds?: number;  // se time_focus
  targetReps?: number;       // se rep_focus
  sets: number;
  restSeconds: number;
  intensity?: WorkoutSessionIntensity;  // opzionale per default
  // Equipment/category overrides per esercizio
  equipmentAllowed: string[];
  categoriesAllowed: string[];
}

// Props per WorkoutSession component
export interface WorkoutSessionProps {
  exercises: ExerciseSessionConfig[];
  onComplete: () => void;
  onClose: () => void;
  // Opzionale: config iniziale per override
  initialConfig?: Partial<AudioConfig> & { bpm?: number; volume?: number };
}

// Interfaccia per il risultato del hook useWorkoutSession
export interface UseWorkoutSessionReturn {
  state: WorkoutSessionState;
  // Controlli principali
  startSession: () => void;
  pauseSession: () => void;
  resumeSession: () => void;
  stopSession: () => void;
  completeSet: () => void;
  incrementRep: () => void;
  decrementRep: () => void;
  skipToRest: () => void;
  moveExerciseUp: () => void;
  moveExerciseToBottom: () => void;
  goPrevExercise: () => void;
  goNextExercise: () => void;
  // Audio control
  toggleAudio: () => void;
  setVolume: (volume: number) => void;
  setBpm: (bpm: number) => void;
  // Stato di caricamento
  isLoading: boolean;
  error: string | null;
}