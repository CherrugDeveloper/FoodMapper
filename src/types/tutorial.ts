/**
 * Tipi per il sistema di tutorial video
 */

export type TutorialStepContentType = 'text' | 'video' | 'image';

export interface TutorialStep {
  id: string;
  title: string;
  content: string; // testo o video URL
  contentType: TutorialStepContentType;
  videoId?: string; // YouTube video ID
  imageUrl?: string;
  order: number;
  required: boolean;
  skipable: boolean;
  targetTab?: string; // Optional property to navigate to a specific tab when this step is completed
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  steps: TutorialStep[];
  completedKey: string; // per localStorage
  category: 'onboarding' | 'diet' | 'workout' | 'settings' | 'general' | 'calculator' | 'tracking' | 'cooking' | 'shopping' | 'health' | 'information';
  trigger: 'first_time' | 'manual' | 'contextual';
}

export interface TutorialProgress {
  tutorialId: string;
  completedSteps: string[];
  currentStep: number;
  lastAccessed: string;
  completed: boolean;
}

export const TUTORIAL_VIDEOS = {
  diet_overview: {
    youtubeId: 'dQw4w9WgXcQ', // Placeholder - sostituire con video reale
    title: 'Che towero del piano alimentare',
    description: 'Come navigare e utilizzare il piano alimentare FoodMapper'
  },
  workout_overview: {
    youtubeId: 'dQw4w9WgXcQ', // Placeholder
    title: 'Guida al piano di allenamento',
    description: 'Come utilizzare i piani di allenamento personalizzati'
  },
  fodmap_basics: {
    youtubeId: 'dQw4w9WgXcQ', // Placeholder
    title: 'Principi base del FODMAP',
    description: 'Capire cos\'è il FODMAP e come influenza la dieta'
  },
  micronutrients: {
    youtubeId: 'dQw4w9WgXcQ', // Placeholder
    title: 'Micronutrienti e salute',
    description: 'Come monitorare i micronutrienti nel tuo piano alimentare'
  },
  food_substitution: {
    youtubeId: 'dQw4w9WgXcQ', // Placeholder
    title: 'Sostituzione alimenti',
    description: 'Come sostituire alimenti non graditi o non disponibili'
  }
} as const;

export type TutorialId = keyof typeof TUTORIAL_VIDEOS;