import { useEffect } from 'react';
import { resolveDatasetId } from './exerciseMappings';
import { exercisesDataset } from './exercisesDataset';

/**
 * Base URL per le GIF del dataset GymVisual
 * Sorgente: https://github.com/hasaneyldrm/exercises-dataset
 * Attribuzione: © Gym visual — https://gymvisual.com/
 */
export const GYM_VISUAL_GIF_BASE = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main';

/**
 * Interface per le informazioni media di un esercizio
 */
export interface ExerciseMediaInfo {
  gif: string;
  fallback: string | null;
}

/**
 * Mappa delle attività di default per gli esercizi
 */
export const DEFAULT_ACTIVITIES: Record<string, string> = {
  walk: 'Camminata',
  run: 'Corsa',
  bike: 'Bicicletta',
  swim: 'Nuoto',
  jump_rope: 'Corda',
  pushup: 'Piegamenti',
  pushup_knee: 'Piegamenti ginocchia',
  pushup_incline: 'Piegamenti inclinati',
  pushup_decline: 'Piegamenti declinati',
  pullup: 'Trazioni',
  chinup: 'Trazioni supine',
  dip: 'Dip',
  bench_press: 'Panca piana',
  dumbbell_bench_press: 'Panca manubri',
  shoulder_press: 'Military press',
  lateral_raise: 'Alzate laterali',
  face_pull: 'Face pull',
  row: 'Rematore',
  biceps_curl: 'Curl bicipiti',
  triceps_extension: 'Estensioni tricipiti',
  squat: 'Squat',
  goblet_squat: 'Goblet squat',
  lunge: 'Affondi',
  reverse_lunge: 'Affondi indietro',
  bulgarian_split_squat: 'Bulgarian split squat',
  deadlift: 'Stacco da terra',
  romanian_deadlift: 'Stacco rumeno',
  hip_thrust: 'Hip thrust',
  glute_bridge: 'Glute bridge',
  calf_raise: 'Calf raise',
  leg_press: 'Leg press',
  plank: 'Plank',
  side_plank: 'Side plank',
  crunch: 'Crunch',
  russian_twist: 'Russian twist',
  leg_raise: 'Leg raise',
  mountain_climber: 'Mountain climber',
  bird_dog: 'Bird dog',
  dead_bug: 'Dead bug',
  hollow_body: 'Hollow body',
  yoga: 'Yoga',
  cat_cow: 'Cat cow',
  child_pose: 'Posizione del bambino',
  downward_dog: 'Cane a testa in giù',
  cobra: 'Cobra',
  pigeon_pose: 'Piccione',
  hip_flexor_stretch: 'Stretching flessori anca',
  thoracic_rotation: 'Rotazione toracica',
  burpees: 'Burpees',
  jumping_jacks: 'Jumping jacks',
  high_knees: 'High knees',
  butt_kickers: 'Butt kickers',
  squat_jump: 'Squat jump',
  hamstring_stretch: 'Stretching femorali',
  quad_stretch: 'Stretching quadricipiti',
  chest_stretch: 'Stretching pettorali',
  shoulder_stretch: 'Stretching spalle',
  triceps_stretch: 'Stretching tricipiti',
  lower_back_stretch: 'Stretching lombari',
  rest: 'Riposo',
  breathe: 'Respirazione',
  free: 'Libero',
};

/**
 * Ricostruisce un URL GIF dal campo `gif_url` del dataset GymVisual.
 * Il campo `gif_url` è un path relativo (es. "videos/1014-H6ETwO9.gif").
 * Restituisce null se il campo è assente o non termina con .gif
 */
function buildGifUrlFromRelativePath(relativePath: string | undefined): string | null {
  if (!relativePath || !relativePath.endsWith('.gif')) return null;
  return `${GYM_VISUAL_GIF_BASE}/${relativePath}`;
}

/**
 * Ottieni le informazioni media (gif + media_id) dal dataset esterno
 * per un dato ID esercizio. Il campo `id` del dataset è una stringa
 * (es. "1014", "0001").
 */
function getDatasetMediaInfo(exerciseId: string): { gif_url?: string; media_id?: string } | null {
  const entry = (exercisesDataset as unknown as Array<{ id: string; gif_url?: string; media_id?: string }>)?.find(
    (item) => item.id === exerciseId
  );
  return entry ?? null;
}

/**
 * Costruisce l'URL GIF per un ID esercizio del dataset GymVisual
 * @param exerciseId - ID esercizio nel formato "0001", "0002", ecc.
 * @returns Oggetto con URL GIF e fallback, o null se non trovato
 */
