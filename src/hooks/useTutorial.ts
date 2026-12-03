import { useState, useCallback, useEffect, useMemo } from 'react';
import type { Tutorial, TutorialStep, TutorialProgress } from '../types/tutorial';

const STORAGE_KEY_PREFIX = 'foodmapper_tutorial_';

export interface TutorialState {
  currentTutorial: Tutorial | null;
  currentStepIndex: number;
  showTutorial: (tutorialId: string) => boolean;
}

export interface UseTutorialReturn {
  currentTutorial: Tutorial | null;
  currentStepIndex: number;
  currentStep: TutorialStep | null;
  showTutorial: (tutorialId: string) => boolean;
  completeStep: (stepId: string) => void;
  resetTutorial: (tutorialId: string) => void;
  dismissTutorial: (tutorialId: string) => void;
  goToNextStep: () => void;
  goToPrevStep: () => void;
  goToStep: (index: number) => void;
  startTutorial: (tutorialId: string) => void;
}

export function useTutorial(
  tutorials: Tutorial[] = [],
  autoStart?: string // Optional tutorialId to auto-start
): UseTutorialReturn {
  const [progress, setProgress] = useState<Record<string, TutorialProgress>>({});
  const [currentTutorialId, setCurrentTutorialId] = useState<string | null>(autoStart || null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Load progress from localStorage on mount
  useEffect(() => {
    const loaded: Record<string, TutorialProgress> = {};
    tutorials.forEach(tutorial => {
      try {
        const stored = localStorage.getItem(`${STORAGE_KEY_PREFIX}${tutorial.id}`);
        if (stored) {
          loaded[tutorial.id] = JSON.parse(stored);
        }
      } catch {
        // Ignore parse errors
      }
    });
    setProgress(loaded);
  }, [tutorials]);

  // Persist progress to localStorage
  useEffect(() => {
    Object.entries(progress).forEach(([id, p]) => {
      try {
        localStorage.setItem(`${STORAGE_KEY_PREFIX}${id}`, JSON.stringify(p));
      } catch {
        // Ignore storage errors
      }
    });
  }, [progress]);

  const showTutorial = useCallback((tutorialId: string): boolean => {
    const tutorial = tutorials.find(t => t.id === tutorialId);
    if (!tutorial) return false;
    
    const tutorialProgress = progress[tutorialId];
    
    // Don't show if completed
    if (tutorialProgress?.completed) return false;
    
    // Show based on trigger type
    if (tutorial.trigger === 'first_time') {
      return !tutorialProgress;
    }
    
    return true;
  }, [tutorials, progress]);

  const currentTutorial = useMemo(() => {
    if (!currentTutorialId) return null;
    return tutorials.find(t => t.id === currentTutorialId) || null;
  }, [tutorials, currentTutorialId]);

  const currentStep = useMemo(() => {
    if (!currentTutorial) return null;
    return currentTutorial.steps[currentStepIndex] || null;
  }, [currentTutorial, currentStepIndex]);

  const completeStep = useCallback((stepId: string) => {
    const tutorialId = currentTutorialId;
    if (!tutorialId) return;
    
    setProgress(prev => {
      const current = prev[tutorialId] || {
        tutorialId,
        completedSteps: [],
        currentStep: 0,
        lastAccessed: new Date().toISOString(),
        completed: false,
      };
      
      const newCompletedSteps = current.completedSteps.includes(stepId)
        ? current.completedSteps
        : [...current.completedSteps, stepId];
      
      const tutorial = tutorials.find(t => t.id === tutorialId);
      const totalSteps = tutorial?.steps.length || 0;
      
      return {
        ...prev,
        [tutorialId]: {
          ...current,
          completedSteps: newCompletedSteps,
          completed: newCompletedSteps.length >= totalSteps,
          lastAccessed: new Date().toISOString(),
        },
      };
    });
  }, [tutorials, currentTutorialId]);

  const resetTutorial = useCallback((tutorialId: string) => {
    setProgress(prev => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [tutorialId]: _removed, ...rest } = prev;
      return rest;
    });
    if (currentTutorialId === tutorialId) {
      setCurrentTutorialId(null);
      setCurrentStepIndex(0);
    }
  }, [currentTutorialId]);

  const dismissTutorial = useCallback((tutorialId: string) => {
    setProgress(prev => {
      const current = prev[tutorialId] || {
        tutorialId,
        completedSteps: [],
        currentStep: 0,
        lastAccessed: new Date().toISOString(),
        completed: false,
      };
      
      return {
        ...prev,
        [tutorialId]: {
          ...current,
          completed: true,
          lastAccessed: new Date().toISOString(),
        },
      };
    });
    if (currentTutorialId === tutorialId) {
      setCurrentTutorialId(null);
      setCurrentStepIndex(0);
    }
  }, [currentTutorialId]);

  const goToNextStep = useCallback(() => {
    if (!currentTutorial) return;
    if (currentStepIndex < currentTutorial.steps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      if (currentTutorialId) {
        setProgress(prev => {
          const p = prev[currentTutorialId] || {
            tutorialId: currentTutorialId,
            completedSteps: [],
            currentStep: 0,
            lastAccessed: new Date().toISOString(),
            completed: false,
          };
          return {
            ...prev,
            [currentTutorialId]: { ...p, currentStep: nextIndex },
          };
        });
      }
    }
  }, [currentTutorial, currentStepIndex, currentTutorialId]);

  const goToPrevStep = useCallback(() => {
    if (currentStepIndex > 0) {
      const prevIndex = currentStepIndex - 1;
      setCurrentStepIndex(prevIndex);
      if (currentTutorialId) {
        setProgress(prev => {
          const p = prev[currentTutorialId] || {
            tutorialId: currentTutorialId,
            completedSteps: [],
            currentStep: 0,
            lastAccessed: new Date().toISOString(),
            completed: false,
          };
          return {
            ...prev,
            [currentTutorialId]: { ...p, currentStep: prevIndex },
          };
        });
      }
    }
  }, [currentStepIndex, currentTutorialId]);

  const goToStep = useCallback((index: number) => {
    if (!currentTutorial) return;
    if (index < 0 || index >= currentTutorial.steps.length) return;
    
    setCurrentStepIndex(index);
    if (currentTutorialId) {
      setProgress(prev => {
        const p = prev[currentTutorialId] || {
          tutorialId: currentTutorialId,
          completedSteps: [],
          currentStep: 0,
          lastAccessed: new Date().toISOString(),
          completed: false,
        };
        return {
          ...prev,
          [currentTutorialId]: { ...p, currentStep: index },
        };
      });
    }
  }, [currentTutorial, currentTutorialId]);

  const startTutorial = useCallback((tutorialId: string) => {
    setCurrentTutorialId(tutorialId);
    setCurrentStepIndex(0);
  }, []);

  return {
    currentTutorial,
    currentStepIndex,
    currentStep,
    showTutorial,
    completeStep,
    resetTutorial,
    dismissTutorial,
    goToNextStep,
    goToPrevStep,
    goToStep,
    startTutorial,
  };
}