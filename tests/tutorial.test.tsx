import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' }
  })
}));

import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { TutorialProvider, useTutorial } from '../src/context/TutorialContext';
import TutorialModal from '../src/components/TutorialModal';
import type { Tutorial } from '../src/types/tutorial';

const mockTutorials: Tutorial[] = [
  {
    id: 'test_tutorial',
    title: 'Test Tutorial',
    description: 'A test tutorial',
    steps: [
      {
        id: 'step1',
        title: 'Step 1',
        content: 'This is step 1 content',
        contentType: 'text',
        order: 1,
        required: true,
        skipable: true,
      },
      {
        id: 'step2',
        title: 'Step 2',
        content: 'This is step 2 content',
        contentType: 'text',
        order: 2,
        required: true,
        skipable: false,
      },
    ],
    completedKey: 'tutorial_test_completed',
    category: 'general',
    trigger: 'first_time',
  },
];

// Helper component to access the tutorial context
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function TestConsumer({ callback }: { callback: (value: any) => void }) {
  const context = useTutorial();
  callback(context);
  return null;
}

describe('Tutorial System', () => {
  afterEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('TutorialProvider', () => {
    it('provides tutorial context', async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let contextValue: any = null;
      
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TestConsumer callback={(value) => { contextValue = value; }} />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(contextValue).not.toBeNull();
        expect(contextValue.tutorials).toEqual(mockTutorials);
      });
    });

    it('loads tutorial progress from localStorage', async () => {
      // Pre-populate localStorage with progress
      const storedProgress = {
        tutorialId: 'test_tutorial',
        completedSteps: ['step1'],
        currentStep: 1,
        lastAccessed: new Date().toISOString(),
        completed: false,
      };
      localStorage.setItem('foodmapper_tutorial_test_tutorial', JSON.stringify(storedProgress));

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let contextValue: any = null;
      
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TestConsumer callback={(value) => { contextValue = value; }} />
        </TutorialProvider>
      );

      await waitFor(() => {
        const progress = contextValue.getTutorialProgress('test_tutorial');
        expect(progress).not.toBeNull();
        expect(progress.completedSteps).toContain('step1');
      });
    });

    it('showTutorial returns true for first_time trigger when no progress exists', async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let contextValue: any = null;
      
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TestConsumer callback={(value) => { contextValue = value; }} />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(contextValue.showTutorial('test_tutorial')).toBe(true);
      });
    });

    it('showTutorial returns false when tutorial is completed', async () => {
      const completedProgress = {
        tutorialId: 'test_tutorial',
        completedSteps: ['step1', 'step2'],
        currentStep: 2,
        lastAccessed: new Date().toISOString(),
        completed: true,
      };
      localStorage.setItem('foodmapper_tutorial_test_tutorial', JSON.stringify(completedProgress));
  
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let contextValue: any = null;
      
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TestConsumer callback={(value) => { contextValue = value; }} />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(contextValue.showTutorial('test_tutorial')).toBe(false);
      });
    });

    it('updateCurrentStep updates progress correctly', async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let contextValue: any = null;
      
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TestConsumer callback={(value) => { contextValue = value; }} />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(contextValue).not.toBeNull();
      });

      act(() => {
        contextValue.updateCurrentStep('test_tutorial', 1);
      });

      await waitFor(() => {
        const progress = contextValue.getTutorialProgress('test_tutorial');
        expect(progress.currentStep).toBe(1);
      });
    });

    it('completeTutorialStep marks tutorial as completed when all steps done', async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let contextValue: any = null;
      
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TestConsumer callback={(value) => { contextValue = value; }} />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(contextValue).not.toBeNull();
      });

      act(() => {
        contextValue.completeTutorialStep('test_tutorial', 'step1');
        contextValue.completeTutorialStep('test_tutorial', 'step2');
      });

      await waitFor(() => {
        const progress = contextValue.getTutorialProgress('test_tutorial');
        expect(progress.completed).toBe(true);
      });
    });

    it('dismissTutorial marks tutorial as completed and clears currentTutorialId', async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let contextValue: any = null;
      
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TestConsumer callback={(value) => { contextValue = value; }} />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(contextValue).not.toBeNull();
      });

      act(() => {
        contextValue.startTutorial('test_tutorial');
        contextValue.dismissTutorial('test_tutorial');
      });

      await waitFor(() => {
        expect(contextValue.currentTutorialId).toBeNull();
        const progress = contextValue.getTutorialProgress('test_tutorial');
        expect(progress.completed).toBe(true);
      });
    });
  });

  describe('TutorialModal', () => {
    it('renders null when tutorial is already completed', async () => {
      // Set tutorial as completed in localStorage
      const completedProgress = {
        tutorialId: 'test_tutorial',
        completedSteps: ['step1', 'step2'],
        currentStep: 2,
        lastAccessed: new Date().toISOString(),
        completed: true,
      };
      localStorage.setItem('foodmapper_tutorial_test_tutorial', JSON.stringify(completedProgress));

      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TutorialModal tutorialId="test_tutorial" />
        </TutorialProvider>
      );

      // Wait for the component to check localStorage and not render
      await waitFor(() => {
        expect(screen.queryByText('Test Tutorial')).not.toBeInTheDocument();
      });
    });

    it('renders tutorial content when shown', async () => {
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TutorialModal tutorialId="test_tutorial" />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(screen.getByText('Test Tutorial')).toBeInTheDocument();
      });
    });

    it('displays step content correctly', async () => {
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TutorialModal tutorialId="test_tutorial" />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(screen.getByText('This is step 1 content')).toBeInTheDocument();
      });
    });

    it('shows navigation buttons on first step', async () => {
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TutorialModal tutorialId="test_tutorial" />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(screen.getByText('Test Tutorial')).toBeInTheDocument();
        // Skip button should be visible on first step (skipable: true)
        expect(screen.getByText('tutorial_skip')).toBeInTheDocument();
        // Next button should be visible
        expect(screen.getByText('tutorial_next')).toBeInTheDocument();
      });
    });

    it('skips tutorial', async () => {
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TutorialModal tutorialId="test_tutorial" />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(screen.getByText('Test Tutorial')).toBeInTheDocument();
      });

      const skipButton = screen.getByRole('button', { name: /tutorial_skip/i });
      await act(async () => {
        fireEvent.click(skipButton);
      });

      // Modal should be closed after skip
      await waitFor(() => {
        expect(screen.queryByText('Test Tutorial')).not.toBeInTheDocument();
      });
    });

    it('shows close button in header', async () => {
      render(
        <TutorialProvider tutorials={mockTutorials}>
          <TutorialModal tutorialId="test_tutorial" />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /tutorial_close/i })).toBeInTheDocument();
      });
    });

    it('calls onTabNavigate when step has targetTab', async () => {
      const tutorialsWithTab: Tutorial[] = [
        {
          id: 'test_tutorial_tab',
          title: 'Test Tutorial with Tab',
          description: 'A test tutorial with tab navigation',
          steps: [
            {
              id: 'step1',
              title: 'Step 1',
              content: 'This step navigates to a tab',
              contentType: 'text',
              order: 1,
              required: true,
              skipable: true,
              targetTab: 'meal_plan_tab',
            },
            {
              id: 'step2',
              title: 'Step 2',
              content: 'This is step 2 content',
              contentType: 'text',
              order: 2,
              required: true,
              skipable: false,
            },
          ],
          completedKey: 'tutorial_test_tab_completed',
          category: 'general',
          trigger: 'first_time',
        },
      ];

      const mockTabNavigate = vi.fn();

      render(
        <TutorialProvider tutorials={tutorialsWithTab}>
          <TutorialModal 
            tutorialId="test_tutorial_tab" 
            onTabNavigate={mockTabNavigate}
          />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(screen.getByText('Test Tutorial with Tab')).toBeInTheDocument();
      });

      // Click next button - should trigger tab navigation
      const nextButton = screen.getByText('tutorial_next');
      await act(async () => {
        fireEvent.click(nextButton);
      });

      await waitFor(() => {
        expect(mockTabNavigate).toHaveBeenCalledWith('meal_plan_tab');
      });
    });

    it('navigates to tab on last step completion with targetTab', async () => {
      const tutorialsWithTab: Tutorial[] = [
        {
          id: 'test_tutorial_tab_last',
          title: 'Test Tutorial Last Step Tab',
          description: 'A test tutorial with tab navigation on last step',
          steps: [
            {
              id: 'step1',
              title: 'Step 1',
              content: 'First step',
              contentType: 'text',
              order: 1,
              required: true,
              skipable: true,
            },
            {
              id: 'step2',
              title: 'Step 2',
              content: 'Last step with tab',
              contentType: 'text',
              order: 2,
              required: true,
              skipable: false,
              targetTab: 'diet_plan_tab',
            },
          ],
          completedKey: 'tutorial_test_tab_last_completed',
          category: 'general',
          trigger: 'first_time',
        },
      ];

      const mockTabNavigate = vi.fn();
      const mockOnClose = vi.fn();

      render(
        <TutorialProvider tutorials={tutorialsWithTab}>
          <TutorialModal 
            tutorialId="test_tutorial_tab_last" 
            onTabNavigate={mockTabNavigate}
            onClose={mockOnClose}
          />
        </TutorialProvider>
      );

      await waitFor(() => {
        expect(screen.getByText('Test Tutorial Last Step Tab')).toBeInTheDocument();
      });

      // Click next button twice to reach last step
      const nextButton = screen.getByText('tutorial_next');
      await act(async () => {
        fireEvent.click(nextButton);
      });

      await waitFor(() => {
        expect(screen.getByText('Last step with tab')).toBeInTheDocument();
      });

      // Click next on last step - should navigate to tab then close
      await act(async () => {
        fireEvent.click(screen.getByText('tutorial_done'));
      });

      await waitFor(() => {
        expect(mockTabNavigate).toHaveBeenCalledWith('diet_plan_tab');
      });
    });
  });
});