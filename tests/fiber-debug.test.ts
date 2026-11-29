import { describe, it, expect, vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' }
  })
}));

import { generateDayPlan } from '../src/utils/mealGenerator';
import type { NutritionalResults, UserData } from '../src/utils/nutritionEngine';
import { FOODS_DATABASE } from '../src/utils/foodsData';

const mockUserData: UserData = {
  weightKg: 70,
  heightCm: 175,
  ageYears: 30,
  biologicalSex: 'male',
  activityLevel: 'moderately_active',
  ibsType: 'IBS-D',
  conditions: []
};

// Test with very high fiber target to test per-meal reduction
const highFiberResults: NutritionalResults = {
  proteins: 100,
  fats: 70,
  carbs: 250,
  fiber: 100, // Very high fiber target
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

describe('Fiber per-meal reduction debug', () => {
  it('should debug fiber distribution', () => {
    const dayPlan = generateDayPlan(highFiberResults, mockUserData, 'phase1');
    
    console.log('\n=== FIBER DEBUG ===');
    console.log('Daily totals fiber:', dayPlan.dailyTotals.fiber.toFixed(2), 'g');
    
    dayPlan.meals.forEach((meal, i) => {
      console.log(`\nMeal ${i} (${meal.key}):`);
      console.log('  Total fiber:', meal.totalNutrition.fiber.toFixed(2), 'g');
      
      // Check vegetables and fruits
      const vegPortions = meal.portions.filter(p => {
        const food = FOODS_DATABASE.find(f => f.id === p.foodId);
        return food?.name.toLowerCase().includes('verdura') || 
               food?.name.toLowerCase().includes('verdure') ||
               food?.name.toLowerCase().includes('zucchina') ||
               food?.name.toLowerCase().includes('carota') ||
               food?.name.toLowerCase().includes('pomodoro') ||
               food?.name.toLowerCase().includes('spinaci');
      });
      
      const fruitPortions = meal.portions.filter(p => {
        const food = FOODS_DATABASE.find(f => f.id === p.foodId);
        return food?.name.toLowerCase().includes('arancia') ||
               food?.name.toLowerCase().includes('mela') ||
               food?.name.toLowerCase().includes('pera') ||
               food?.name.toLowerCase().includes('banana');
      });
      
      console.log('  Veg portions fiber:', vegPortions.reduce((sum, p) => sum + p.nutrition.fiber, 0).toFixed(2), 'g');
      console.log('  Fruit portions fiber:', fruitPortions.reduce((sum, p) => sum + p.nutrition.fiber, 0).toFixed(2), 'g');
      
      meal.portions.forEach(p => {
        const food = FOODS_DATABASE.find(f => f.id === p.foodId);
        console.log(`  - ${p.foodName}: ${p.grams}g, fiber=${p.nutrition.fiber.toFixed(2)}g`);
      });
    });
    
    console.log('\n=== SUMMARY ===');
    console.log('Max meal fiber:', Math.max(...dayPlan.meals.map(m => m.totalNutrition.fiber)));
    console.log('Fiber per meal should be <= 7.5g for IBS-D');
    
    expect(dayPlan).toBeDefined();
  });
});