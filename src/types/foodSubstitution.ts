/**
 * Tipi per il sistema di sostituzione alimenti
 */

export type AvoidReason = 'disliked' | 'unavailable' | 'allergy';
export type AvoidDuration = 'temporary' | 'permanent';
export type AvoidScope = 'meal' | 'day' | 'all';

export interface AvoidedFood {
  foodId: string;
  reason: AvoidReason;
  duration: AvoidDuration;
  appliedTo: AvoidScope;
  createdAt: Date;
  expiresAt?: Date;
}

export interface FoodSubstitutionRule {
  originalFoodId: string;
  substituteFoodId: string;
  reason: string;
  preferenceScore: number; // 0-100, higher = better match
  macroMatchScore: number; // 0-100, similarity of macros
  microMatchScore: number; // 0-100, similarity of micronutrients
}

/**
 * Opzioni per trovare sostituti
 */
import type { MealKey } from '../types/dietPlan';

export interface SubstitutionOptions {
  /** Ruolo del pasto (carb, protein, fat, veg, fruit) */
  mealRole: 'carb' | 'protein' | 'fat' | 'veg' | 'fruit';
  /** Giorno corrente per il filtro FODMAP */
  phase: 'phase0' | 'phase1' | 'phase2' | 'phase3' | 'phase0-pre-start';
  /** Tipo di pasto (colazione, pranzo, cena, spuntino, etc.) */
  mealKey?: MealKey;
  /** Condizioni utente (es. celiac, lactose_intolerant) */
  conditions?: string[];
  /** Intolleranze allergeniche */
  userAllergens?: string[];
  /** Tipo IBS per filtrare alimenti */
  ibsType?: 'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none';
  /** Food ID già usati nel giorno per evitare duplicati */
  usedFoodIds?: Set<string>;
  /** Nutrizione residua del pasto */
  remainingNutrition?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sodium: number;
  };
}

/**
 * Risultato di una ricerca di sostituti
 */
export interface SubstitutionCandidate {
  foodId: string;
  foodName: string;
  score: number;
  macroScore: number;
  fodmapScore: number;
  costScore: number;
  reason: string;
}

/**
 * Stato delle preferenze di sostituzione
 */
export interface SubstitutionPreferences {
  avoidedFoods: AvoidedFood[];
  customSubstitutions: Record<string, string>; // originalFoodId -> substituteFoodId
  showSubstitutionSuggestions: boolean;
}