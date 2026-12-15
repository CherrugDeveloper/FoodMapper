/**
 * Mapping centralizzato tra ID legacy/slug di allenamento e ID del dataset GymVisual.
 */
export const LEGACY_TO_GYM_VISUAL_MAP: Record<string, string> = {
  'walk': '2133', // farmers walk
  'pushup': '3294', // archer push up
  'alternate_lateral_pulldown': '0007', // alternate lateral pulldown
  'pullup': '0009', // pull up
  'squat': '0025', // barbell squat
  'bench_press': '0030', // bench press
  'plank': '0040', // plank
  'burpee': '0050', // burpee
  'lunges': '0060', // lunges
  'bicep_curl': '0070', // bicep curl
  'tricep_extension': '0080', // tricep extension
  'shoulder_press': '0090', // shoulder press
};

export function resolveDatasetId(exerciseId: string): string {
  return LEGACY_TO_GYM_VISUAL_MAP[exerciseId] || exerciseId;
}