export function getGymVisualGifUrl(exerciseId: string): ExerciseMediaInfo | null {
  const resolvedId = resolveDatasetId(exerciseId);
  
  // Per ID numerici del dataset GymVisual (4-5 cifre)
  if (/^\d{4,5}$/.test(resolvedId)) {
    const datasetInfo = getDatasetMediaInfo(resolvedId);
    const gifUrl = buildGifUrlFromRelativePath(datasetInfo?.gif_url);
    if (gifUrl) {
      return { gif: gifUrl, fallback: null };
    }
    // Fallback legacy per esercizi senza gif_url nel dataset
    return { gif: `${GYM_VISUAL_GIF_BASE}/exercises/${resolvedId}.gif`, fallback: null };
  }
  
  return null;
}

/**
 * Mappa manuale di URL GIF per esercizi con ID non numerici o media_id noti
 * Usato come fallback quando non è disponibile il dataset
 */
export const EXERCISE_GIF_URLS: Record<string, { gif: string; fallback: string }> = {
  bench_press: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0025-EIeI8Vf.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0025.gif`,
  },
  biceps_curl: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0968-3omWx6P.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0968.gif`,
  },
  bike: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/2138-H1PESYI.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/2138.gif`,
  },
  bird_dog: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1366-01qpYSe.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1366.gif`,
  },
  breathe: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1713-YUYAMEj.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1713.gif`,
  },
  bulgarian_split_squat: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0987-arsYEd3.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0987.gif`,
  },
  burpees: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1160-dK9394r.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1160.gif`,
  },
  butt_kickers: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0870-qcNN2FN.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0870.gif`,
  },
  alternate_lateral_pulldown: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0007-4IKbhHV.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0007.gif`,
  },
  calf_raise: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0999-9JprnPh.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0999.gif`,
  },
  cat_cow: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3304-MSfvriJ.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3304.gif`,
  },
  chest_stretch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1259-QoHIhPl.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1259.gif`,
  },
  child_pose: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1582-K5xgdvI.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1582.gif`,
  },
  chinup: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0651-0V2YQjW.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0651.gif`,
  },
  cobra: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3662-XPUDTt7.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3662.gif`,
  },
  crunch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0972-tZkGYZ9.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0972.gif`,
  },
  dead_bug: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0276-iny3m5y.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0276.gif`,
  },
  deadlift: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0032-ila4NZS.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0032.gif`,
  },
  dip: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0814-X6C6i5Y.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0814.gif`,
  },
  downward_dog: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1587-HIgYKAB.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1587.gif`,
  },
  dumbbell_bench_press: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0289-SpYC0Kp.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0289.gif`,
  },
  face_pull: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0988-km0sQC0.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0988.gif`,
  },
  free: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/2141-rjtuP6X.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/2141.gif`,
  },
  glute_bridge: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1409-qKBpF7I.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1409.gif`,
  },
  goblet_squat: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1760-yn8yg1r.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1760.gif`,
  },
  hamstring_stretch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1511-99rWm7w.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1511.gif`,
  },
  high_knees: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3636-ealLwvX.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3636.gif`,
  },
  hip_flexor_stretch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1559-2LQkNPW.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1559.gif`,
  },
  hip_thrust: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3236-Pjbc0Kt.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3236.gif`,
  },
  hollow_body: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0507-mbkgB44.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0507.gif`,
  },
  jump_rope: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/2612-e1e76I2.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/2612.gif`,
  },
  jumping_jacks: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3224-1g5bPpA.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3224.gif`,
  },
  lateral_raise: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0977-sTg7iys.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0977.gif`,
  },
  leg_press: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/2287-V07qpXy.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/2287.gif`,
  },
  leg_raise: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0012-UGhRD1A.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0012.gif`,
  },
  lower_back_stretch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1341-yU7w7CA.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1341.gif`,
  },
  lunge: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0054-t8iSghb.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0054.gif`,
  },
  mountain_climber: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0630-RJgzwny.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0630.gif`,
  },
  pigeon_pose: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1353-PsVS1QP.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1353.gif`,
  },
  plank: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0464-CosupLu.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0464.gif`,
  },
  pullup: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0652-lBDjFxJ.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0652.gif`,
  },
  pushup: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0662-I4hDWkc.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0662.gif`,
  },
  pushup_decline: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1274-vptOQ4N.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1274.gif`,
  },
  pushup_incline: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0492-CB8WET1.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0492.gif`,
  },
  pushup_knee: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1273-wigSg76.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1273.gif`,
  },
  quad_stretch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1512-qBcKorM.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1512.gif`,
  },
  rest: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1708-GxDwDX0.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1708.gif`,
  },
  reverse_lunge: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0078-VaP75jl.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0078.gif`,
  },
  romanian_deadlift: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0085-wQ2c4XD.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0085.gif`,
  },
  row: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0027-eZyBC3j.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0027.gif`,
  },
  run: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0685-oLrKqDH.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0685.gif`,
  },
  russian_twist: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0687-XVDdcoj.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0687.gif`,
  },
  shoulder_press: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0997-peAeMR3.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0997.gif`,
  },
  shoulder_stretch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1271-Uto7l43.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1271.gif`,
  },
  side_plank: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3544-5VXmnV5.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3544.gif`,
  },
  squat: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3168-3xK09Sk.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3168.gif`,
  },
  squat_jump: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/2798-RYcV1kH.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/2798.gif`,
  },
  swim: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/3433-SP3hUez.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/3433.gif`,
  },
  thoracic_rotation: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1011-S1JXDAG.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1011.gif`,
  },
  triceps_extension: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0018-7HcfMBP.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0018.gif`,
  },
  triceps_stretch: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0817-uOV3Itw.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0817.gif`,
  },
  walk: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/0685-oLrKqDH.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/0685.gif`,
  },
  yoga: {
    gif: `${GYM_VISUAL_GIF_BASE}/videos/1494-bWlZvXh.gif`,
    fallback: `${GYM_VISUAL_GIF_BASE}/exercises/1494.gif`,
  },
};

