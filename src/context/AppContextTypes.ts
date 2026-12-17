import type { NutritionalResults, UserData } from '../utils/nutritionEngine';
import type { DietPlanState, DayPlan, MealPortion } from '../types/dietPlan';
import type { ReactNode } from 'react';

export type TabId = 'calc' | 'diary' | 'diet' | 'recipes' | 'shopping' | 'workout' | 'foods' | 'devices' | 'hub' | 'changelog' | 'developer' | 'sleep' | 'meds';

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