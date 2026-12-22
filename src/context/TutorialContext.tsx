import { createContext, useContext, useState, useCallback, useEffect, useMemo, type ReactNode } from 'react';
import type { Tutorial, TutorialProgress } from '../types/tutorial';

interface TutorialContextValue {
  tutorials: Tutorial[];
  isTutorialEnabled: (tutorialId: string) => boolean;
  toggleTutorial: (tutorialId: string) => void;
  currentTutorial: Tutorial | null;
  currentTutorialId: string | null;
  getTutorialProgress: (tutorialId: string) => TutorialProgress | null;
  completeTutorialStep: (tutorialId: string, stepId: string) => void;
  resetTutorial: (tutorialId: string) => void;
  showTutorial: (tutorialId: string) => boolean;
  dismissTutorial: (tutorialId: string) => void;
  updateCurrentStep: (tutorialId: string, stepIndex: number) => void;
  startTutorial: (tutorialId: string) => void;
}

const TutorialContext = createContext<TutorialContextValue | null>(null);

const STORAGE_KEY_PREFIX = 'foodmapper_tutorial_';

export function TutorialProvider({
  children,
  tutorials
}: {
  children: ReactNode;
  tutorials: Tutorial[];
}) {
  const [progress, setProgress] = useState<Record<string, TutorialProgress>>({});
  const [disabledTutorials, setDisabledTutorials] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('foodmapper_disabled_tutorials');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [currentTutorialId, setCurrentTutorialId] = useState<string | null>(null);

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

  // Persist disabled tutorials to localStorage
  useEffect(() => {
    localStorage.setItem('foodmapper_disabled_tutorials', JSON.stringify(Array.from(disabledTutorials)));
  }, [disabledTutorials]);

  const isTutorialEnabled = useCallback((tutorialId: string): boolean => {
    return !disabledTutorials.has(tutorialId);
  }, [disabledTutorials]);

  const toggleTutorial = useCallback((tutorialId: string) => {
    setDisabledTutorials(prev => {
      const next = new Set(prev);
      if (next.has(tutorialId)) {
        next.delete(tutorialId);
      } else {
        next.add(tutorialId);
      }
      return next;
    });
  }, []);

  const getTutorialProgress = useCallback((tutorialId: string): TutorialProgress | null => {
    return progress[tutorialId] || null;
  }, [progress]);

  const completeTutorialStep = useCallback((tutorialId: string, stepId: string) => {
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
      
      const updated = {
        ...current,
        completedSteps: newCompletedSteps,
        completed: newCompletedSteps.length >= tutorials.find(t => t.id === tutorialId)?.steps.length || false,
        lastAccessed: new Date().toISOString(),
      };
      
      return { ...prev, [tutorialId]: updated };
    });
  }, [tutorials]);

  const updateCurrentStep = useCallback((tutorialId: string, stepIndex: number) => {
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
          currentStep: stepIndex,
          lastAccessed: new Date().toISOString(),
        },
      };
    });
  }, []);

  const resetTutorial = useCallback((tutorialId: string) => {
    setProgress(prev => {
      const { [tutorialId]: _removed, ...rest } = prev;
      return rest;
    });
  }, []);

  const showTutorial = useCallback((tutorialId: string): boolean => {
    // Check if enabled
    if (!isTutorialEnabled(tutorialId)) return false;

    const tutorial = tutorials.find(t => t.id === tutorialId);
    if (!tutorial) return false;
    
    const tutorialProgress = progress[tutorialId];
    
    // Don't show if completed
    if (tutorialProgress?.completed) return false;
    
    // Show based on trigger type
    if (tutorial.trigger === 'first_time') {
      return !tutorialProgress?.completed;
    }
    
    return true;
  }, [tutorials, progress, isTutorialEnabled]);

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
    setCurrentTutorialId(null);
  }, []);

  const startTutorial = useCallback((tutorialId: string) => {
    setCurrentTutorialId(tutorialId);
  }, []);

  const currentTutorial = useMemo(() => {
    if (!currentTutorialId) return null;
    return tutorials.find(t => t.id === currentTutorialId) || null;
  }, [tutorials, currentTutorialId]);

  return (
    <TutorialContext.Provider value={{
      tutorials,
      isTutorialEnabled,
      toggleTutorial,
      currentTutorial,
      currentTutorialId,
      getTutorialProgress,
      completeTutorialStep,
      resetTutorial,
      showTutorial,
      dismissTutorial,
      updateCurrentStep,
      startTutorial,
    }}>
      {children}
    </TutorialContext.Provider>
  );
}

export function useTutorial() {
  const context = useContext(TutorialContext);
  if (!context) {
    throw new Error('useTutorial must be used within a TutorialProvider');
  }
  return context;
}