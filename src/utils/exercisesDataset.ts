import exercisesDataset from '../assets/exercises_dataset.json';
export { exercisesDataset };

import { formatSetsReps } from './workoutData';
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
  'stationary bike': ['stationary_bike'],
  'rowing machine': ['cardio_machine'],
  'elliptical': ['elliptical_machine'],
  'stair master': ['cardio_machine'],
  'assisted': ['assisted'],
  'band': ['bands'],
  'bosu ball': ['bodyweight'],
  'ez barbell': ['ez_barbell'],
  'hammer': ['hammer'],
  'leverage machine': ['leverage_machine'],
  'medicine ball': ['medicine_ball'],
  'olympic barbell': ['barbell'],
  'roller': ['roller'],
  'rope': ['rope'],
  'skierg machine': ['skierg_machine'],
  'sled machine': ['sled_machine'],
  'smith machine': ['smith_machine'],
  'stability ball': ['stability_ball'],
  'stepmill machine': ['stepmill_machine'],
  'tire': ['tire'],
  'trap bar': ['trap_bar'],
  'upper body ergometer': ['upper_body_ergometer'],
  'weighted': ['bodyweight'],
  'wheel roller': ['wheel_roller'],
  'resistance band': ['resistance_band'],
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
  // GymVisual categories
  'lower arms': 'strength_core',
  'neck': 'strength_core',
  'upper legs': 'strength_lower',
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
  if (nameLower.includes('run') || nameLower.includes('jog') || nameLower.includes('sprint')) return 9.0;
  if (nameLower.includes('walk')) return 3.5;
  if (nameLower.includes('bike') || nameLower.includes('cycling') || nameLower.includes('cycle')) return 7.0;
  if (nameLower.includes('swim')) return 6.0;
  if (nameLower.includes('push')) return 3.8;
  if (nameLower.includes('squat')) return 5.0;
  if (nameLower.includes('deadlift')) return 6.0;
  if (nameLower.includes('lunge')) return 4.5;
  if (nameLower.includes('plank')) return 3.0;
  if (nameLower.includes('pull') || nameLower.includes('chin')) return 8.0;
  if (nameLower.includes('bench')) return 5.0;
  if (nameLower.includes('burpee') || nameLower.includes('jump')) return 10.0;
  if (nameLower.includes('yoga') || nameLower.includes('stretch')) return 2.0;
  if (nameLower.includes('curl') || nameLower.includes('raise') || nameLower.includes('extension')) return 3.0;
  if (nameLower.includes('row')) return 4.5;
  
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

function getRecommendedSetsReps(category: ExerciseCategory, _equipment: EquipmentType[]): string {
  const prescription = getDefaultPrescription(category);
  if (prescription.sets && prescription.reps) {
    return formatSetsReps(`${prescription.sets} x ${prescription.reps}`);
  }
  return '3×10-12';
}

interface DefaultPrescription {
  sets?: number;
  reps?: string;
  holdSec?: number;
  restSec?: number;
  durationMin?: number;
}

function getDefaultPrescription(category: ExerciseCategory): DefaultPrescription {
  switch (category) {
    case 'cardio':
      return { durationMin: 30 };
    case 'strength_upper':
    case 'strength_lower':
      return { sets: 3, reps: '10-12', restSec: 90 };
    case 'strength_core':
      return { sets: 3, reps: '30-45', holdSec: 40, restSec: 60 };
    case 'mobility':
    case 'yoga':
    case 'stretching':
      return { durationMin: 5 };
    case 'hiit':
      return { sets: 4, reps: '30', restSec: 30, durationMin: 10 };
    case 'rest':
      return { durationMin: 15 };
    default:
      return { sets: 3, reps: '10-12', restSec: 90 };
  }
}

/**
* Calcola durata stimata in minuti per un esercizio di forza/core
 * basato su serie, ripetizioni, hold time e recuperi
 */
export function calculateStrengthDuration(
  sets: number,
  repsPerSet: number,
  restSec: number,
  holdSec?: number
): number {
  const workTimeSec = holdSec ? sets * holdSec : sets * repsPerSet * 3; // 3 sec per rep
  const totalRestSec = (sets - 1) * restSec;
  return Math.round((workTimeSec + totalRestSec) / 60 * 10) / 10; // 1 decimale
}

/**
 * Estrae reps numeriche da stringa (es. "12-15" -> 13.5)
 */
export function parseRepsRange(reps: string): number {
  if (reps.includes('-')) {
    const [min, max] = reps.split('-').map(Number);
    return (min + max) / 2;
  }
  const num = parseInt(reps, 10);
  return isNaN(num) ? 10 : num;
}

/**
 * Base URL per le GIF del dataset GymVisual
 * Sorgente: https://github.com/hasaneyldrm/exercises-dataset
 * Attribuzione: © Gym visual — https://gymvisual.com/
 */
const GYM_VISUAL_GIF_BASE = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main';

/**
 * Recupera le informazioni GIF per un esercizio dato l'ID
 * @param exerciseId - ID esercizio (es. "0001")
 * @returns Oggetto con URL GIF e fallback, o null se l'esercizio non è trovato
 */
export function getExerciseGifInfo(exerciseId: string): { gif: string; fallback: string } | null {
  const exercise = (exercisesDataset as ExternalExercise[]).find(e => e.id === exerciseId);
  if (!exercise) {
    return null;
  }
  
  const gifUrl = `${GYM_VISUAL_GIF_BASE}/${exercise.gif_url}`;
  return {
    gif: gifUrl,
    fallback: gifUrl
  };
}

/**
 * Recupera il media_id per un esercizio dato l'ID
 * @param exerciseId - ID esercizio (es. "0001")
 * @returns Codice video (es. "2gPfomN") o null se non trovato
 */
export function getExerciseMediaId(exerciseId: string): string | null {
  const exercise = (exercisesDataset as ExternalExercise[]).find(e => e.id === exerciseId);
  return exercise?.media_id || null;
}

export function convertExercise(ext: ExternalExercise): ExerciseInfo {
  const mappedEquipment = EQUIPMENT_MAPPING[ext.equipment] || ['bodyweight'];
  const mappedCategory = CATEGORY_MAPPING[ext.category] || 'strength_upper';
  const met = calculateMET(ext.name, mappedEquipment, mappedCategory);
  const prescription = getDefaultPrescription(mappedCategory);
  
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
    recommendedDurationMin: prescription.durationMin ?? getRecommendedDuration(mappedCategory, met),
    recommendedSetsReps: getRecommendedSetsReps(mappedCategory, mappedEquipment),
  };
}
