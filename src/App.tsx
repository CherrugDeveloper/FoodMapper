import { useState, useEffect, useLayoutEffect, useRef, Suspense, lazy } from 'react';
import { useSafeTranslation } from './hooks/useSafeTranslation';
import { useWorkoutPlan } from './hooks/useWorkoutPlan';
import { useToast } from './hooks/useToast';
import { Toast } from './components/Toast';
import { getBasePath, navigateTo, navigateRef } from './utils/navigation';
import { TutorialProvider } from './context/TutorialContext';
import { TUTORIALS } from './utils/tutorialData';
import Header from './components/Header';
import MedicalDisclaimer from './components/MedicalDisclaimer';
import { AppProvider } from './context/AppContext.tsx';
import { useAppContext } from './context/useAppContext';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import type { TabId } from './context/AppContextTypes';
import Diary from './components/Diary';
import WaterTracker from './components/WaterTracker';
import FloatingFooter from './components/FloatingFooter';

/**
 * Component that syncs workout calories with the app context.
 * Must be inside AppProvider to access context values.
 */
function WorkoutCaloriesSync({ onCaloriesUpdate }: { onCaloriesUpdate: (calories: number) => void }) {
  const navigate = useNavigate();

  // Use workout plan to calculate burned calories
  const workoutPlanResult = useWorkoutPlan({
    onNavigateToDiet: () => navigate('/diet'),
    onNavigateToCalculator: () => navigate('/calc'),
  });

  // Sync calories burned when they change
  useEffect(() => {
    if (workoutPlanResult.weeklyCaloriesBurned > 0) {
      onCaloriesUpdate(workoutPlanResult.weeklyCaloriesBurned);
    }
  }, [workoutPlanResult.weeklyCaloriesBurned, onCaloriesUpdate]);

  // Render the workout plan to trigger the calculation
  // The component returns null visually, but triggers the hook
  return null;
}

