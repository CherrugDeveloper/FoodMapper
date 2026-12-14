import { useEffect } from 'react';

/**
 * Base URL per le GIF del dataset GymVisual
 * Sorgente: https://github.com/hasaneyldrm/exercises-dataset
 * Attribuzione: © Gym visual — https://gymvisual.com/
 */
const GYM_VISUAL_GIF_BASE = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main';

/**
 * Hook per pre-caricare le GIF degli esercizi
 */
export function usePreloadExerciseGifs(exerciseIds: string[], baseUrl?: string) {
  useEffect(() => {
    exerciseIds.forEach(id => {
      const entry = EXERCISE_GIF_URLS[id];
      if (!entry) {
        // Per ID numerici del dataset GymVisual, costruisci l'URL dinamicamente
        if (/^\d{4}$/.test(id)) {
          const img = new Image();
          img.src = getGymVisualGifUrl(id);
        }
        return;
      }
      const img = new Image();
      img.src = entry.gif;
    });
  }, [exerciseIds, baseUrl]);
}

/**
 * Costruisce l'URL GIF per un ID esercizio del dataset GymVisual
 * @param exerciseId - ID esercizio nel formato "0001", "0002", ecc.
 * @returns URL completo della GIF
 */
export function getGymVisualGifUrl(exerciseId: string): string {
  return `${GYM_VISUAL_GIF_BASE}/videos/${exerciseId}-XXX.gif`;
}

/**
 * Mappa di URL GIF per esercizio (GIF uniche e verificate per ogni esercizio)
 * Formato: { exerciseId: { gif: 'url', fallback: 'url' } }
 * Sorgente: hasaneyldrm/exercises-dataset (1324 esercizi con GIF anatomiche)
 */