/**
 * Unifica la risoluzione delle informazioni media per un esercizio
 * Usa un'unica funzione per evitare catene di fallback duplicate
 * 
 * @param exerciseId - ID esercizio (può essere slug come "walk" o ID numerico come "0685")
 * @returns Oggetto con URL GIF e fallback, o null se non trovato
 */
export function getExerciseMedia(exerciseId: string): ExerciseMediaInfo | null {
  // Prima controlla la mappa manuale per ID non numerici
  const manualEntry = EXERCISE_GIF_URLS[exerciseId];
  if (manualEntry) {
    return manualEntry;
  }

  // Per ID numerici o legacy, risolvi tramite exerciseMappings
  const resolvedId = resolveDatasetId(exerciseId);
  
  // Se l'ID risolto è diverso (era un legacy slug), controlla di nuovo la mappa manuale
  if (resolvedId !== exerciseId) {
    const resolvedEntry = EXERCISE_GIF_URLS[resolvedId];
    if (resolvedEntry) {
      return resolvedEntry;
    }
  }
  
  // Per ID numerici del dataset GymVisual (4-5 cifre)
  if (/^\d{4,5}$/.test(resolvedId)) {
    const datasetInfo = getDatasetMediaInfo(resolvedId);
    const gifUrl = buildGifUrlFromRelativePath(datasetInfo?.gif_url);
    if (gifUrl) {
      return { gif: gifUrl, fallback: null };
    }
    // Fallback legacy per esercizi senza gif_url nel dataset
    return { gif: `${GYM_VISUAL_GIF_BASE}/exercises/${resolvedId}.gif`, fallback: null };
  }
  
  return null;
}

/**
 * Hook per pre-caricare le GIF degli esercizi
 */
export function usePreloadExerciseGifs(
  exerciseIds: string[],
  baseUrl: string = GYM_VISUAL_GIF_BASE
): void {
  useEffect(() => {
    exerciseIds.forEach(id => {
      const media = getExerciseMedia(id);
      if (media?.gif) {
        const img = new Image();
        img.src = media.gif;
      }
    });
  }, [exerciseIds, baseUrl]);
}

/**
 * Converte un URL video (YouTube o Vimeo) nel corrispondente URL di embed.
 * Supporta:
 *  - https://www.youtube.com/watch?v=ID
 *  - https://youtu.be/ID
 *  - https://www.youtube.com/embed/ID
 *  - https://vimeo.com/ID
 * Restituisce null se l'URL non è riconosciuto.
 */
export function getVideoEmbedUrl(videoUrl?: string): string | null {
  if (!videoUrl) return null;
  try {
    const url = new URL(videoUrl);
    const host = url.hostname.replace(/^www\./, '');

    // YouTube
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (url.pathname.startsWith('/embed/')) {
        return 'https://www.youtube.com/embed/' + url.pathname.split('/')[2];
      }
      const id = url.searchParams.get('v');
      if (id) return 'https://www.youtube.com/embed/' + id;
    }
    if (host === 'youtu.be') {
      const id = url.pathname.slice(1);
      if (id) return 'https://www.youtube.com/embed/' + id;
    }

    // Vimeo
    if (host === 'vimeo.com') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      if (id) return 'https://player.vimeo.com/video/' + id;
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Risolve le informazioni media per un esercizio mostrato in un modal
 * Usa la catena di fallback: dataset → manual map → placeholder
 */
export function resolveExerciseMedia(
  exerciseId: string,
  directGifUrl?: string | null
): ExerciseMediaInfo | null {
  // Prima controlla qualsiasi URL GIF diretto
  if (directGifUrl) {
    return { gif: directGifUrl, fallback: directGifUrl };
  }
  
  // Poi usa getExerciseMedia per risolvere tramite dataset o mappa manuale
  return getExerciseMedia(exerciseId);
}