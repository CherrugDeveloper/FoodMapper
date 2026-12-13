import exercisesDataset from '../assets/exercises_dataset.json';
export { exercisesDataset };

import type {
  ExerciseInfo,
  ExerciseCategory,
  EquipmentType,
  DifficultyLevel
} from './workoutData';

// Mapping equipment dal dataset esterno ai tipi interni
export const EQUIPMENT_MAPPING: Record<string, EquipmentType[]> = {
  'body weight': ['bodyweight'],
  'bodyweight': ['bodyweight'],
  'dumbbell': ['dumbbells'],
  'dumbbells': ['dumbbells'],
  'barbell': ['barbell'],
  'bar': ['barbell'],
  'kettlebell': ['kettlebell'],
  'bands': ['bands'],
  'resistance bands': ['bands'],
  'machine': ['machine'],
  'cable': ['machine'],
  'cable machine': ['machine'],
  'leg press': ['machine'],
  'pulley': ['machine'],
  'pullup bar': ['pullup_bar'],
  'pull-up bar': ['pullup_bar'],
  'bench': ['bench'],
  'cardio machine': ['cardio_machine'],
  'treadmill': ['cardio_machine'],
  'bike': ['cardio_machine'],
  'stationary bike': ['cardio_machine'],
  'rowing machine': ['cardio_machine'],
  'elliptical': ['cardio_machine'],
  'stair master': ['cardio_machine'],
};

// Mapping categoria dal dataset esterno ai categorie interne
export const CATEGORY_MAPPING: Record<string, ExerciseCategory> = {
  'cardio': 'cardio',
  'running': 'cardio',
  'walking': 'cardio',
  'cycling': 'cardio',
  'elliptical': 'cardio',
  'rowing': 'cardio',
  'jumping rope': 'cardio',
  'jump rope': 'cardio',
  'pull': 'strength_upper',
  'push': 'strength_upper',
  'chest': 'strength_upper',
  'back': 'strength_upper',
  'shoulders': 'strength_upper',
  'arms': 'strength_upper',
  'upper body': 'strength_upper',
  'upper_arms': 'strength_upper',
  'legs': 'strength_lower',
  'lower body': 'strength_lower',
  'lower_legs': 'strength_lower',
  'quadriceps': 'strength_lower',
  'hamstrings': 'strength_lower',
  'glutes': 'strength_lower',
  'calves': 'strength_lower',
  'waist': 'strength_core',
  'core': 'strength_core',
  'abs': 'strength_core',
  'abdomen': 'strength_core',
  'mobility': 'mobility',
  'yoga': 'yoga',
  'stretching': 'stretching',
  'flexibility': 'stretching',
  'hiit': 'hiit',
  'plyometrics': 'hiit',
  'rest': 'rest',
};

// Mapping target muscle dal dataset esterno ai muscoli interni
export const TARGET_MUSCLE_MAPPING: Record<string, string> = {
  'abs': 'abs',
  'abdominals': 'abs',
  'arms': 'arms',
  'back': 'back',
  'bench press': 'chest',
  'biceps': 'biceps',
  'body': 'full_body',
  'calves': 'calves',
  'chest': 'chest',
  'core': 'core',
  'delts': 'shoulders',
  'deltoids': 'shoulders',
  'diaphragm': 'core',
  'elliptical': 'cardio',
  'extensions': 'shoulders',
  'face pull': 'rear_delts',
  'feet': 'lower_legs',
  'glutes': 'glutes',
  'hamstrings': 'hamstrings',
  'hip flexors': 'hip_flexors',
  'hip': 'hip_flexors',
  'lats': 'back',
  'legs': 'legs',
  'lower back': 'lower_back',
  'neck': 'neck',
  'obliques': 'abs',
  'pecs': 'chest',
  'quadriceps': 'quadriceps',
  'rear delts': 'rear_delts',
  'shoulders': 'shoulders',
  'side delts': 'shoulders',
  'sit bones': 'hips',
  'spine': 'core',
  'squat': 'quadriceps',
  'triceps': 'triceps',
  'upper back': 'back',
  'waist': 'core',
};

export interface ExternalExercise {
  id: string;
  name: string;
  category: string;
  body_part: string;
  equipment: string;
  instructions: { [lang: string]: string };
  instruction_steps: { [lang: string]: string[] };
  muscle_group: string;
  secondary_muscles: string[];
  target: string;
  image: string;
  gif_url: string;
  media_id: string;
  created_at: string;
  attribution: string;
}

function calculateMET(name: string, _equipment: EquipmentType[], _category: ExerciseCategory): number {
  const nameLower = name.toLowerCase();
  if (nameLower.includes('run')) return 9.0;
  if (nameLower.includes('walk')) return 3.5;
  if (nameLower.includes('push')) return 3.8;
  if (nameLower.includes('squat')) return 5.0;
  
  return 5.0;
}

function calculateIntensity(met: number): 'low' | 'moderate' | 'high' | 'very_high' {
  if (met <= 3.5) return 'low';
  if (met <= 6.0) return 'moderate';
  if (met <= 10.0) return 'high';
  return 'very_high';
}

function calculateDifficulty(met: number, _equipment: EquipmentType[], _name: string): DifficultyLevel {
  return met > 8 ? 'advanced' : (met > 5 ? 'intermediate' : 'beginner');
}

function getTrainingType(category: ExerciseCategory): 'cardio' | 'strength' | 'yoga' | 'mixed' {
  if (category === 'cardio' || category === 'hiit') return 'cardio';
  if (category === 'yoga') return 'yoga';
  if (category.startsWith('strength')) return 'strength';
  return 'mixed';
}

function normalizeTargetMuscles(target: string, _category: ExerciseCategory): string[] {
  const m = TARGET_MUSCLE_MAPPING[target.toLowerCase()] || target;
  return [m];
}

function getRecommendedDuration(_category: ExerciseCategory, _met: number): number {
  return 30;
}

function getRecommendedSetsReps(_category: ExerciseCategory, _equipment: EquipmentType[]): string {
  return '3 serie - 10-12 rip';
}

export function convertExercise(ext: ExternalExercise): ExerciseInfo {
  const mappedEquipment = EQUIPMENT_MAPPING[ext.equipment] || ['bodyweight'];
  const mappedCategory = CATEGORY_MAPPING[ext.category] || 'strength_upper';
  const met = calculateMET(ext.name, mappedEquipment, mappedCategory);
  
  return {
    id: ext.id,
    name: ext.name,
    anim: 'rest' as const,
    category: mappedCategory,
    type: getTrainingType(mappedCategory),
    equipment: mappedEquipment,
    met,
    caloriesPerMinute: Math.round(met * 70 * (1/60)),
    intensity: calculateIntensity(met),
    difficulty: calculateDifficulty(met, mappedEquipment, ext.name),
    targetMuscles: normalizeTargetMuscles(ext.target, mappedCategory),
    secondaryMuscles: ext.secondary_muscles.map(m => TARGET_MUSCLE_MAPPING[m.toLowerCase()] || m),
    instructions: ext.instructions.en || ext.instructions.it || '',
    steps: ext.instruction_steps.en || ext.instruction_steps.it || [],
    gifUrl: ext.gif_url,
    recommendedDurationMin: getRecommendedDuration(mappedCategory, met),
    recommendedSetsReps: getRecommendedSetsReps(mappedCategory, mappedEquipment),
  };
}
