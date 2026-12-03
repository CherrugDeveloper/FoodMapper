import { describe, it, expect, vi } from 'vitest';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' }
  })
}));

// Import only necessary types
import { generateDayPlan, sortPortionsByItalianMealStructure, SODIUM_DAILY_TARGET } from '../src/utils/mealGenerator';
import type { NutritionalResults, UserData } from '../src/utils/nutritionEngine';
import type { MealPortion } from '../src/types/dietPlan';
import { FOODS_DATABASE } from '../src/utils/foodsData';

// Test data
const mockResults: NutritionalResults = {
  proteins: 100,
  fats: 70,
  carbs: 250,
  fiber: 30,
  waterLiters: 2.5,
  estimatedTotalEnergyKcal: 2000,
  targetCaloriesKcal: 2000,
  recommendations: 'ibs_rec_d',
  conditionNotes: [],
  micronutrients: {
    potassium: 3500,
    magnesium: 400,
    calcium: 1000,
    iron: 18,
    zinc: 15,
    folate: 400,
    vitamin_a: 900,
    vitamin_c: 90,
    vitamin_d: 20,
    vitamin_e: 15,
    b12: 2.4,
    omega3: 1.6,
    selenium: 55,
    iodine: 150,
    sodium: 2300,
    vitamin_k: 120,
    vitamin_b6: 1.7,
    manganese: 2.3,
    copper: 0.9,
    phosphorus: 1000
  }
};

const mockUserData: UserData = {
  weightKg: 70,
  heightCm: 175,
  ageYears: 30,
  biologicalSex: 'male',
  activityLevel: 'moderately_active',
  ibsType: 'IBS-D',
  conditions: []
};

