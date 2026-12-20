import { useState, useCallback, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { TabId, AccentColor, FontFamily, FontSize } from './AppContextTypes';
import { ACCENT_COLORS, FONT_FAMILIES, FONT_SIZES, DEFAULT_FONT_SIZE } from './AppContextTypes';
import type { NutritionalResults, UserData } from '../utils/nutritionEngine';
import { hexToRgb, getHoverColor } from '../utils/colorUtils';

// Chiave per memorizzare il colore accent custom in localStorage
const CUSTOM_ACCENT_COLOR_KEY = 'foodmapper_accent_color_custom';
import { useDietPlan } from '../hooks/useDietPlan';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';
import { calcStorage, userDataStorage, dietStartDateStorage, disclaimerStorage } from '../utils/storage';
import AppContext from './AppContext.ts';

const SEEN_VERSION_KEY = 'foodmapper_seen_changelog_version';
import { changelogEntries } from '../utils/changelogData';

const WATER_STORAGE_KEY = 'foodmapper_water_data';

interface WaterEntry {
  date: string;
  amount: number; // in ml
}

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

  // Water tracking - load from localStorage
  const [waterEntries, setWaterEntries] = useState<WaterEntry[]>(() => {
    try {
      const saved = localStorage.getItem(WATER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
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
  const [isCalculatorEnabled, setIsCalculatorEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isCalculatorEnabled ?? true;
    } catch {
      console.warn('Failed to load calculator toggle state');
    }
    return true;
  });

  // Additional tab visibility toggles (diary, recipes, shopping, sleep, foods, hub, water)
  const [isDiaryEnabled, setIsDiaryEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isDiaryEnabled ?? true;
    } catch {
      console.warn('Failed to load diary toggle state');
    }
    return true;
  });
  const [isRecipesEnabled, setIsRecipesEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isRecipesEnabled ?? true;
    } catch {
      console.warn('Failed to load recipes toggle state');
    }
    return true;
  });
  const [isShoppingEnabled, setIsShoppingEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isShoppingEnabled ?? true;
    } catch {
      console.warn('Failed to load shopping toggle state');
    }
    return true;
  });
  const [isSleepEnabled, setIsSleepEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isSleepEnabled ?? true;
    } catch {
      console.warn('Failed to load sleep toggle state');
    }
    return true;
  });
  const [isFoodsEnabled, setIsFoodsEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isFoodsEnabled ?? true;
    } catch {
      console.warn('Failed to load foods toggle state');
    }
    return true;
  });
  const [isHubEnabled, setIsHubEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isHubEnabled ?? true;
    } catch {
      console.warn('Failed to load hub toggle state');
    }
    return true;
  });
  const [isWaterEnabled, setIsWaterEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('foodmapper_toggles');
      if (saved) return JSON.parse(saved).isWaterEnabled ?? true;
    } catch {
      console.warn('Failed to load water toggle state');
    }
    return true;
  });

  // Theme customization - accent color
  const [accentColor, setAccentColor] = useState<AccentColor>(() => {
    try {
      const saved = localStorage.getItem('foodmapper_accent_color');
      if (saved && Object.keys(ACCENT_COLORS).includes(saved)) {
        return saved as AccentColor;
      }
      // Check for custom hex color
      const customColor = localStorage.getItem(CUSTOM_ACCENT_COLOR_KEY);
      if (customColor && /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(customColor)) {
        return 'custom';
      }
    } catch {
      console.warn('Failed to load accent color');
    }
    return 'default';
  });
  
  // State for custom hex color (when user selects custom color)
  const [customAccentColor, setCustomAccentColor] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_ACCENT_COLOR_KEY);
      return saved || ACCENT_COLORS.default;
    } catch {
      return ACCENT_COLORS.default;
    }
  });

  // Theme customization - font family
  const [fontFamily, setFontFamily] = useState<FontFamily>(() => {
    try {
      const saved = localStorage.getItem('foodmapper_font_family');
      if (saved && Object.keys(FONT_FAMILIES).includes(saved)) {
        return saved as FontFamily;
      }
    } catch {
      console.warn('Failed to load font family');
    }
    return 'default';
  });

  const [customFontUrl, setCustomFontUrl] = useState<string>(() => {
    try {
      return localStorage.getItem('foodmapper_custom_font_url') || '';
    } catch {
      return '';
    }
  });

  // Theme customization - font size
  const [fontSize, setFontSize] = useState<FontSize>(() => {
    try {
      const saved = localStorage.getItem('foodmapper_font_size');
      if (saved && Object.keys(FONT_SIZES).includes(saved)) {
        return saved as FontSize;
      }
    } catch {
      console.warn('Failed to load font size');
    }
    return DEFAULT_FONT_SIZE;
  });

  const [customFontSizeValue, setCustomFontSizeValue] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('foodmapper_font_size_custom');
      return saved ? parseFloat(saved) : 1.0;
    } catch {
      return 1.0;
    }
  });

  // Apply accent color and font to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    const color = accentColor === 'custom' ? customAccentColor : ACCENT_COLORS[accentColor];
    root.style.setProperty('--accent', color);
    // Update accent-hover for consistent hover effects
    const hoverColor = getHoverColor(color);
    root.style.setProperty('--accent-hover', hoverColor);
    root.style.setProperty('--accent-bg', `rgba(${hexToRgb(color)}, 0.1)`);
    root.style.setProperty('--accent-border', `rgba(${hexToRgb(color)}, 0.5)`);
  }, [accentColor, customAccentColor]);

  useEffect(() => {
    const root = document.documentElement;
    const fontValue = FONT_FAMILIES[fontFamily];
    
    // Gestisci font custom
    if (fontFamily === 'custom' && customFontUrl && customFontUrl.trim()) {
      // Rimuovi eventuali link tag per font custom precedenti
      const existingLink = document.querySelector('link[data-font="custom"]');
      if (existingLink) {
        existingLink.remove();
      }
      
      // Aggiungi nuovo link tag per il font custom
      const linkTag = document.createElement('link');
      linkTag.rel = 'stylesheet';
      linkTag.href = customFontUrl;
      linkTag.setAttribute('data-font', 'custom');
      document.head.appendChild(linkTag);
      
      // Per il preview, usa il font family dal URL o fallback
      // Quando il font è caricato, usa il nome specificato nell'URL
    }

    root.style.setProperty('--sans', fontValue);
    root.style.setProperty('--heading', fontValue);
    // Apply to body font
    document.body.style.fontFamily = fontValue;
  }, [fontFamily, customFontUrl]);

  // Apply font size to CSS variable (numeric multiplier)
  useEffect(() => {
    const root = document.documentElement;
    const scale = fontSize === 'custom' ? customFontSizeValue : FONT_SIZES[fontSize];
    root.style.setProperty('--base-font-size', String(scale));
  }, [fontSize, customFontSizeValue]);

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

  // Visibility toggles for secondary tabs (diary, recipes, shopping, sleep, foods, hub, water).
  // At least one of these secondary tabs must remain enabled to avoid an empty nav bar.
  const handleVisibilityChange = useCallback((tab: 'diary' | 'recipes' | 'shopping' | 'sleep' | 'foods' | 'hub' | 'water', newValue: boolean) => {
    if (!newValue) {
      const state: Record<string, boolean> = {
        diary: isDiaryEnabled,
        recipes: isRecipesEnabled,
        shopping: isShoppingEnabled,
        sleep: isSleepEnabled,
        foods: isFoodsEnabled,
        hub: isHubEnabled,
        water: isWaterEnabled,
      };
      state[tab] = false;
      const anyEnabled = Object.entries(state).some(([key, value]) => key !== tab && value);
      if (!anyEnabled) {
        console.warn(`[AppContext] Cannot disable "${tab}" tab - at least one secondary tab must remain active`);
        return;
      }
    }
    if (tab === 'diary') setIsDiaryEnabled(newValue);
    else if (tab === 'recipes') setIsRecipesEnabled(newValue);
    else if (tab === 'shopping') setIsShoppingEnabled(newValue);
    else if (tab === 'sleep') setIsSleepEnabled(newValue);
    else if (tab === 'foods') setIsFoodsEnabled(newValue);
    else if (tab === 'hub') setIsHubEnabled(newValue);
    else if (tab === 'water') setIsWaterEnabled(newValue);
  }, [isDiaryEnabled, isRecipesEnabled, isShoppingEnabled, isSleepEnabled, isFoodsEnabled, isHubEnabled, isWaterEnabled]);

  // Validation: almeno 1 sempre attivo (Calcolatore è sempre attivo di default)
  const handleEnablementChange = useCallback((tab: 'diet' | 'workout' | 'meds' | 'calculator', newValue: boolean) => {
    if (tab === 'calculator') {
      // Calcolatore può essere disabilitato - nasconde la dieta se disabilitato
      setIsCalculatorEnabled(newValue);
    } else if (tab === 'diet') {
      // Validazione: se disabilitiamo dieta, controlliamo che almeno 1 rimanga attivo
      // Se anche calculator è disabilitato, non permettiamo di disabilitare dieta
      if (!newValue && !isCalculatorEnabled) {
        // Cannot disable diet if calculator is also disabled
        console.warn('[AppContext] Cannot disable Diet tab - at least one tab must remain active');
        return;
      }
      setIsDietEnabled(newValue);
    } else if (tab === 'workout') {
      // Validazione: se disabilitiamo workout, controlliamo che almeno 1 rimanga attivo
      if (!newValue && !isCalculatorEnabled && !isDietEnabled) {
        console.warn('[AppContext] Cannot disable Workout tab - at least one tab must remain active');
        return;
      }
      setIsWorkoutEnabled(newValue);
    } else if (tab === 'meds') {
      // Validazione: se disabilitiamo meds, controlliamo che almeno 1 rimanga attivo
      if (!newValue && !isCalculatorEnabled && !isDietEnabled && !isWorkoutEnabled) {
        console.warn('[AppContext] Cannot disable Meds tab - at least one tab must remain active');
        return;
      }
      setIsMedicationEnabled(newValue);
    }
  }, [isCalculatorEnabled, isDietEnabled, isWorkoutEnabled]);

  // Persist all toggles
  useEffect(() => {
    const toggles = {
      isDietEnabled,
      isWorkoutEnabled,
      isMedicationEnabled,
      isCalculatorEnabled,
      isDiaryEnabled,
      isRecipesEnabled,
      isShoppingEnabled,
      isSleepEnabled,
      isFoodsEnabled,
      isHubEnabled,
      isWaterEnabled,
    };
    localStorage.setItem('foodmapper_toggles', JSON.stringify(toggles));
  }, [isDietEnabled, isWorkoutEnabled, isMedicationEnabled, isCalculatorEnabled, isDiaryEnabled, isRecipesEnabled, isShoppingEnabled, isSleepEnabled, isFoodsEnabled, isHubEnabled, isWaterEnabled]);

  // Persist accent color, font, and font size
  useEffect(() => {
    localStorage.setItem('foodmapper_accent_color', accentColor);
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem(CUSTOM_ACCENT_COLOR_KEY, customAccentColor);
  }, [customAccentColor]);

  useEffect(() => {
    localStorage.setItem('foodmapper_font_family', fontFamily);
  }, [fontFamily]);

  useEffect(() => {
    localStorage.setItem('foodmapper_custom_font_url', customFontUrl);
  }, [customFontUrl]);

  useEffect(() => {
    localStorage.setItem('foodmapper_font_size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('foodmapper_font_size_custom', String(customFontSizeValue));
  }, [customFontSizeValue]);

  // Persist water entries
  useEffect(() => {
    localStorage.setItem(WATER_STORAGE_KEY, JSON.stringify(waterEntries));
  }, [waterEntries]);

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

  const handleDietPlanStartDateChange = useCallback((newStartDate: string) => {
    setDietStartDate(newStartDate);
    dietStartDateStorage.set(newStartDate);
  }, []);

  // Call useDietPlan directly as a hook (NOT wrapped in useMemo)
  // Wrapping hooks in useMemo violates React's Rules of Hooks and causes error #311
  const dietPlan = useDietPlan(
    calcResults,
    userData,
    dietStartDate ?? '',
    handleDietPlanStartDateChange
  );

  // Trigger diet plan generation whenever calculator results become available.
  // We depend on stable dietPlan.regenerateDays to avoid infinite re-render loops.
  const { toasts, removeToast } = useToast();
  const isInitialMountRef = useRef(true);
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }
    if (calcResults) {
      dietPlan.regenerateDays(calcResults, userData);
    }
  }, [calcResults, userData, dietStartDate, dietPlan.regenerateDays]);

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

  // Water tracking functions
  const addWater = useCallback((amount: number) => {
    const today = new Date().toISOString().split('T')[0];
    setWaterEntries(prev => {
      const todayEntry = prev.find(e => e.date === today);
      if (todayEntry) {
        const updated = prev.map(e => 
          e.date === today ? { ...e, amount: e.amount + amount } : e
        );
        return updated;
      }
      return [...prev, { date: today, amount }];
    });
  }, []);

  const clearWater = useCallback(() => {
    setWaterEntries([]);
  }, []);

  // Reset all theme/toggle settings to factory defaults.
  // NOTE: this only resets UI preferences (accent, font, font size, tab visibility).
  // User data, diet plan results and disclaimer state are intentionally preserved.
  const resetSettings = useCallback(() => {
    localStorage.removeItem('foodmapper_accent_color');
    localStorage.removeItem('foodmapper_font_family');
    localStorage.removeItem('foodmapper_custom_font_url');
    localStorage.removeItem('foodmapper_font_size');
    localStorage.removeItem('foodmapper_font_size_custom');
    setAccentColor('default');
    setFontFamily('default');
    setCustomFontUrl('');
    setFontSize(DEFAULT_FONT_SIZE);
    setCustomFontSizeValue(1.0);
    setIsDietEnabled(true);
    setIsWorkoutEnabled(true);
    setIsMedicationEnabled(true);
    setIsCalculatorEnabled(true);
    setIsDiaryEnabled(true);
    setIsRecipesEnabled(true);
    setIsShoppingEnabled(true);
    setIsSleepEnabled(true);
    setIsFoodsEnabled(true);
    setIsHubEnabled(true);
    setIsWaterEnabled(true);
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
      setDietEnabled: (value: boolean) => setIsDietEnabled(value),
      isWorkoutEnabled,
      setWorkoutEnabled: (value: boolean) => setIsWorkoutEnabled(value),
      isMedicationEnabled,
      setMedicationEnabled: (value: boolean) => setIsMedicationEnabled(value),
      isCalculatorEnabled,
      setCalculatorEnabled: (value: boolean) => setIsCalculatorEnabled(value),
      handleEnablementChange,
      // Additional visibility toggles
      isDiaryEnabled,
      setDiaryEnabled: (value: boolean) => setIsDiaryEnabled(value),
      isRecipesEnabled,
      setRecipesEnabled: (value: boolean) => setIsRecipesEnabled(value),
      isShoppingEnabled,
      setShoppingEnabled: (value: boolean) => setIsShoppingEnabled(value),
      isSleepEnabled,
      setSleepEnabled: (value: boolean) => setIsSleepEnabled(value),
      isFoodsEnabled,
      setFoodsEnabled: (value: boolean) => setIsFoodsEnabled(value),
      isHubEnabled,
      setHubEnabled: (value: boolean) => setIsHubEnabled(value),
      isWaterEnabled,
      setWaterEnabled: (value: boolean) => setIsWaterEnabled(value),
      handleVisibilityChange,
      // Theme customization
      accentColor,
      setAccentColor,
      customAccentColor,
      setCustomAccentColor,
      fontFamily,
      setFontFamily,
      customFontUrl,
      setCustomFontUrl,
      fontSize,
      setFontSize,
      customFontSizeValue,
      setCustomFontSizeValue,
      resetSettings,
      // Water tracking
      waterEntries,
      addWater,
      clearWater,
      // Changelog notification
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