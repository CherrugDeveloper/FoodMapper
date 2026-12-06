/**
 * Sistema di attributions per le immagini degli esercizi
 * Simile a foodImageMetadata.ts ma per GIF/video di esercizi
 * 
 * Le immagini degli esercizi provano da:
 * - GitHub (hasaneyldrm/exercises-dataset) per GIF anime
 * - YouTube/Vimeo per video dimostrazione
 */

export interface ExerciseImageMetadata {
  exerciseId: string;
  exerciseName: string;
  imageUrl: string;
  source: 'github' | 'youtube' | 'vimeo' | 'placeholder';
  sourceUrl: string;
  photographer?: string;
  photographerLink?: string;
  unsplashLink?: string;
  attribution: string;
}

export interface ExerciseImagesMetadata {
  generatedAt: string;
  totalExercises: number;
  exercises: Record<string, ExerciseImageMetadata>;
}

// URL video per esercizi che li supportano (può essere esteso)
const EXERCISES_VIDEO_URLS: Record<string, string> = {
  // Questi possono essere estesi con URL YouTube/Vimeo reali quando disponibili
};

/**
 * Genera metadata dinamico per esercizi
 */
export const generateDynamicMetadata = (exerciseId: string): ExerciseImageMetadata => {
  // URL base per le GIF dagli esercizi GitHub
  const baseGITHUB_URL = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/';
  
  // Mappa di riferimento per alcuni esercizi principali
  const exerciseReferences: Record<string, { filename: string; alternateName?: string }> = {
    walk: { filename: '2133-qPEzJjA.gif' },
    run: { filename: '0685-oLrKqDH.gif' },
    bike: { filename: '2138-H1PESYI.gif' },
    bench_press: { filename: '0025-EIeI8Vf.gif' },
    biceps_curl: { filename: '0968-3omWx6P.gif' },
    pushup: { filename: '3294-A9qxk2F.gif' },
    pullup: { filename: '3293-72BC5Za.gif' },
    squat: { filename: '3168-3xK09Sk.gif' },
    deadlift: { filename: '0032-ila4NZS.gif' },
    plank: { filename: '0464-CosupLu.gif' },
    burpees: { filename: '1160-dK9394r.gif' },
    lunge: { filename: '0054-t8iSghb.gif' },
    mountain_climber: { filename: '0630-RJgzwny.gif' },
    squat_jump: { filename: '2798-RYcV1kH.gif' },
  };
  
  const ref = exerciseReferences[exerciseId];
  const sourceUrl = ref ? `${baseGITHUB_URL}${ref.filename}` : '';
  
  // Determina se è un video o GIF
  const isVideo = !!EXERCISES_VIDEO_URLS[exerciseId];
  const source: 'github' | 'youtube' | 'vimeo' | 'placeholder' = isVideo ? 'youtube' : 'github';
  
  // Attribution basata sulla fonte
  const attribution = isVideo
    ? `<a href="https://github.com/hasaneyldrm/exercises-dataset" target="_blank" rel="noopener noreferrer">Esercizi GIF/Video</a>`
    : `<a href="https://github.com/hasaneyldrm/exercises-dataset" target="_blank" rel="noopener noreferrer">Esercizi GIF</a>`;
  
  return {
    exerciseId,
    exerciseName: exerciseId,
    imageUrl: sourceUrl,
    source,
    sourceUrl,
    attribution,
  };
};

// Cached metadata - populated once and reused
let cachedMetadata: ExerciseImagesMetadata | null = null;
let metadataLoadingPromise: Promise<void> | null = null;

/**
 * Carica i metadati dall'archivio JSON
 */
export const loadExerciseImageMetadata = async (): Promise<ExerciseImagesMetadata> => {
  if (cachedMetadata) {
    return cachedMetadata;
  }

  // Prevent multiple simultaneous loads
  if (metadataLoadingPromise) {
    await metadataLoadingPromise;
    return cachedMetadata || {
      generatedAt: '',
      totalExercises: 0,
      exercises: {}
    };
  }

  metadataLoadingPromise = (async () => {
    if (typeof window === 'undefined') {
      cachedMetadata = {
        generatedAt: '',
        totalExercises: 0,
        exercises: {}
      };
      return;
    }

    try {
      const response = await fetch('/exercise-images-metadata.json');
      if (response.ok) {
        cachedMetadata = await response.json();
      } else {
        cachedMetadata = {
          generatedAt: '',
          totalExercises: 0,
          exercises: {}
        };
      }
    } catch {
      cachedMetadata = {
        generatedAt: '',
        totalExercises: 0,
        exercises: {}
      };
    }
  })();

  await metadataLoadingPromise;
  metadataLoadingPromise = null;
  
  return cachedMetadata || {
    generatedAt: '',
    totalExercises: 0,
    exercises: {}
  };
};

/**
 * Ottiene l'attribution per un esercizio specifico (versione sincrona)
 * Usa i metadati generati dinamicamente se disponibili
 */
export const getExerciseAttribution = (exerciseId: string): string => {
  if (!cachedMetadata) {
    // Genera attribution dinamica basata sugli URL noti
    return generateDynamicMetadata(exerciseId).attribution;
  }
  const meta = cachedMetadata.exercises[exerciseId];
  return meta?.attribution || generateDynamicMetadata(exerciseId).attribution;
};

/**
 * Inizializza il caricamento dei metadati (chiama una volta in un componente top-level)
 */
let metadataInitialized = false;
export const ensureExerciseMetadataLoaded = async (): Promise<void> => {
  if (metadataInitialized) return;
  await loadExerciseImageMetadata();
  metadataInitialized = true;
};

/**
 * Ottiene i metadati completi per un esercizio specifico
 */
export const getExerciseMetadata = async (exerciseId: string): Promise<ExerciseImageMetadata | null> => {
  await ensureExerciseMetadataLoaded();
  
  // Prima controlla nel cache
  if (cachedMetadata?.exercises[exerciseId]) {
    return cachedMetadata.exercises[exerciseId];
  }
  
  // Altrimenti genera dinamicamente
  return generateDynamicMetadata(exerciseId);
};

/**
 * Formatta l'attribution per il display HTML
 */
export const formatExerciseAttribution = (metadata: ExerciseImageMetadata | null): string => {
  if (!metadata) return '';
  return metadata.attribution;
};