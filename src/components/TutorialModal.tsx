import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useTutorial } from '../context/TutorialContext';

interface TutorialModalProps {
  tutorialId: string;
  onClose?: () => void;
  onTabNavigate?: (tabId: string) => void;
}

export default function TutorialModal({ tutorialId, onClose, onTabNavigate }: TutorialModalProps) {
  const { t } = useTranslation();
  const { currentTutorial, showTutorial, startTutorial, completeTutorialStep, dismissTutorial, updateCurrentStep } = useTutorial();
  
  const [activeTutorial, setActiveTutorial] = useState<typeof currentTutorial>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [shouldShow, setShouldShow] = useState(false);
  const hasStartedRef = useRef(false);

  // Check if tutorial should be shown
  useEffect(() => {
    const shouldBeShown = showTutorial(tutorialId);
    setShouldShow(shouldBeShown);
  }, [showTutorial, tutorialId]);

  // Effect to handle shouldShow changes and start tutorial
  useEffect(() => {
    if (shouldShow && !hasStartedRef.current) {
      hasStartedRef.current = true;
      startTutorial(tutorialId);
      setActiveTutorial(currentTutorial);
    }
  }, [shouldShow, startTutorial, tutorialId, currentTutorial]);

  // Effect to sync currentTutorial when it changes from context
  useEffect(() => {
    if (shouldShow && currentTutorial?.id === tutorialId) {
      setActiveTutorial(currentTutorial);
    }
  }, [currentTutorial, shouldShow, tutorialId]);

  // Effect to hide modal when shouldShow becomes false
  useEffect(() => {
    if (!shouldShow) {
      setActiveTutorial(null);
      hasStartedRef.current = false;
    }
  }, [shouldShow]);

  if (!shouldShow || !activeTutorial) {
    return null;
  }

  const step = activeTutorial.steps[currentStepIndex];
  const isLastStep = currentStepIndex === activeTutorial.steps.length - 1;
  const isFirstStep = currentStepIndex === 0;

  const handleNext = () => {
    // Navigate to tab if current step has targetTab
    if (step.targetTab && onTabNavigate) {
      onTabNavigate(step.targetTab);
    }
    
    if (isLastStep) {
      completeTutorialStep(activeTutorial.id, step.id);
      if (onClose) onClose();
    } else {
      const nextStepIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextStepIndex);
      updateCurrentStep(activeTutorial.id, nextStepIndex);
    }
  };

  const handlePrevious = () => {
    if (isFirstStep) return;
    const prevStepIndex = currentStepIndex - 1;
    setCurrentStepIndex(prevStepIndex);
    updateCurrentStep(activeTutorial.id, prevStepIndex);
  };

  const handleSkip = () => {
    dismissTutorial(activeTutorial.id);
    if (onClose) onClose();
  };

  const handleComplete = () => {
    // Navigate to tab if last step has targetTab, then complete
    if (step.targetTab && onTabNavigate) {
      onTabNavigate(step.targetTab);
    }
    completeTutorialStep(activeTutorial.id, step.id);
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm pointer-events-none">
      <div className="bg-(--bg) rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] flex flex-col pointer-events-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-(--border) bg-(--code-bg) rounded-t-2xl">
          <h3 className="text-lg font-semibold text-(--text-h)">
            {activeTutorial.title}
          </h3>
          <button
            onClick={handleSkip}
            className="text-(--text) hover:text-(--text-h) transition"
            aria-label={t('tutorial_close')}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step.contentType === 'text' && (
            <div className="prose prose-sm max-w-none">
              <p className="text-(--text) mb-4">{step.content}</p>
            </div>
          )}
          
          {step.contentType === 'video' && step.videoId && (
            <div className="aspect-video rounded-xl overflow-hidden">
              <iframe
                src={`https://www.youtube.com/embed/${step.videoId}`}
                title={step.title}
                className="w-full h-full"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          )}
          
          {step.contentType === 'image' && step.imageUrl && (
            <img
              src={step.imageUrl}
              alt={step.title}
              className="w-full rounded-xl"
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-(--border) bg-(--code-bg) rounded-b-2xl">
          <div className="flex items-center gap-2">
            {!isFirstStep && (
              <button
                onClick={handlePrevious}
                className="px-3 py-1.5 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:text-(--accent) transition"
              >
                {t('tutorial_previous')}
              </button>
            )}
            {isFirstStep && step.skipable && (
              <button
                onClick={handleSkip}
                className="px-3 py-1.5 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:text-(--accent) transition text-xs"
              >
                {t('tutorial_skip')}
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs text-(--text) opacity-60">
              {currentStepIndex + 1} / {activeTutorial.steps.length}
            </span>
            {isLastStep ? (
              <button
                onClick={handleComplete}
                className="px-4 py-1.5 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition"
              >
                {t('tutorial_done')}
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-4 py-1.5 rounded-lg bg-(--accent) text-white font-medium hover:bg-(--accent-hover) transition"
              >
                {t('tutorial_next')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}