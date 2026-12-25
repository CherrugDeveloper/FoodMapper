import { useState, useCallback, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { TabId, AccentColor, FontFamily, FontSize, ThemeMode, LogEntry, LogLevel } from './AppContextTypes';
import { ACCENT_COLORS, FONT_FAMILIES, FONT_SIZES, DEFAULT_FONT_SIZE } from './AppContextTypes';
import { hexToRgb, getHoverColor } from '../utils/colorUtils';
import { useDietPlan } from '../hooks/useDietPlan';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';
import { calcStorage, userDataStorage, dietStartDateStorage, disclaimerStorage } from '../utils/storage';
import AppContext from './AppContext.ts';
import { changelogEntries } from '../utils/changelogData';

const SEEN_VERSION_KEY = 'foodmapper_seen_changelog_version';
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
  const [calcResults, setCalcResults] = useState(() => calcStorage.get());
  const [userData, setUserData] = useState(() => userDataStorage.get());
  const [dietStartDate, setDietStartDate] = useState(() => dietStartDateStorage.get());
  const [isDisclaimerAccepted, setIsDisclaimerAccepted] = useState(() => disclaimerStorage.get()?.accepted || false);
  const [hasCalculatedBefore, setHasCalculatedBefore] = useState(() => !!calcStorage.get());
  
  // Theme state
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('foodmapper_theme') as ThemeMode) || 'system';
  });

  // Logging state
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = useCallback((message: string, level: LogLevel = 'info') => {
    setLogs(prev => [...prev.slice(-99), { timestamp: new Date().toISOString(), level, message }]);
  }, []);

  // Theme effect
  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('foodmapper_theme', theme);
  }, [theme]);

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

  // Additional tab visibility toggles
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
      const customColor = localStorage.getItem('foodmapper_accent_color_custom');
      if (customColor && /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(customColor)) {
        return 'custom';
      }
    } catch {
      console.warn('Failed to load accent color');
    }
    return 'default';
  });
  
  const [customAccentColor, setCustomAccentColor] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('foodmapper_accent_color_custom');
      return (saved && /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(saved)) ? saved : ACCENT_COLORS.default;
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
    return 'system';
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
    const hoverColor = getHoverColor(color);
    root.style.setProperty('--accent-hover', hoverColor);
    root.style.setProperty('--accent-bg', `rgba(${hexToRgb(color)}, 0.1)`);
    root.style.setProperty('--accent-border', `rgba(${hexToRgb(color)}, 0.5)`);
  }, [accentColor, customAccentColor]);

  useEffect(() => {
    const root = document.documentElement;
    const fontValue = FONT_FAMILIES[fontFamily];
    
    if (fontFamily === 'custom' && customFontUrl && customFontUrl.trim()) {
      const existingLink = document.querySelector('link[data-font="custom"]');
      if (existingLink) existingLink.remove();
      
      const linkTag = document.createElement('link');
      linkTag.rel = 'stylesheet';
      linkTag.href = customFontUrl;
      linkTag.setAttribute('data-font', 'custom');
      document.head.appendChild(linkTag);
    }

    root.style.setProperty('--sans', fontValue);
    root.style.setProperty('--heading', fontValue);
    document.body.style.fontFamily = fontValue;
  }, [fontFamily, customFontUrl]);

  useEffect(() => {
    const root = document.documentElement;
    const scale = fontSize === 'custom' ? customFontSizeValue : FONT_SIZES[fontSize];
    root.style.setProperty('--base-font-size', String(scale));
  }, [fontSize, customFontSizeValue]);

  // Changelog notification badge
  const [hasNewChangelog, setHasNewChangelog] = useState(() => {
    try {
      const latestVersion = changelogEntries[0]?.version;
      const seenVersion = localStorage.getItem(SEEN_VERSION_KEY);
      const badgeSeen = localStorage.getItem('foodmapper_changelog_badge_seen');
      return latestVersion && seenVersion !== latestVersion && badgeSeen !== 'true' ? true : false;
    } catch {
      return false;
    }
  });

  const markChangelogSeen = useCallback(() => {
    const latestVersion = changelogEntries[0]?.version;
    if (latestVersion) {
      localStorage.setItem(SEEN_VERSION_KEY, latestVersion);
      localStorage.setItem('foodmapper_changelog_badge_seen', 'true');
      setHasNewChangelog(false);
    }
  }, []);

  // Visibility toggles
  const handleVisibilityChange = useCallback((tab: 'diary' | 'recipes' | 'shopping' | 'sleep' | 'foods' | 'hub' | 'water', newValue: boolean) => {
    if (!newValue) {
      const state = {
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
        addLog(`Cannot disable "${tab}" tab - at least one secondary tab must remain active`, 'warn');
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
    addLog(`Tab "${tab}" set to ${newValue ? 'enabled' : 'disabled'}`, 'info');
  }, [isDiaryEnabled, isRecipesEnabled, isShoppingEnabled, isSleepEnabled, isFoodsEnabled, isHubEnabled, isWaterEnabled, addLog]);

  const handleEnablementChange = useCallback((tab: 'diet' | 'workout' | 'meds' | 'calculator', newValue: boolean) => {
    if (tab === 'calculator') setIsCalculatorEnabled(newValue);
    else if (tab === 'diet') {
      if (!newValue && !isCalculatorEnabled) {
        addLog('Cannot disable Diet tab - at least one tab must remain active', 'warn');
        return;
      }
      setIsDietEnabled(newValue);
    } else if (tab === 'workout') {
      if (!newValue && !isCalculatorEnabled && !isDietEnabled) {
        addLog('Cannot disable Workout tab - at least one tab must remain active', 'warn');
        return;
      }
      setIsWorkoutEnabled(newValue);
    } else if (tab === 'meds') {
      if (!newValue && !isCalculatorEnabled && !isDietEnabled && !isWorkoutEnabled) {
        addLog('Cannot disable Meds tab - at least one tab must remain active', 'warn');
        return;
      }
      setIsMedicationEnabled(newValue);
    }
    addLog(`Tab "${tab}" set to ${newValue ? 'enabled' : 'disabled'}`, 'info');
  }, [isCalculatorEnabled, isDietEnabled, isWorkoutEnabled, addLog]);

  // Persist toggles
  useEffect(() => {
    const toggles = {
      isDietEnabled, isWorkoutEnabled, isMedicationEnabled, isCalculatorEnabled,
      isDiaryEnabled, isRecipesEnabled, isShoppingEnabled, isSleepEnabled, isFoodsEnabled, isHubEnabled, isWaterEnabled,
    };
    localStorage.setItem('foodmapper_toggles', JSON.stringify(toggles));
  }, [isDietEnabled, isWorkoutEnabled, isMedicationEnabled, isCalculatorEnabled, isDiaryEnabled, isRecipesEnabled, isShoppingEnabled, isSleepEnabled, isFoodsEnabled, isHubEnabled, isWaterEnabled]);

  // Other persists
  useEffect(() => { localStorage.setItem('foodmapper_accent_color', accentColor); }, [accentColor]);
  useEffect(() => { localStorage.setItem('foodmapper_accent_color_custom', customAccentColor); }, [customAccentColor]);
  useEffect(() => { localStorage.setItem('foodmapper_font_family', fontFamily); }, [fontFamily]);
  useEffect(() => { localStorage.setItem('foodmapper_custom_font_url', customFontUrl); }, [customFontUrl]);
  useEffect(() => { localStorage.setItem('foodmapper_font_size', fontSize); }, [fontSize]);
  useEffect(() => { localStorage.setItem('foodmapper_font_size_custom', String(customFontSizeValue)); }, [customFontSizeValue]);
  useEffect(() => { localStorage.setItem(WATER_STORAGE_KEY, JSON.stringify(waterEntries)); }, [waterEntries]);

  useEffect(() => {
    const handleLanguageChange = () => setIsDisclaimerAccepted(false);
    window.addEventListener('language-changed', handleLanguageChange);
    return () => window.removeEventListener('language-changed', handleLanguageChange);
  }, []);

  const prevLanguageRef = useRef<string | undefined>(currentLanguage);
  useEffect(() => {
    if (prevLanguageRef.current !== undefined && prevLanguageRef.current !== currentLanguage) setIsDisclaimerAccepted(false);
    prevLanguageRef.current = currentLanguage;
  }, [currentLanguage]);

  const handleDietPlanStartDateChange = useCallback((newStartDate: string) => {
    setDietStartDate(newStartDate);
    dietStartDateStorage.set(newStartDate);
  }, []);

  const dietPlan = useDietPlan(calcResults, userData, dietStartDate ?? '', handleDietPlanStartDateChange);
  const { toasts, removeToast } = useToast();
  const isInitialMountRef = useRef(true);
  
  useEffect(() => {
    if (isInitialMountRef.current) { isInitialMountRef.current = false; return; }
    if (calcResults) dietPlan.regenerateDays(calcResults, userData);
  }, [calcResults, userData, dietStartDate, dietPlan.regenerateDays]);

  const handleCalculate = useCallback((results, data, _burnedCalories?: number) => {
    setCalcResults(results);
    setUserData(data);
    setHasCalculatedBefore(true);
    if (!dietStartDate) {
      const today = new Date().toISOString().split('T')[0];
      setDietStartDate(today);
      dietStartDateStorage.set(today);
    }
    addLog('Calculation completed', 'info');
  }, [dietStartDate, addLog]);

  const handleAcceptDisclaimer = useCallback(() => {
    setIsDisclaimerAccepted(true);
    disclaimerStorage.set(true);
  }, []);

  useEffect(() => { if (calcResults) calcStorage.set(calcResults); }, [calcResults]);
  useEffect(() => { if (userData) userDataStorage.set(userData); }, [userData]);

  const handleSetActiveTab = useCallback((tab: TabId) => {
    if (import.meta.env.MODE !== 'production') {
      console.error(`[AppContext] setActiveTab("${tab}") called without a router-aware prop.`);
    }
  }, []);

  const addWater = useCallback((amount: number) => {
    const today = new Date().toISOString().split('T')[0];
    setWaterEntries(prev => {
      const todayEntry = prev.find(e => e.date === today);
      if (todayEntry) {
        return prev.map(e => e.date === today ? { ...e, amount: e.amount + amount } : e);
      }
      return [...prev, { date: today, amount }];
    });
    addLog(`Water added: ${amount}ml`, 'info');
  }, [addLog]);

  const clearWater = useCallback(() => { setWaterEntries([]); addLog('Water log cleared', 'info'); }, [addLog]);

  const clearLogs = useCallback(() => { setLogs([]); addLog('Debug log cleared', 'info'); }, [addLog]);

  const resetSettings = useCallback(() => {
    localStorage.removeItem('foodmapper_accent_color');
    localStorage.removeItem('foodmapper_font_family');
    localStorage.removeItem('foodmapper_custom_font_url');
    localStorage.removeItem('foodmapper_font_size');
    localStorage.removeItem('foodmapper_font_size_custom');
    localStorage.removeItem('foodmapper_theme');
    setAccentColor('default');
    setFontFamily('system');
    setCustomFontUrl('');
    setFontSize(DEFAULT_FONT_SIZE);
    setCustomFontSizeValue(1.0);
    setThemeState('system');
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
    addLog('Settings reset to defaults', 'info');
  }, [addLog]);

  return (
    <AppContext.Provider value={{
      calcResults, userData, dietPlan, setCalcResults, setUserData, handleCalculate,
      setActiveTab: setActiveTab ?? handleSetActiveTab,
      dietStartDate, setDietStartDate, isDisclaimerAccepted, onAcceptDisclaimer: handleAcceptDisclaimer,
      hasCalculatedBefore, weeklyBurnedCalories,
      isDietEnabled, setDietEnabled: setIsDietEnabled,
      isWorkoutEnabled, setWorkoutEnabled: setIsWorkoutEnabled,
      isMedicationEnabled, setMedicationEnabled: setIsMedicationEnabled,
      isCalculatorEnabled, setCalculatorEnabled: setIsCalculatorEnabled,
      handleEnablementChange,
      isDiaryEnabled, setDiaryEnabled: setIsDiaryEnabled,
      isRecipesEnabled, setRecipesEnabled: setIsRecipesEnabled,
      isShoppingEnabled, setShoppingEnabled: setIsShoppingEnabled,
      isSleepEnabled, setSleepEnabled: setIsSleepEnabled,
      isFoodsEnabled, setFoodsEnabled: setIsFoodsEnabled,
      isHubEnabled, setHubEnabled: setIsHubEnabled,
      isWaterEnabled, setWaterEnabled: setIsWaterEnabled,
      handleVisibilityChange,
      theme, setTheme: setThemeState,
      logs, addLog,
      accentColor, setAccentColor, customAccentColor, setCustomAccentColor,
      fontFamily, setFontFamily, customFontUrl, setCustomFontUrl,
      fontSize, setFontSize, customFontSizeValue, setCustomFontSizeValue,
      resetSettings,
      waterEntries, addWater, clearWater,
      clearLogs,
      hasNewChangelog, onMarkChangelogSeen: markChangelogSeen,
    }}>
      {children}
      {toasts.map((toast) => (
        <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />
      ))}
    </AppContext.Provider>
  );
}
