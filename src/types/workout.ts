/**
 * Tipi per la personalizzazione degli allenamenti
 */

export type TrainingType = 'HIIT' | 'Powerlifting' | 'Bodybuilding' | 'Yoga' | 'CrossFit' | 'Pilates' | 'Cardio' | 'Rehab';

export type FitnessGoal = 'strength' | 'hypertrophy' | 'endurance' | 'weight_loss' | 'general_fitness' | 'rehabilitation';

export interface WorkoutCustomizations {
  trainingType?: TrainingType;
  fitnessGoal?: FitnessGoal;
  injuryHistory?: string[];
  workoutFrequency?: number; // giorni a settimana
  availableTimePerSession?: number; // minuti
  equipmentAvailable?: string[]; // lista specifica attrezzi
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  videoUrl?: string;
  instructions?: string[];
}

export interface WorkoutDay {
  dayIndex: number;
  exercises: Exercise[];
  durationMinutes: number;
  intensity: 'low' | 'medium' | 'high';
  focus: string;
}