export const EXERCISE_GIF_URLS: Record<string, { gif: string; fallback: string }> = {
  bench_press: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0025-EIeI8Vf.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0025-EIeI8Vf.gif'
  },
  biceps_curl: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0968-3omWx6P.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0968-3omWx6P.gif'
  },
  bike: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2138-H1PESYI.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2138-H1PESYI.gif'
  },
  bird_dog: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1366-01qpYSe.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1366-01qpYSe.gif'
  },
  breathe: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1713-YUYAMEj.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1713-YUYAMEj.gif'
  },
  bulgarian_split_squat: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0987-arsYEd3.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0987-arsYEd3.gif'
  },
  burpees: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1160-dK9394r.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1160-dK9394r.gif'
  },
  butt_kickers: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0870-qcNN2FN.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0870-qcNN2FN.gif'
  },
  alternate_lateral_pulldown: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0007-4IKbhHV.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0007-4IKbhHV.gif'
  },
  calf_raise: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0999-9JprnPh.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0999-9JprnPh.gif'
  },
  cat_cow: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3304-MSfvriJ.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3304-MSfvriJ.gif'
  },
  chest_stretch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1259-QoHIhPl.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1259-QoHIhPl.gif'
  },
  child_pose: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1582-K5xgdvI.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1582-K5xgdvI.gif'
  },
  chinup: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0651-0V2YQjW.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0651-0V2YQjW.gif'
  },
  cobra: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3662-XPUDTt7.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3662-XPUDTt7.gif'
  },
  crunch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0972-tZkGYZ9.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0972-tZkGYZ9.gif'
  },
  dead_bug: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0276-iny3m5y.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0276-iny3m5y.gif'
  },
  deadlift: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0032-ila4NZS.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0032-ila4NZS.gif'
  },
  dip: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0814-X6C6i5Y.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0814-X6C6i5Y.gif'
  },
  downward_dog: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1587-HIgYKAB.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1587-HIgYKAB.gif'
  },
  dumbbell_bench_press: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0289-SpYC0Kp.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0289-SpYC0Kp.gif'
  },
  face_pull: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0988-km0sQC0.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0988-km0sQC0.gif'
  },
  free: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2141-rjtuP6X.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2141-rjtuP6X.gif'
  },
  glute_bridge: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1409-qKBpF7I.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1409-qKBpF7I.gif'
  },
  goblet_squat: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1760-yn8yg1r.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1760-yn8yg1r.gif'
  },
  hamstring_stretch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1511-99rWm7w.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1511-99rWm7w.gif'
  },
  high_knees: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3636-ealLwvX.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3636-ealLwvX.gif'
  },
  hip_flexor_stretch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1559-2LQkNPW.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1559-2LQkNPW.gif'
  },
  hip_thrust: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3236-Pjbc0Kt.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3236-Pjbc0Kt.gif'
  },
  hollow_body: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0507-mbkgB44.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0507-mbkgB44.gif'
  },
  jump_rope: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2612-e1e76I2.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2612-e1e76I2.gif'
  },
  jumping_jacks: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3224-1g5bPpA.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3224-1g5bPpA.gif'
  },
  lateral_raise: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0977-sTg7iys.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0977-sTg7iys.gif'
  },
  leg_press: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2287-V07qpXy.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2287-V07qpXy.gif'
  },
  leg_raise: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0012-UGhRD1A.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0012-UGhRD1A.gif'
  },
  lower_back_stretch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1341-yU7w7CA.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1341-yU7w7CA.gif'
  },
  lunge: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0054-t8iSghb.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0054-t8iSghb.gif'
  },
  mountain_climber: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0630-RJgzwny.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0630-RJgzwny.gif'
  },
  pigeon_pose: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1353-PsVS1QP.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1353-PsVS1QP.gif'
  },
  plank: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0464-CosupLu.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0464-CosupLu.gif'
  },
  pullup: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3293-72BC5Za.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3293-72BC5Za.gif'
  },
  pushup: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3294-A9qxk2F.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3294-A9qxk2F.gif'
  },
  pushup_decline: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1274-vptOQ4N.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1274-vptOQ4N.gif'
  },
  pushup_incline: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0492-CB8WET1.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0492-CB8WET1.gif'
  },
  pushup_knee: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1273-wigSg76.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1273-wigSg76.gif'
  },
  quad_stretch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1512-qBcKorM.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1512-qBcKorM.gif'
  },
  rest: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1708-GxDwDX0.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1708-GxDwDX0.gif'
  },
  reverse_lunge: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0078-VaP75jl.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0078-VaP75jl.gif'
  },
  romanian_deadlift: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0085-wQ2c4XD.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0085-wQ2c4XD.gif'
  },
  row: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0027-eZyBC3j.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0027-eZyBC3j.gif'
  },
  run: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0685-oLrKqDH.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0685-oLrKqDH.gif'
  },
  russian_twist: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0687-XVDdcoj.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0687-XVDdcoj.gif'
  },
  shoulder_press: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0997-peAeMR3.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0997-peAeMR3.gif'
  },
  shoulder_stretch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1271-Uto7l43.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1271-Uto7l43.gif'
  },
  side_plank: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3544-5VXmnV5.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3544-5VXmnV5.gif'
  },
  squat: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3168-3xK09Sk.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3168-3xK09Sk.gif'
  },
  squat_jump: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2798-RYcV1kH.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2798-RYcV1kH.gif'
  },
  swim: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3433-SP3hUez.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3433-SP3hUez.gif'
  },
  thoracic_rotation: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1011-S1JXDAG.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1011-S1JXDAG.gif'
  },
  triceps_extension: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0018-7HcfMBP.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0018-7HcfMBP.gif'
  },
  triceps_stretch: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0817-uOV3Itw.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0817-uOV3Itw.gif'
  },
  walk: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2133-qPEzJjA.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2133-qPEzJjA.gif'
  },
  yoga: {
    gif: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1494-bWlZvXh.gif',
    fallback: 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1494-bWlZvXh.gif'
  },
};

/**
 * Funzione helper per ottenere l'URL della GIF per un esercizio
 * Per ID numerici del dataset GymVisual (es. "0001"), costruisce l'URL dinamicamente
 * @param exerciseId - ID esercizio
 * @param mediaId - Codice video opzionale per costruire l'URL (formato: "2gPfomN")
 * @returns Oggetto con URL GIF e fallback, o null se non trovato
 */
export function getExerciseGifUrl(exerciseId: string, mediaId?: string): { gif: string; fallback: string } | null {
  // Prima controlla la mappatura manuale
  const manualEntry = EXERCISE_GIF_URLS[exerciseId];
  if (manualEntry) {
    return manualEntry;
  }
  
  // Per ID numerici del dataset GymVisual (4 cifre), costruisci l'URL dinamicamente
  // Usa mediaId se fornito, altrimenti genera un placeholder
  const numericIdPattern = /^\d{4}$/;
  if (numericIdPattern.test(exerciseId)) {
    const code = mediaId || 'GIF';
    const baseUrl = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main';
    const gifUrl = `${baseUrl}/videos/${exerciseId}-${code}.gif`;
    return {
      gif: gifUrl,
      fallback: gifUrl
    };
  }
  
  return null;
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