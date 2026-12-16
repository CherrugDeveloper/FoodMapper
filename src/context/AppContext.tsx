import { useState, useCallback, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { TabId } from './AppContextTypes';
import type { NutritionalResults, UserData } from '../utils/nutritionEngine';
import { useDietPlan } from '../hooks/useDietPlan';
import { useToast } from '../hooks/useToast';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import { Toast } from '../components/Toast';
import { calcStorage, userDataStorage, dietStartDateStorage, disclaimerStorage } from '../utils/storage';
import AppContext from './AppContext.ts';

const SEEN_VERSION_KEY = 'foodmapper_seen_changelog_version';
import { changelogEntries } from '../utils/changelogData';

interface AppProviderProps {
  children: ReactNode;
  setActiveTab?: (tab: TabId) => void;
  /** Current i18n language - used to detect language changes and reset disclaimer state */
  currentLanguage?: string;
  /** Counter that increments on language change - forces remount and disclaimer reset */
  languageKey?: number;
  /** Calorie bruciate settimanali dal workout (per compensazione) */
  weeklyBurnedCalories?: number;
}

export function AppProvider({ children, setActiveTab, currentLanguage, weeklyBurnedCalories = 0 }: AppProviderProps) {
  const [calcResults, setCalcResults] = useState<NutritionalResults | null>(() => {
    const res = calcStorage.get();
    return res;
  });
  const [userData, setUserData] = useState<UserData | null>(() => {
    const data = userDataStorage.get();
    return data;
  });
  const [dietStartDate, setDietStartDate] = useState<string | null>(() => {
    const date = dietStartDateStorage.get();
    return date;
  });
  const [isDisclaimerAccepted, setIsDisclaimerAccepted] = useState(() => {
    const result = disclaimerStorage.get();
    return result?.accepted || false;
  });

  // Track whether user has calculated before - used for overwrite warning banner
  // Initially true if there are existing calcResults in storage (not first visit)
  const [hasCalculatedBefore, setHasCalculatedBefore] = useState(() => {
    return !!calcStorage.get();
  });

  // Diet/Workout/Medication enablement toggles
  const [isDietEnabled, setIsDietEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isDietEnabled;
    } catch {
      console.warn('Failed to load diet toggle state');
    }
    return true;
  });
  const [isWorkoutEnabled, setIsWorkoutEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isWorkoutEnabled;
    } catch {
      console.warn('Failed to load workout toggle state');
    }
    return true;
  });
  const [isMedicationEnabled, setIsMedicationEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isMedicationEnabled ?? true;
    } catch {
      console.warn('Failed to load medication toggle state');
    }
    return true;
  });

  // Changelog notification badge state
  const [hasNewChangelog, setHasNewChangelog] = useState(() => {
    try {
      const latestVersion = changelogEntries[0]?.version;
      const seenVersion = localStorage.getItem(SEEN_VERSION_KEY);
      return latestVersion && seenVersion !== latestVersion ? true : false;
    } catch {
      return false;
    }
  });

  // Helper to mark changelog as seen
  const markChangelogSeen = useCallback(() => {
    const latestVersion = changelogEntries[0]?.version;
    if (latestVersion) {
      localStorage.setItem(SEEN_VERSION_KEY, latestVersion);
      setHasNewChangelog(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('foodmapper_toggles', JSON.stringify({ isDietEnabled, isWorkoutEnabled, isMedicationEnabled }));
  }, [isDietEnabled, isWorkoutEnabled, isMedicationEnabled]);

  // Track language changes to reset disclaimer state when language changes.
  // When language-changed event is received, reset the disclaimer to force it
  // to appear for the new language.
  useEffect(() => {
    const handleLanguageChange = () => {
      setIsDisclaimerAccepted(false);
    };

    window.addEventListener('language-changed', handleLanguageChange);
    return () => window.removeEventListener('language-changed', handleLanguageChange);
  }, []);

  // Update prevLanguageRef when currentLanguage changes (for initial mount detection)
  const prevLanguageRef = useRef<string | undefined>(currentLanguage);
  useEffect(() => {
    // On remount (key change in App.tsx), currentLanguage is the new language
    // and prevLanguageRef.current is also the new language (set above).
    // We need to detect if this is a remount due to language change.
    if (prevLanguageRef.current !== undefined && prevLanguageRef.current !== currentLanguage) {
      // Language changed - reset disclaimer state to force it to appear for new language
      setIsDisclaimerAccepted(false);
    }
    prevLanguageRef.current = currentLanguage;
  }, [currentLanguage]);

  // useDietPlan MUST be called as a top-level hook. Wrapping a hook in useMemo
  // breaks React's hook order whenever memo dependencies do not change.
  const handleDietPlanStartDateChange = useCallback((newStartDate: string) => {
    setDietStartDate(newStartDate);
    dietStartDateStorage.set(newStartDate);
  }, []);

  const dietPlan = useDietPlan(
    calcResults,
    userData,
    dietStartDate ?? '',
    handleDietPlanStartDateChange
  );
  const { t } = useSafeTranslation();

  // Trigger diet plan generation whenever calculator results become available.
  // We depend on stable dietPlan.regenerateDays to avoid infinite re-render loops.
  const { toasts, showToast, removeToast } = useToast();
  const isInitialMountRef = useRef(true);
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }
    if (calcResults) {
      dietPlan.regenerateDays(calcResults, userData);
      showToast(t('diet_regenerated_current_day', { defaultValue: 'Il piano dietetico è stato ricalcolato e riprende dal giorno corrente!' }), 'info');
    }
  }, [calcResults, userData, dietStartDate, dietPlan.regenerateDays, showToast]);

  const handleCalculate = useCallback((results: NutritionalResults, data: UserData, burnedCalories?: number) => {
    setCalcResults(results);
    setUserData(data);
    
    // Mark that user has calculated before (for overwrite warning banner)
    setHasCalculatedBefore(true);

    // Set diet start date if not already set (first calculation)
    if (!dietStartDate) {
      const today = new Date().toISOString().split('T')[0];
      setDietStartDate(today);
      dietStartDateStorage.set(today);
    }
    
    // Store burned calories for workout integration
    // This allows the app to track calorie compensation
    // burnedCalories is optionally passed (defaults to 0 if not provided)
    void burnedCalories; // Mark as intentionally unused for now - available for future integration
  }, [dietStartDate, setDietStartDate]);

  const handleAcceptDisclaimer = useCallback(() => {
    setIsDisclaimerAccepted(true);
    disclaimerStorage.set(true);
  }, []);

  // Persist calculator results whenever they change (e.g. loaded from context or set externally)
  useEffect(() => {
    if (calcResults) {
      calcStorage.set(calcResults);
    }
  }, [calcResults]);

  // Persist user data whenever it changes
  useEffect(() => {
    if (userData) {
      userDataStorage.set(userData);
    }
  }, [userData]);

  // setActiveTab MUST be provided by AppWithProvider via the real React Router navigate().
  // The raw navigateTo() fallback was removed because React Router v7 does not respond to
  // window.history.pushState + popstate events — using it silently broke tab navigation.
  const handleSetActiveTab = useCallback((tab: TabId) => {
    if (import.meta.env.MODE !== 'production') {
      console.error(
        `[AppContext] setActiveTab("${tab}") called without a router-aware prop. ` +
        `Wrap AppProvider inside BrowserRouter and pass setActiveTab={(tab) => navigate(/${tab})} as a prop.`
      );
    }
  }, []);

  return (
   <AppContext.Provider value={{
      calcResults,
      userData,
      dietPlan,
      setCalcResults,
      setUserData,
      handleCalculate,
      setActiveTab: setActiveTab ?? handleSetActiveTab,
      dietStartDate,
      setDietStartDate,
      isDisclaimerAccepted,
      onAcceptDisclaimer: handleAcceptDisclaimer,
      hasCalculatedBefore,
      weeklyBurnedCalories,
      isDietEnabled,
      setDietEnabled: setIsDietEnabled,
      isWorkoutEnabled,
      setWorkoutEnabled: setIsWorkoutEnabled,
      isMedicationEnabled,
      setMedicationEnabled: setIsMedicationEnabled,
      hasNewChangelog,
      onMarkChangelogSeen: markChangelogSeen,
    }}>
    {children}
    {/* Toast Container - renders toasts from useToast hook */}
    {toasts.map((toast) => (
      <Toast
        key={toast.id}
        message={toast.message}
        type={toast.type}
        onClose={() => removeToast(toast.id)}
      />
    ))}
    </AppContext.Provider>
  );
}