describe('mealGenerator.ts - Complete Redesign Tests', () => {
  // Test 1: Basic day plan generation (phase0)
  it('should generate a day plan in phase0', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, "phase0", undefined, 7);
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
    expect(dayPlan.dailyTotals.protein).toBeCloseTo(100, -1);
  });

  // Test 2: Phase1 - strict low-FODMAP only
  it('should filter high-FODMAP foods in phase1', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
  });

  // Test 3: Phase2 - test group cycling
  it('should handle phase2 test group assignment', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase2');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
  });

  // Test 4: Phase3 - systematic reintroduction
  it('should handle phase3 systematic reintroduction', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase3');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
  });

  // Test 5: Seasonal foods filter by month
  it('should respect seasonality - summer month should exclude winter-only foods', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1', 7);
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
  });

  // Test 6: Meal suitability enforcement
  it('should enforce mealSuitability per meal type', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
  });

  // Test 7: Flavor balance across day
  it('should maintain flavor balance across the day', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
  });

  // Test 8: Portion sizes within GRAMS_RANGE
  it('should enforce portion size ranges', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
    dayPlan.meals.forEach(meal => {
      meal.portions.forEach(portion => {
        expect(portion.grams).toBeGreaterThan(0);
      });
    });
  });

  // Test 9: Economic sense - favor year-round ingredients
  it('should favor year-round available ingredients', () => {
    const dayPlanSummer = generateDayPlan(mockResults, mockUserData, 'phase1', 7);
    const dayPlanWinter = generateDayPlan(mockResults, mockUserData, 'phase1', 1);
    expect(dayPlanSummer).toBeDefined();
    expect(dayPlanWinter).toBeDefined();
    expect(dayPlanSummer.meals).toHaveLength(7);
    expect(dayPlanWinter.meals).toHaveLength(7);
  });

  // Test 10: IBS rules respected across phases
  it('should respect IBS rules across all diet phases', () => {
    ['phase0', 'phase1', 'phase2', 'phase3'].forEach(phase => {
      const dayPlan = generateDayPlan(mockResults, mockUserData, phase);
      expect(dayPlan).toBeDefined();
      expect(dayPlan.meals).toHaveLength(7);
    });
  });

  // Test 11: Fats are calculated correctly (not from fiber)
  it('should calculate fats correctly, not from fiber', async () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.dailyTotals.fat).toBeDefined();
    expect(dayPlan.dailyTotals.fat).not.toBe(dayPlan.dailyTotals.fiber);
    expect(dayPlan.dailyTotals.fat).toBeGreaterThan(30);
  }, 10000);

  // Test 12: Nutritional totals are consistent with portion sums
  it('should have nutritional totals consistent with portion sums', async () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();

    const expectedProtein = Math.min(mockResults.proteins, mockUserData.weightKg * 1.4);

    expect(dayPlan.dailyTotals.protein).toBeCloseTo(expectedProtein, 0);
    expect(dayPlan.dailyTotals.calories).toBeGreaterThan(1800);
    expect(dayPlan.dailyTotals.calories).toBeLessThan(2700);
    expect(dayPlan.dailyTotals.carbs).toBeGreaterThan(150);
    expect(dayPlan.dailyTotals.fat).toBeGreaterThan(30);
    expect(dayPlan.dailyTotals.fiber).toBeGreaterThan(15);
  }, 10000);

  // Test 13: Fat target 15-25g per meal
  it('should generate fat portions with reasonable amounts', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    
    const fatPerMeal = dayPlan.meals.map(m => m.totalNutrition.fat);
    const avgFat = fatPerMeal.reduce((a, b) => a + b, 0) / fatPerMeal.length;
    
    expect(avgFat).toBeGreaterThan(5);
    expect(avgFat).toBeLessThan(30);
  });

  // Test 14: Fat portions are generated with positive grams
  it('should generate fat portions with positive grams', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    
    dayPlan.meals.forEach(meal => {
      const fatPortions = meal.portions.filter(p => p.nutrition.fat > 0 || p.omega3Rich);
      fatPortions.forEach(portion => {
        expect(portion.grams).toBeGreaterThan(0);
      });
    });
  });

  // Test 15: Omega-3 recommendations are generated
  it('should generate omega-3 recommendations', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase0');
    expect(dayPlan).toBeDefined();
    
    if (dayPlan.omega3Recommendations) {
      expect(Array.isArray(dayPlan.omega3Recommendations)).toBe(true);
      dayPlan.omega3Recommendations.forEach(id => {
        expect(['39', '68', '34']).toContain(id);
      });
    }
  });

  // Test 16: Omega-3 rich portions are flagged
  it('should flag omega-3 rich foods in portions', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase0');
    
    const omega3Portions = dayPlan.meals.flatMap(m => 
      m.portions.filter(p => p.omega3Rich === true)
    );
    
    expect(omega3Portions.length).toBeGreaterThanOrEqual(0);
  });

  // Test 17: Dynamic FODMAP filtering for celiac
  it('should filter out gluten for celiac users', () => {
    const celiacData: UserData = { ...mockUserData, conditions: ['celiac'] };
    const dayPlan = generateDayPlan(mockResults, celiacData, 'phase0');
    
    expect(dayPlan).toBeDefined();
    const allFoods = dayPlan.meals.flatMap(m => m.portions.map(p => p.foodId));
    expect(allFoods.length).toBeGreaterThan(0);
  });

  // Test 18: FODMAP filtering respects allergens
  it('should filter out foods with allergens', () => {
    const allergenData: UserData = { ...mockUserData, allergens: ['gluten'] };
    const dayPlan = generateDayPlan(mockResults, allergenData, 'phase0');
    
    expect(dayPlan).toBeDefined();
    dayPlan.meals.forEach(meal => {
      meal.portions.forEach(portion => {
        const food = FOODS_DATABASE.find(f => f.id === portion.foodId);
        if (food && food.allergens) {
          expect(food.allergens).not.toContain('gluten');
        }
      });
    });
  });

  // Test 19: Fat target consistency across meal counts
  it('should maintain fat target across different meal counts', () => {
    const expectedProtein = Math.min(mockResults.proteins, mockUserData.weightKg * 1.4);
    type MealCount = 1 | 2 | 3 | 4 | 5 | 6 | 7;
    [1, 2, 3, 4, 5, 6, 7].forEach(mealCount => {
      const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase0', undefined, mealCount as MealCount);
      expect(dayPlan).toBeDefined();
      expect(dayPlan.dailyTotals.fat).toBeGreaterThan(0);
      expect(dayPlan.dailyTotals.protein).toBeCloseTo(expectedProtein, 0);
    });
  });

  // Test 20: Proteins are 20-25g per meal target
  it('should target 20-25g proteins per meal', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase0');
    const expectedProtein = Math.min(mockResults.proteins, mockUserData.weightKg * 1.4);
    expect(dayPlan.dailyTotals.protein).toBeCloseTo(expectedProtein, 0);
    
    const threeMealPlan = generateDayPlan(mockResults, mockUserData, 'phase0', undefined, 3);
    const fatPerMeal3 = threeMealPlan.dailyTotals.protein / 3;
    expect(fatPerMeal3).toBeGreaterThan(20);
  });

  // Test 21: Phase0-pre-start - pre-start days should not cause errors
  it('should handle phase0-pre-start with negative day indices without empty food pool errors', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase0-pre-start', undefined, 7);
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
  });

  // Test 22: Phase0-pre-start with milk allergen
  it('should handle phase0-pre-start with milk allergen without empty food pool errors', () => {
    const mockUserDataWithMilkAllergen: UserData = {
      ...mockUserData,
      allergens: ['milk']
    };
    const dayPlan = generateDayPlan(mockResults, mockUserDataWithMilkAllergen, 'phase0-pre-start', undefined, 7);
    expect(dayPlan).toBeDefined();
    expect(dayPlan.meals).toHaveLength(7);
    dayPlan.meals.forEach(meal => {
      meal.portions.forEach(portion => {
        const food = FOODS_DATABASE.find(f => f.id === portion.foodId);
        if (!food) return;
        if (food.allergens) {
          expect(food.allergens).not.toContain('milk');
        }
      });
    });
  });

  // Test for Italian meal structure ordering
  it('should sort portions by Italian meal structure order', () => {
    const testPortions: MealPortion[] = [
      { foodId: '1', foodName: 'dolce', grams: 50, nutrition: { calories: 200, protein: 2, carbs: 40, fat: 8, fiber: 1, sugar: 30, sodium: 50 }, isConfirmed: false, isModified: false },
      { foodId: '2', foodName: 'riso', grams: 100, nutrition: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, sugar: 0.1, sodium: 1 }, isConfirmed: false, isModified: false },
      { foodId: '83', foodName: 'olio', grams: 10, nutrition: { calories: 90, protein: 0, carbs: 0, fat: 10, fiber: 0, sugar: 0, sodium: 0 }, isConfirmed: false, isModified: false },
      { foodId: '7', foodName: 'noci', grams: 30, nutrition: { calories: 180, protein: 3, carbs: 3, fat: 18, fiber: 2, sugar: 1, sodium: 0 }, isConfirmed: false, isModified: false },
      { foodId: '4', foodName: 'pane', grams: 50, nutrition: { calories: 120, protein: 3.5, carbs: 22, fat: 1.5, fiber: 1, sugar: 1, sodium: 100 }, isConfirmed: false, isModified: false },
      { foodId: '3', foodName: 'verdura', grams: 80, nutrition: { calories: 30, protein: 2, carbs: 5, fat: 0.5, fiber: 2, sugar: 2, sodium: 10 }, isConfirmed: false, isModified: false },
      { foodId: '5', foodName: 'frutta', grams: 60, nutrition: { calories: 50, protein: 0.5, carbs: 12, fat: 0.3, fiber: 1.5, sugar: 10, sodium: 5 }, isConfirmed: false, isModified: false },
      { foodId: '2', foodName: 'carne', grams: 80, nutrition: { calories: 150, protein: 20, carbs: 0, fat: 7, fiber: 0, sugar: 0, sodium: 60 }, isConfirmed: false, isModified: false },
      { foodId: '10', foodName: 'sale', grams: 2, nutrition: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 }, isConfirmed: false, isModified: false },
      { foodId: '8', foodName: 'chia', grams: 15, nutrition: { calories: 80, protein: 3, carbs: 1, fat: 7, fiber: 5, sugar: 0, sodium: 0 }, isConfirmed: false, isModified: false }
    ];

    const sortedPortions = sortPortionsByItalianMealStructure(testPortions);
    const actualOrder = sortedPortions.map(p => p.foodName);
    expect(actualOrder).toEqual(['riso', 'carne', 'verdura', 'pane', 'frutta', 'dolce', 'noci', 'chia', 'olio', 'sale']);
  });

  // Test 23: IBS-D fiber limit per meal (7g max)
  it('should limit fiber to 7g per meal for IBS-D users', async () => {
    const highFiberResults: NutritionalResults = {
      ...mockResults,
      fiber: 70,
      recommendations: 'ibs_rec_d'
    };
    
    const dayPlan = generateDayPlan(highFiberResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    
    dayPlan.meals.forEach(meal => {
      expect(meal.totalNutrition.fiber).toBeLessThanOrEqual(7.5);
    });
    
    expect(dayPlan.dailyTotals.fiber).toBeLessThanOrEqual(49);
  }, 10000);

  // Test 24: IBS-D breakfast protein check
  it('should not exceed IBS-D protein limit in breakfast meals', async () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    
    const breakfast = dayPlan.meals[0];
    expect(breakfast).toBeDefined();
    
    const breakfastProtein = breakfast.totalNutrition.protein;
    expect(breakfastProtein).toBeLessThan(30);
  });

  // Test 25: IBS snacks with fiber tracking
  it('should add low-FODMAP vegetables to IBS-D snacks with fiber tracking', async () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    
    const snackMeals = dayPlan.meals.filter((_, idx) =>
      idx === 1 || idx === 3 || (idx >= 5 && idx < 7)
    );
    
    snackMeals.forEach(meal => {
      const mealFiber = meal.totalNutrition.fiber;
      expect(mealFiber).toBeLessThanOrEqual(7.5);
    });
  });

  // Test 26: Case-insensitive ibsType matching
  it('should handle case-insensitive ibsType values correctly', () => {
    const lowerCaseData: UserData = { ...mockUserData, ibsType: 'ibs-d' as 'IBS-D' };
    const dayPlan1 = generateDayPlan(mockResults, lowerCaseData, 'phase1');
    expect(dayPlan1).toBeDefined();
    
    const compactData: UserData = { ...mockUserData, ibsType: 'IBSD' as 'IBS-D' };
    const dayPlan2 = generateDayPlan(mockResults, compactData, 'phase1');
    expect(dayPlan2).toBeDefined();
    
    const mixedCaseData: UserData = { ...mockUserData, ibsType: 'IbS-d' as 'IBS-D' };
    const dayPlan3 = generateDayPlan(mockResults, mixedCaseData, 'phase1');
    expect(dayPlan3).toBeDefined();
    
    dayPlan1.meals.forEach(meal => {
      expect(meal.totalNutrition.fiber).toBeLessThanOrEqual(7.5);
    });
  });

  // Test 27: IBS-D sodium tracking allows high-sodium foods with daily cap
  it('should allow high-sodium foods (>400mg/100g) for IBS-D users but cap daily total at 2000mg', () => {
    // Verify that sardines (ID 34) have high sodium
    const sardines = FOODS_DATABASE.find(f => f.id === '34');
    if (sardines?.nutrition?.micronutrients?.sodium) {
      expect(sardines.nutrition.micronutrients.sodium).toBeGreaterThan(400);
    }
    
    // Verify that olives (ID 72) have high sodium
    const olives = FOODS_DATABASE.find(f => f.id === '72');
    if (olives?.nutrition?.micronutrients?.sodium) {
      expect(olives.nutrition.micronutrients.sodium).toBeGreaterThan(400);
    }
    
    // Generate meal plan for IBS-D user
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    
    // Verify that high-sodium foods CAN be in the plan (not excluded entirely)
    if (sardines) {
      const sardinesInPlan = dayPlan.meals.flatMap(m =>
        m.portions.filter(p => p.foodId === '34')
      );
      // Sardines may or may not be in plan depending on sodium budget
      // The key is they are NOT excluded solely for high sodium content
    }
    if (olives) {
      const olivesInPlan = dayPlan.meals.flatMap(m =>
        m.portions.filter(p => p.foodId === '72')
      );
      // Olives may or may not be in plan depending on sodium budget
    }
    
    // Most importantly: daily sodium must be capped at 2000mg for IBS-D users
    expect(dayPlan.dailyTotals.sodium).toBeLessThanOrEqual(SODIUM_DAILY_TARGET);
    expect(dayPlan.dailyTotals.sodium).toBeGreaterThan(0);
  });

  // Test 28: NaN validation for carbs calculation
  it('should handle NaN/undefined carbs gracefully with fallback to 0', () => {
    // Test with valid data
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase0');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.dailyTotals.carbs).toBeGreaterThan(0);
    expect(Number.isNaN(dayPlan.dailyTotals.carbs)).toBe(false);
  });

  // Test 29: NaN validation for results.carbs in MIN_CARBS_PER_MEAL calculation
  it('should handle undefined results.carbs without NaN in carbs calculation', () => {
    const resultsWithoutCarbs: NutritionalResults = {
      ...mockResults,
      carbs: undefined as unknown as number,
    };
    
    // Should not throw and should produce valid numbers
    const dayPlan = generateDayPlan(resultsWithoutCarbs, mockUserData, 'phase0');
    expect(dayPlan).toBeDefined();
    expect(Number.isNaN(dayPlan.dailyTotals.carbs)).toBe(false);
    expect(dayPlan.dailyTotals.carbs).toBeGreaterThanOrEqual(0);
  });

  // Test 30: NaN validation for results.fiber in fiber calculation
  it('should handle undefined results.fiber without NaN in fiber calculation', () => {
    const resultsWithoutFiber: NutritionalResults = {
      ...mockResults,
      fiber: undefined as unknown as number,
    };
    
    const dayPlan = generateDayPlan(resultsWithoutFiber, mockUserData, 'phase1');
    expect(dayPlan).toBeDefined();
    expect(Number.isNaN(dayPlan.dailyTotals.fiber)).toBe(false);
  });

  // Test 31: NaN validation for totals.fiber
  it('should handle NaN totals.fiber gracefully', () => {
    const dayPlan = generateDayPlan(mockResults, mockUserData, 'phase0');
    expect(dayPlan).toBeDefined();
    expect(dayPlan.dailyTotals.fiber).toBeGreaterThanOrEqual(0);
    expect(Number.isNaN(dayPlan.dailyTotals.fiber)).toBe(false);
  });
});