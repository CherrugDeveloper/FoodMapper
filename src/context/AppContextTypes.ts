import type { NutritionalResults, UserData } from '../utils/nutritionEngine';
import type { DietPlanState, DayPlan, MealPortion } from '../types/dietPlan';
import type { ReactNode } from 'react';

export type TabId = 'calc' | 'diary' | 'diet' | 'recipes' | 'shopping' | 'workout' | 'foods' | 'devices' | 'hub' | 'changelog' | 'developer' | 'sleep' | 'meds' | 'water';

// Type for theme colors
export type AccentColor = 'default' | 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'custom';

// Type for font families - 'custom' allows user to specify a font URL
export type FontFamily = 'inter' | 'roboto' | 'system' | 'mono' | 'custom';

// Type for font sizes - 'custom' allows user to specify a custom scale value
export type FontSize = 'small' | 'medium' | 'large' | 'custom';

// Type for theme mode (light/dark/system)
export type ThemeMode = 'light' | 'dark' | 'system';

// Log levels for debug logging
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

// Log level filter value - 'all' shows every level
export type LogLevelFilter = LogLevel | 'all';

// Interface for log entries (logcat-style)
export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  message: string;
  tag?: string;
}

// Interface for custom color (when color picker is used)
export interface CustomColor {
  name: string;
  hex: string;
}

// Font size multipliers relative to base 18px (desktop) / 16px (mobile).
// These are used as the multiplier for --base-font-size CSS variable.
// small: 0.833 = 15/18 desktop, 13.6/16 mobile
// medium: 1 = 18/18 desktop, 16/16 mobile (default)
// large: 1.167 = 21/18 desktop, 18.6/16 mobile
export const FONT_SIZES: Record<Exclude<FontSize, 'custom'>, number> = {
  small: 0.833,
  medium: 1,
  large: 1.167,
};

// Default font size
export const DEFAULT_FONT_SIZE: FontSize = 'medium';

// Valid range for custom font size scale (multiplier relative to base font)
export const MIN_FONT_SCALE = 0.6;
export const MAX_FONT_SCALE = 1.5;

// Type for water serving sizes
export interface WaterServing {
  label: string;
  ml: number;
  icon: string;
}

// Predefiniti formati acqua (valori internazionali)
export const WATER_SERVINGS: WaterServing[] = [
  { label: 'Bicchiere', ml: 200, icon: '🥤' },
  { label: 'Tazza', ml: 240, icon: '☕' },
  { label: 'Bottiglietta', ml: 500, icon: '🍼' },
  { label: 'Bottiglia', ml: 750, icon: '💧' },
];

// Color palette for accent colors
export const ACCENT_COLORS: Record<AccentColor, string> = {
  default: '#aa3bff',   // Viola orig
  blue: '#3b82f6',      // Blu
  green: '#10b981',     // Verde
  purple: '#8b5cf6',    // Violino
  orange: '#f59e0b',    // Arancione
  red: '#ef4444',       // Rosso
  custom: '#aa3bff',    // Colore personalizzato
};

// Font families CSS
export const FONT_FAMILIES: Record<FontFamily, string> = {
  inter: "Inter, system-ui, sans-serif",
  roboto: "Roboto, system-ui, sans-serif",
  system: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "ui-monospace, Consolas, 'JetBrains Mono', monospace",
  custom: "var(--custom-font-family, system-ui, sans-serif)",
};

// Type for the full return value of useDietPlan hook
export interface DietPlanHookReturn {
  state: DietPlanState;
  currentDay: DayPlan | null;
  confirmMeal: (dayIndex: number, mealKey: string) => void;
  unconfirmMeal: (dayIndex: number, mealKey: string) => void;
  modifyMeal: (dayIndex: number, mealKey: string, modifications: Partial<MealPortion>[]) => void;
  completeDay: (dayIndex: number) => void;
  unconfirmDay: (dayIndex: number) => void;
  navigateDay: (delta: number) => void;
  navigateToDate: (targetDate: string) => void;
  updatePreferences: (preferences: Partial<DietPlanState['userPreferences']>) => void;
  updateStartDate: (newStartDate: string) => void;
  regenerateDays: (results: NutritionalResults, userData: UserData | null) => void;
  isLoading: boolean;
}

