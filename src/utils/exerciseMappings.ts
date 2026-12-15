/**
 * Mapping centralizzato tra ID legacy/slug di allenamento e ID del dataset GymVisual.
 * Tutti gli ID sono verificati contro src/assets/exercises_dataset.json (hasaneyldrm/exercises-dataset).
 */
export const LEGACY_TO_GYM_VISUAL_MAP: Record<string, string> = {
  'walk': '0685', // run (camminata/corsa) - media_id oLrKqDH
  'pushup': '0662', // push-up standard - media_id I4hDWkc
  'alternate_lateral_pulldown': '0007', // alternate lateral pulldown - media_id 4IKbhHV
  'pullup': '0652', // pull-up standard - media_id lBDjFxJ
  'squat': '1462', // barbell full squat (side pov) - media_id iYzB0Cz
  'bench_press': '0025', // barbell bench press - media_id EIeI8Vf
  'plank': '1775', // side plank hip adduction (plank statico) - media_id VO2qeJg
  'burpee': '1160', // burpee - media_id dK9394r
  'lunges': '3582', // lunge with jump - media_id PM1PZjg
  'bicep_curl': '0031', // barbell curl - media_id 25GPyDY
  'tricep_extension': '0018', // assisted standing triceps extension - media_id 7HcfMBP
  'shoulder_press': '0404', // dumbbell seated shoulder press - media_id f1jf47L
};

export function resolveDatasetId(exerciseId: string): string {
  return LEGACY_TO_GYM_VISUAL_MAP[exerciseId] || exerciseId;
}
