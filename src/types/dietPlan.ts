import type { Micro } from '../utils/foodsData';

export type DietPhase = 'phase0' | 'phase1' | 'phase2' | 'phase3' | 'phase0-pre-start';

/**
 * Meal keys for 1-7 meals per day
 * Standard meals: colazione (breakfast), pranzo (lunch), cena (dinner)
 * Optional meals: spuntino (snack), spuntinoMattina (morning snack), spuntinoPomeriggio (afternoon snack), spuntinoSera (evening snack)
 */
export type MealKey = 'colazione' | 'spuntinoMattina' | 'pranzo' | 'spuntinoPomeriggio' | 'spuntino' | 'spuntinoSera' | 'cena';

/** ISO date string (YYYY-MM-DD) used as a key for date-based navigation */
export type DateKey = string;

export type FoodUnit = 'g' | 'kg' | 'ml' | 'uova' | 'vasetti' | 'quadrati' | 'cucchiai' | 'cucchiaini' | 'fette' | 'pz' | 'noci' | 'patate' | 'banane' | 'lamponi' | 'tofu' | 'tempeh' | 'lattine';

export interface MealPortion {
  foodId: string;
  foodName: string;
  grams: number;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
    // Micronutrients per 100g
    potassium?: number;
    magnesium?: number;
    calcium?: number;
    iron?: number;
    zinc?: number;
    folate?: number;
    vitamin_a?: number;
    vitamin_c?: number;
    vitamin_d?: number;
    vitamin_e?: number;
    b12?: number;
    omega3?: number;
    selenium?: number;
    iodine?: number;
    vitamin_k?: number;
    vitamin_b6?: number;
    manganese?: number;
    copper?: number;
    phosphorus?: number;
  };
  isConfirmed: boolean;
  isModified: boolean;
  omega3Rich?: boolean;
  originalGrams?: number;
  originalFoodId?: string;
  reintroduced?: boolean;
  testGroup?: 'Fruttani' | 'Lattosio' | 'Fruttosio' | 'Galattani' | 'Polioli';
  // Unit display fields for whole-unit foods
  unit?: FoodUnit;
  unitValue?: number;
  recipeId?: string; // ID ricetta associata, se questa porzione fa parte di una ricetta complessa
  // Indica se la porzione è irrisoria (< 50% del peso dell'unità) e deve essere rimossa
  isIrrelevant?: boolean;
}

export interface GeneratedMeal {
  name: string;
  key: MealKey;
  portions: MealPortion[];
  totalNutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
    // Micronutrients totali per il pasto
    potassium?: number;
    magnesium?: number;
    calcium?: number;
    iron?: number;
    zinc?: number;
    folate?: number;
    vitamin_a?: number;
    vitamin_c?: number;
    vitamin_d?: number;
    vitamin_e?: number;
    b12?: number;
    omega3?: number;
    selenium?: number;
    iodine?: number;
    vitamin_k?: number;
    vitamin_b6?: number;
    manganese?: number;
    copper?: number;
    phosphorus?: number;
  };
  isConfirmed: boolean;
  confirmedAt?: string; // ISO date
}

export interface DayPlan {
  dayIndex: number; // 0-based from diet start
  phase: DietPhase;
  phaseDay: number; // 0-based within phase
  date: string; // ISO date (YYYY-MM-DD)
  meals: GeneratedMeal[];
  dailyTotals: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
    // Micronutrients totali giornalieri
    potassium?: number;
    magnesium?: number;
    calcium?: number;
    iron?: number;
    zinc?: number;
    folate?: number;
    vitamin_a?: number;
    vitamin_c?: number;
    vitamin_d?: number;
    vitamin_e?: number;
    b12?: number;
    omega3?: number;
    selenium?: number;
    iodine?: number;
    vitamin_k?: number;
    vitamin_b6?: number;
    manganese?: number;
    copper?: number;
    phosphorus?: number;
  };
  microTargets?: Record<Micro, number>; // Target RDA per micronutrienti
  micronutrientDeficiencies?: Partial<Record<Micro, number>>; // Deficit per micronutrienti (quanto manca a raggiungere il target)
  isCompleted: boolean;
  completedAt?: string;
  notes?: string;
  omega3Recommendations?: string[]; // Food IDs rich in omega-3 for the day
}

export interface DietPlanState {
  startDate: string; // ISO date
  currentDayIndex: number;
  days: DayPlan[];
  userPreferences: {
    excludedFoods: string[];
    preferredFoods: string[];
    portionMultiplier: number; // 0.8 - 1.2
    mealCount: 1 | 2 | 3 | 4 | 5 | 6 | 7; // 1 to 7 meals per day
  };
}

export interface Recipe {
  id: string;
  name: string;
  mealType: MealKey;
  portions: MealPortion[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[]; // 'vegetarian', 'gluten-free', 'batch-cook', etc.
  sourceDayIndex: number; // which day this recipe came from
  isCustom: boolean;
  sourceUrl?: string;
  photoUrl?: string;
  servings: number;
  createdAt: string;
  updatedAt: string;
}

export interface ShoppingListItem {
  foodId: string;
  foodName: string;
  category: string;
  totalGrams: number;
  unit: FoodUnit;
  unitValue?: number; // quantità in unità (es. 2 uova, 3 patate)
  estimatedCost?: number;
  daysNeeded: number[]; // day indices
  isPurchased: boolean;
  purchasedAt?: string;
  costPer100g?: number;
}

export interface ShoppingList {
  id: string;
  name: string;
  dateRange: { start: string; end: string }; // ISO dates
  items: ShoppingListItem[];
  createdAt: string;
  updatedAt: string;
}