// Water entry interface
export interface WaterEntry {
  date: string;
  amount: number; // in ml
}

export interface AppContextValue {
  calcResults: NutritionalResults | null;
  userData: UserData | null;
  dietPlan: DietPlanHookReturn;
  setCalcResults: (results: NutritionalResults) => void;
  setUserData: (data: UserData) => void;
  handleCalculate: (results: NutritionalResults, data: UserData, burnedCalories?: number) => void;
  setActiveTab: (tab: TabId) => void;
  dietStartDate: string | null;
  setDietStartDate: (date: string) => void;
  // Disclaimer state
  isDisclaimerAccepted: boolean;
  onAcceptDisclaimer: () => void;
  // Calculation history tracking for overwrite warning
  hasCalculatedBefore: boolean;
  // Weekly burned calories from workout (for calorie compensation)
  weeklyBurnedCalories: number;
  // Enablement toggles with validation
  isCalculatorEnabled: boolean;
  setCalculatorEnabled: (enabled: boolean) => void;
  isDietEnabled: boolean;
  setDietEnabled: (enabled: boolean) => void;
  isWorkoutEnabled: boolean;
  setWorkoutEnabled: (enabled: boolean) => void;
  isMedicationEnabled: boolean;
  setMedicationEnabled: (enabled: boolean) => void;
  handleEnablementChange: (tab: 'diet' | 'workout' | 'meds' | 'calculator', newValue: boolean) => void;
  // Additional tab visibility toggles
  isDiaryEnabled: boolean;
  setDiaryEnabled: (enabled: boolean) => void;
  isRecipesEnabled: boolean;
  setRecipesEnabled: (enabled: boolean) => void;
  isShoppingEnabled: boolean;
  setShoppingEnabled: (enabled: boolean) => void;
  isSleepEnabled: boolean;
  setSleepEnabled: (enabled: boolean) => void;
  isFoodsEnabled: boolean;
  setFoodsEnabled: (enabled: boolean) => void;
  isHubEnabled: boolean;
  setHubEnabled: (enabled: boolean) => void;
  isWaterEnabled: boolean;
  setWaterEnabled: (enabled: boolean) => void;
  handleVisibilityChange: (tab: 'diary' | 'recipes' | 'shopping' | 'sleep' | 'foods' | 'hub' | 'water', newValue: boolean) => void;
  // Theme mode (light/dark/system)
        theme: ThemeMode;
        setTheme: (theme: ThemeMode) => void;
    // Theme customization
        accentColor: AccentColor;
        setAccentColor: (color: AccentColor) => void;
        customAccentColor: string;
        setCustomAccentColor: (color: string) => void;
        fontFamily: FontFamily;
        setFontFamily: (font: FontFamily) => void;
        customFontUrl: string;
        setCustomFontUrl: (url: string) => void;
        fontSize: FontSize;
        setFontSize: (size: FontSize) => void;
        customFontSizeValue: number;
        setCustomFontSizeValue: (value: number) => void;
        resetSettings: () => void;
      // Debug logging (logcat-style)
        logs: LogEntry[];
        addLog: (message: string, level?: LogLevel, tag?: string) => void;
        clearLogs: () => void;
        logLevelFilter: LogLevelFilter;
        setLogLevelFilter: (filter: LogLevelFilter) => void;
        logSearchQuery: string;
        setLogSearchQuery: (query: string) => void;
      // Water tracking
  waterEntries: WaterEntry[];
  addWater: (amount: number) => void;
  clearWater: () => void;
  // Changelog notification badge
  hasNewChangelog: boolean;
  onMarkChangelogSeen: () => void;
}

export interface AppProviderProps {
  children: ReactNode;
  setActiveTab?: (tab: TabId) => void;
  /** Current i18n language - used to detect language changes and reset disclaimer state */
  currentLanguage?: string;
  /** Counter that increments on language change - forces remount and disclaimer reset */
  languageKey?: number;
  /** Calorie bruciate settimanali dal workout (per compensazione) */
  weeklyBurnedCalories?: number;
}