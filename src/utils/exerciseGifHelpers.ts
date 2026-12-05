import { useEffect } from 'react';

/**
 * Hook per pre-caricare le GIF degli esercizi
 */
export function usePreloadExerciseGifs(exerciseIds: string[], baseUrl?: string) {
  useEffect(() => {
    const BASE = baseUrl || 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcG5wYzJwYzJwYzJwYzJw/giphy.gif';
    
    exerciseIds.forEach(id => {
      const img = new Image();
      img.src = `${BASE}/${id}.gif`;
    });
  }, [exerciseIds, baseUrl]);
}

/**
 * Mappa di URL GIF per esercizio (da popolare con URL reali)
 * Formato: { exerciseId: { gif: 'url', fallback: 'url' } }
 */
export const EXERCISE_GIF_URLS: Record<string, { gif: string; fallback: string }> = {
  bench_press: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  biceps_curl: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  bike: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  bird_dog: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  breathe: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  bulgarian_split_squat: {
    gif: 'https://media.giphy.com/media/l4FGFlC4VincVei1q/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  burpees: {
    gif: 'https://media.giphy.com/media/sdPLLtuVeRdJ9DyCej/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  butt_kickers: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  calf_raise: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  cat_cow: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  chest_stretch: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  child_pose: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  chinup: {
    gif: 'https://media.giphy.com/media/h8INkq8LVPpSrcAbWT/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  cobra: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  crunch: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  dead_bug: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  deadlift: {
    gif: 'https://media.giphy.com/media/xT0xenc4lKQlhf1Ohi/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  dip: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  downward_dog: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  dumbbell_bench_press: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  face_pull: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  free: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  glute_bridge: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  goblet_squat: {
    gif: 'https://media.giphy.com/media/3oKIPvcdnW1xs9m5IA/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  hamstring_stretch: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  high_knees: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  hip_flexor_stretch: {
    gif: 'https://media.giphy.com/media/kdWtpfQNVee94RAyFQ/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  hip_thrust: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  hollow_body: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  jump_rope: {
    gif: 'https://media.giphy.com/media/3o6Zt0gK1u0Q7vCI6A/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  jumping_jacks: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  lateral_raise: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  leg_press: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  leg_raise: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  lower_back_stretch: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  lunge: {
    gif: 'https://media.giphy.com/media/r0WOepedKqxNjS3zM0/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  mountain_climber: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  pigeon_pose: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  plank: {
    gif: 'https://media.giphy.com/media/CLjw2mHysNEYw/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  pullup: {
    gif: 'https://media.giphy.com/media/h8INkq8LVPpSrcAbWT/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  pushup: {
    gif: 'https://media.giphy.com/media/ZcpLmSQs5ACLVcyg5N/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  pushup_decline: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  pushup_incline: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  pushup_knee: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  quad_stretch: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  rest: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  reverse_lunge: {
    gif: 'https://media.giphy.com/media/r0WOepedKqxNjS3zM0/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  romanian_deadlift: {
    gif: 'https://media.giphy.com/media/6GQVQG3FsmbDrszX4M/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  row: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  run: {
    gif: 'https://media.giphy.com/media/LnGhqbRoO1l5y/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  russian_twist: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  shoulder_press: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  shoulder_stretch: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  side_plank: {
    gif: 'https://media.giphy.com/media/3o6gDUTsbepOYTqTRK/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  squat: {
    gif: 'https://media.giphy.com/media/13qNgjjIAYSwLe/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  squat_jump: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  swim: {
    gif: 'https://media.giphy.com/media/3o6ZtvJPHrPEI/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  thoracic_rotation: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  triceps_extension: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif'
  },
  triceps_stretch: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  walk: {
    gif: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
  yoga: {
    gif: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif',
    fallback: 'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
  },
};

/**
 * Funzione helper per ottenere l'URL della GIF per un esercizio
 */
export function getExerciseGifUrl(exerciseId: string): { gif: string; fallback: string } | null {
  return EXERCISE_GIF_URLS[exerciseId] || null;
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
