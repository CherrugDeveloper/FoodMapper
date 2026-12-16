/**
 * Costanti per ilWorkout settings panel
 * Usa questi valori invece delle stringhe magiche per migliorare la type safety
 */

export const WORKOUT_TYPES = {
  CARDIO: 'cardio',
  STRENGTH: 'strength',
  YOGA: 'yoga',
  MIXED: 'mixed'
} as const;

export const FOCUS_AREAS = {
  CORE: 'core',
  GLUTES: 'glutes',
  UPPER_BODY: 'upper_body',
  LEGS: 'legs',
  CARDIO: 'cardio',
  MOBILITY: 'mobility'
} as const;

export const ACTIVITY_LEVELS = {
  SEDENTARY: 'sedentary',
  LIGHTLY_ACTIVE: 'lightly_active',
  MODERATELY_ACTIVE: 'moderately_active',
  VERY_ACTIVE: 'very_active',
  EXTREMELY_ACTIVE: 'extremely_active'
} as const;

export const WORKOUT_GOALS = {
  WEIGHT_LOSS: 'weight_loss',
  MUSCLE_GAIN: 'muscle_gain',
  MAINTENANCE: 'maintenance',
  HEALTH: 'health',
  ENDURANCE: 'endurance'
} as const;

export const INTENSITIES = {
  LOW: 'low',
  MODERATE: 'moderate',
  HIGH: 'high'
} as const;

// Equipment types (riutilizza da workoutData.ts)
export const EQUIPMENT_TYPES = [
  'bodyweight',
  'dumbbells',
  'bands',
  'machine',
  'barbell',
  'kettlebell',
  'pullup_bar',
  'bench',
  'cardio_machine'
] as const;

export type WorkoutType = typeof WORKOUT_TYPES[keyof typeof WORKOUT_TYPES];
export type FocusArea = typeof FOCUS_AREAS[keyof typeof FOCUS_AREAS];
export type ActivityLevel = typeof ACTIVITY_LEVELS[keyof typeof ACTIVITY_LEVELS];
export type WorkoutGoal = typeof WORKOUT_GOALS[keyof typeof WORKOUT_GOALS];
export type Intensity = typeof INTENSITIES[keyof typeof INTENSITIES];
export type EquipmentType = typeof EQUIPMENT_TYPES[number];

// Approcci di generazione del piano di allenamento
export const PLAN_GENERATION_APPROACHES = {
  LINEAR: 'linear',
  PERIODIZED: 'periodized',
  AUTO_REGULATED: 'autoregulated'
} as const;

export type PlanGenerationApproach = typeof PLAN_GENERATION_APPROACHES[keyof typeof PLAN_GENERATION_APPROACHES];

// Helper per ottenere le chiavi come array
export const getWorkoutTypes = (): WorkoutType[] => Object.values(WORKOUT_TYPES);
export const getFocusAreas = (): FocusArea[] => Object.values(FOCUS_AREAS);
export const getActivityLevels = (): ActivityLevel[] => Object.values(ACTIVITY_LEVELS);
export const getWorkoutGoals = (): WorkoutGoal[] => Object.values(WORKOUT_GOALS);
export const getIntensities = (): Intensity[] => Object.values(INTENSITIES);