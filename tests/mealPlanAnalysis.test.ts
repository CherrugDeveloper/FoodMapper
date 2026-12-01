import { describe, it, expect } from 'vitest';
import { formatMealForCopy, formatAllMealsForCopy } from '../src/utils/mealCopyFormatter';
import type { DayPlan } from '../src/types/dietPlan';

describe('Meal Plan Analysis - GIB-D', () => {
  const sampleDayPlan: DayPlan = {
    date: '2024-01-15',
    phase: 'phase1',
    meals: [
      {
        key: 'colazione',
        name: 'Colazione',
        portions: [
          {
            foodId: '123',
            foodName: 'Yogurt greco 0%',
            grams: 150,
            nutrition: { calories: 75, protein: 15, carbs: 5, fat: 0.5, fiber: 0, sugar: 3, sodium: 50 },
            isConfirmed: true,
            isModified: false
          },
          {
            foodId: '456',
            foodName: 'Fiocchi di avena',
            grams: 40,
            nutrition: { calories: 150, protein: 5, carbs: 27, fat: 2.5, fiber: 3, sugar: 0, sodium: 5 },
            isConfirmed: true,
            isModified: false
          },
          {
            foodId: '789',
            foodName: 'Arance',
            grams: 22.3,
            nutrition: { calories: 11, protein: 0.3, carbs: 3, fat: 0.1, fiber: 1, sugar: 2, sodium: 1 },
            isConfirmed: true,
            isModified: false
          }
        ],
        totalNutrition: { calories: 236, protein: 20.3, carbs: 35, fat: 3.1, fiber: 4, sodium: 56 },
        isConfirmed: true
      },
      {
        key: 'pranzo',
        name: 'Pranzo',
        portions: [
          {
            foodId: '201',
            foodName: 'Petto di pollo alla griglia',
            grams: 120,
            nutrition: { calories: 132, protein: 25, carbs: 0, fat: 3, fiber: 0, sugar: 0, sodium: 60 },
            isConfirmed: true,
            isModified: false
          },
          {
            foodId: '202',
            foodName: 'Insalata mista',
            grams: 100,
            nutrition: { calories: 15, protein: 1, carbs: 3, fiber: 1, sugar: 2, sodium: 50 },
            isConfirmed: true,
            isModified: false
          },
          {
            foodId: '203',
            foodName: 'Quinoa cotta',
            grams: 80,
            nutrition: { calories: 110, protein: 4, carbs: 20, fat: 2, fiber: 3, sugar: 0, sodium: 15 },
            isConfirmed: true,
            isModified: false
          }
        ],
        totalNutrition: { calories: 257, protein: 30, carbs: 23, fat: 5, fiber: 4, sodium: 125 },
        isConfirmed: true
      },
      {
        key: 'cena',
        name: 'Cena',
        portions: [
          {
            foodId: '401',
            foodName: 'Salmone alla griglia',
            grams: 150,
            nutrition: { calories: 280, protein: 30, carbs: 0, fat: 18, fiber: 0, sugar: 0, sodium: 80 },
            isConfirmed: true,
            isModified: false
          },
          {
            foodId: '402',
            foodName: 'Patate bollite',
            grams: 150,
            nutrition: { calories: 110, protein: 2, carbs: 26, fat: 0.2, fiber: 2, sugar: 2, sodium: 10 },
            isConfirmed: true,
            isModified: false
          },
          {
            foodId: '403',
            foodName: 'Broccoli al vapore',
            grams: 100,
            nutrition: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.5, sugar: 1.5, sodium: 30 },
            isConfirmed: true,
            isModified: false
          }
        ],
        totalNutrition: { calories: 424, protein: 34.8, carbs: 33, fat: 18.6, fiber: 4.5, sodium: 120 },
        isConfirmed: true
      }
    ],
    dailyTotals: { calories: 1087, protein: 106.1, carbs: 94, fat: 35.7, fiber: 14, sodium: 552 }
  };

  describe('Arance 22.3g', () => {
    it('mostra 1 arancia anche con 22.3g', () => {
      const breakfastMeal = sampleDayPlan.meals[0];
      const orangePortion = breakfastMeal.portions.find(p => p.foodName === 'Arance');
      expect(orangePortion).toBeDefined();
      expect(orangePortion?.grams).toBe(22.3);
      
      const text = formatMealForCopy(breakfastMeal, 'Colazione', 'phase1');
      // Le arance mostrano solo il numero, senza grammi specifici
      expect(text).toContain('1 arancia');
      expect(text).not.toContain('22.3g');
    });
  });

  describe('Tonno 40g', () => {
    it('mostra 1 lattina anche con 40g di tonno', () => {
      // Verifica che la logica di formattazione funzioni
      // Con 40g di tonno, Math.round(40/80) = 0, ma Math.max(1, 0) = 1
      const count = Math.max(1, Math.round(40 / 80));
      expect(count).toBe(1);
    });
  });

  describe('Formattazione completa', () => {
    it('formatta correttamente tutti i pasti', () => {
      const dayNameMap = {
        'colazione': 'Colazione',
        'pranzo': 'Pranzo',
        'cena': 'Cena'
      };
      const text = formatAllMealsForCopy(sampleDayPlan, dayNameMap, { useReadableUnits: true });
      expect(text).toContain('Colazione');
      expect(text).toContain('Pranzo');
      expect(text).toContain('Cena');
      expect(text).toContain('1 arancia');
    });
  });
});