// Lazy-loaded route components for code-splitting
const NutritionalCalculator = lazy(() => import('./components/NutritionalCalculator'));
const EducationalHub = lazy(() => import('./components/EducationalHub'));
const FoodFilter = lazy(() => import('./components/FoodFilter'));
const DietPlan = lazy(() => import('./components/DietPlan'));
const WorkoutPlan = lazy(() => import('./components/WorkoutPlan'));
const Recipes = lazy(() => import('./components/Recipes'));
const ShoppingList = lazy(() => import('./components/ShoppingList'));
const RecipeDetail = lazy(() => import('./components/RecipeDetail'));
const SleepTracker = lazy(() => import('./components/SleepTracker'));
const MedicationsPage = lazy(() => import('./components/MedicationsPage'));
const SettingsRoute = lazy(() => import('./components/Settings'));
const ChangelogRoute = lazy(() => import('./components/Changelog'));
const DeveloperRoute = lazy(() => import('./components/DeveloperCard'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-75">
    <div className="animate-spin rounded-full h-10 w-10 border-3 border-(--accent) border-t-transparent" aria-label="Loading..." />
  </div>
);

// Main navigation tabs. Changelog and Developer are no longer in the header:
// they are exposed through the FloatingFooter (FOB) submenu.
const TABS: { id: TabId; icon: string; labelKey: string }[] = [
  { id: 'calc', icon: '⚙️', labelKey: 'tab_calc' },
  { id: 'diary', icon: '📔', labelKey: 'tab_diary' },
  { id: 'diet', icon: '🍽️', labelKey: 'tab_diet' },
  { id: 'recipes', icon: '📖', labelKey: 'tab_recipes' },
  { id: 'shopping', icon: '🛒', labelKey: 'tab_shopping' },
  { id: 'water', icon: '💧', labelKey: 'tab_water' },
  { id: 'workout', icon: '💪', labelKey: 'tab_workout' },
  { id: 'meds', icon: '💊', labelKey: 'tab_meds' },
  { id: 'sleep', icon: '🌙', labelKey: 'tab_sleep' },
  { id: 'foods', icon: '🔍', labelKey: 'tab_foods' },
  { id: 'hub', icon: '📚', labelKey: 'tab_hub' },
];

export default function App() {
  return (
    <BrowserRouter basename={getBasePath()}>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const { i18n } = useSafeTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  
  // State for weekly burned calories from workout plan (for calorie compensation)
  const [weeklyBurnedCalories, setWeeklyBurnedCalories] = useState(0);
  
  // Use a counter-based key to force remount all components when language changes.
  // This ensures translations are properly reapplied, context state is reset,
  // and the medical disclaimer is shown again for the new language.
  // We use a separate counter that increments on 'language-changed' event.
  const [languageKey, setLanguageKey] = useState(0);
  
  // Keep a ref to the current i18n instance so the event listener can access it
  // without being re-registered when i18n.language changes.
  const i18nRef = useRef(i18n);
  i18nRef.current = i18n;
  
  // Listen for language change events to trigger remount.
  // Empty dependency array - listener is registered once and uses ref to access i18n.
  useEffect(() => {
    const handleLanguageChanged = () => {
      // Increment key to trigger remount of AppProvider and all children
      setLanguageKey((prev) => prev + 1);
    };
    window.addEventListener('language-changed', handleLanguageChanged);
    return () => window.removeEventListener('language-changed', handleLanguageChanged);
  }, []);

  // Update the module-level ref with the current navigate function
  // useLayoutEffect runs synchronously after DOM mutations but before paint
  useLayoutEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  return (
    <div className="flex flex-col p-2 sm:p-4 md:p-6 lg:p-8 max-w-full" data-testid="app-root">
      {/* AppProvider with key based on language change counter to force remount when language changes */}
      <TutorialProvider tutorials={TUTORIALS}>
        <LanguageAwareApp
          languageKey={languageKey}
          weeklyBurnedCalories={weeklyBurnedCalories}
          setWeeklyBurnedCalories={setWeeklyBurnedCalories}
          currentLanguage={i18n.language}
          currentPathname={location.pathname}
        />
      </TutorialProvider>
    </div>
  );
}

/**
 * Inner app component that accesses AppContext for enablement toggles.
 * This component must be inside AppProvider to use useAppContext.
 */
function LanguageAwareApp({
  languageKey,
  weeklyBurnedCalories,
  setWeeklyBurnedCalories,
  currentLanguage,
  currentPathname
}: {
  languageKey: number;
  weeklyBurnedCalories: number;
  setWeeklyBurnedCalories: (calories: number) => void;
  currentLanguage: string;
  currentPathname: string;
}) {
  return (
    <AppProvider
      key={languageKey}
      setActiveTab={(tab) => navigateTo(`/${tab}`, { force: true })}
      currentLanguage={currentLanguage}
      weeklyBurnedCalories={weeklyBurnedCalories}
    >
      <AppContentInner
        languageKey={languageKey}
        setWeeklyBurnedCalories={setWeeklyBurnedCalories}
        currentPathname={currentPathname}
      />
    </AppProvider>
  );
}

/**
 * Toast container component that renders toasts at fixed position.
 * Uses createPortal to render outside the main container for proper fixed positioning.
 */
function ToastContainer() {
  const { toasts, removeToast } = useToast();
  
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

/**
 * Inner content that uses AppContext. Must be inside AppProvider.
 */
function AppContentInner({
  languageKey,
  setWeeklyBurnedCalories,
  currentPathname
}: {
  languageKey: number;
  setWeeklyBurnedCalories: (calories: number) => void;
  currentPathname: string;
}) {
  const {
    isDietEnabled, isWorkoutEnabled, isCalculatorEnabled, isMedicationEnabled,
    isDiaryEnabled, isRecipesEnabled, isShoppingEnabled, isWaterEnabled,
    isSleepEnabled, isFoodsEnabled, isHubEnabled
  } = useAppContext();
  const { t } = useSafeTranslation();
  
  // Helper per protezione t() in React 19 Concurrent Mode
  const safeT = (key: string, options?: { defaultValue?: string; [key: string]: unknown }) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };
  
  const handleTabClick = (tab: TabId) => {
    // Redirect to fallback if disabled tab is clicked
    if (tab === 'calc' && !isCalculatorEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'diet' && (!isDietEnabled || !isCalculatorEnabled)) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'workout' && !isWorkoutEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'meds' && !isMedicationEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'diary' && !isDiaryEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'recipes' && !isRecipesEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'shopping' && !isShoppingEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'sleep' && !isSleepEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'foods' && !isFoodsEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'hub' && !isHubEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    if (tab === 'water' && !isWaterEnabled) {
      navigateTo('/', { force: true });
      return;
    }
    navigateTo(`/${tab}`, { force: true });
  };

  return (
    <>
      {/* Header must be first inside AppProvider for proper layout */}
      <Header />
      
      {/* Desktop navigation tabs: fixed alignment and style */}
      <nav className="w-full mx-auto px-4 sm:px-6 md:px-8 mb-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap justify-center items-center gap-2 md:gap-4 pb-4">
          {TABS.map(tab => {
            if (tab.id === 'calc' && !isCalculatorEnabled) return null;
            if (tab.id === 'diet' && (!isDietEnabled || !isCalculatorEnabled)) return null;
            if (tab.id === 'workout' && !isWorkoutEnabled) return null;
            if (tab.id === 'meds' && !isMedicationEnabled) return null;
            if (tab.id === 'diary' && !isDiaryEnabled) return null;
            if (tab.id === 'recipes' && !isRecipesEnabled) return null;
            if (tab.id === 'shopping' && !isShoppingEnabled) return null;
            if (tab.id === 'sleep' && !isSleepEnabled) return null;
            if (tab.id === 'foods' && !isFoodsEnabled) return null;
            if (tab.id === 'hub' && !isHubEnabled) return null;
            if (tab.id === 'water' && !isWaterEnabled) return null;
            
            const currentPath = currentPathname.replace(/\/+$/, '') || '/';
            const isActive =
              currentPath === `/${tab.id}` ||
              currentPath.startsWith(`/${tab.id}/`) ||
              (tab.id === 'calc' && (currentPath === '/' || currentPath === ''));
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`tab_${tab.id}`}
                onClick={() => handleTabClick(tab.id)}
                className={`relative flex min-w-0 items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm md:text-base font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-(--accent) text-white border-(--accent) shadow-md'
                    : 'bg-(--bg) border-(--border) text-(--text) hover:text-(--text-h) hover:border-(--accent-border)'
                }`}
              >
                <span aria-hidden="true">{tab.icon}</span>
                {safeT(tab.labelKey, { defaultValue: tab.labelKey })}
              </button>
            );
          })}
        </div>
      </nav>
      
      {/* Workout calories sync - calculates and provides weekly burned calories */}
      <WorkoutCaloriesSync onCaloriesUpdate={setWeeklyBurnedCalories} />
      
      {/* Toast notifications container - positioned fixed at bottom-right */}
      <ToastContainer />

      {/* MedicalDisclaimer must be inside AppProvider to access context */}
      <MedicalDisclaimer key={languageKey} />

      {/* Main content with routes - wrap diet/workout in conditional rendering */}
      <main className="w-full">
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Navigate to="/calc" replace />} />
            <Route path="/calc" element={<CalculatorRoutes />} />
            <Route path="/diary" element={<DiaryRoutes />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipes/:recipeId" element={<RecipeDetail />} />
            <Route path="/shopping" element={<ShoppingList />} />
            <Route path="/sleep" element={<SleepTracker />} />
            <Route path="/foods" element={<FoodFilter />} />
            <Route path="/hub" element={<EducationalHub />} />
            <Route path="/meds" element={<MedicationsPage />} />
            <Route path="/water" element={<WaterRoutes />} />
            <Route path="/settings" element={<SettingsRoute />} />
            <Route path="/changelog" element={<ChangelogRoute />} />
            <Route path="/developer" element={<DeveloperRoute />} />
            {/* Diet and Workout routes - conditionally rendered based on enablement */}
            {/* When disabled, render null to hide the page completely instead of redirecting */}
            <Route path="/diet" element={isDietEnabled ? <DietPlan /> : null} />
            <Route path="/workout" element={isWorkoutEnabled ? <WorkoutPlan /> : null} />
            <Route path="*" element={<Navigate to="/calc" replace />} />
          </Routes>
        </Suspense>
      </main>

      <FloatingFooter />
    </>
  );
}

// Helper components to access app context for calculator and diary routes
function CalculatorRoutes() {
  const { handleCalculate, calcResults } = useAppContext();
  return <NutritionalCalculator onCalculate={handleCalculate} initialResults={calcResults} />;
}

function DiaryRoutes() {
  const { calcResults, dietPlan } = useAppContext();
  // Read mealCount from dietPlan.state.userPreferences.mealCount for consistency with stored state
  const mealCount = dietPlan.state.userPreferences.mealCount ?? 5;
  return <Diary nutritionalResults={calcResults} mealCount={mealCount} />;
}

function WaterRoutes() {
  const { calcResults } = useAppContext();
  return <WaterTracker waterTargetLiters={calcResults?.waterLiters ?? null} />;
}
