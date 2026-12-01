import { describe, it, expect } from 'vitest';
import { formatMealForCopy, getUnitDisplay } from '../src/utils/mealCopyFormatter';
import type { MealPortion, GeneratedMeal } from '../src/types/dietPlan';

/**
 * Helper per costruire una MealPortion di test con valori di default sensati.
 */
const makePortion = (overrides: Partial<MealPortion> & { foodName: string; grams: number }): MealPortion => ({
  foodId: '0',
  foodName: overrides.foodName,
  grams: overrides.grams,
  nutrition: {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0,
  },
  isConfirmed: false,
  isModified: false,
  ...overrides,
});

/**
 * Helper per costruire un GeneratedMeal di test a partire da un array di porzioni.
 */
const makeMeal = (portions: MealPortion[]): GeneratedMeal => ({
  name: 'Pasto',
  key: 'pranzo',
  portions,
  totalNutrition: {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0,
  },
  isConfirmed: false,
});

describe('Meal display formatting fixes', () => {
  describe('Patata: peso atteso reale (da ~Xg)', () => {
    it('mostra il peso reale della porzione, non un valore hardcoded', () => {
      const meal = makeMeal([makePortion({ foodName: 'Patate', grams: 180 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('1 patata (da ~180g)');
    });

    it('usa il peso effettivo quando la porzione è diversa da 180g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Patate', grams: 360 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('2 patate (da ~360g)');
    });
  });

  describe('Arancia: numero intero con peso atteso reale (da ~Xg)', () => {
    it('mostra "1 arancia (da ~150g)" con peso atteso reale', () => {
      const meal = makeMeal([makePortion({ foodName: 'Arance', grams: 150 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('1 arancia (da ~150g)');
    });

    it('mostra 1 arancia anche con quantità < 150g (es. 22.3g)', () => {
      const meal = makeMeal([makePortion({ foodName: 'Arance', grams: 22.3 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      // Verifica che venga mostrata l'unità "1 arancia" con peso atteso reale
      expect(text).toContain('1 arancia (da ~150g)');
      expect(text).not.toContain('22.3g');
    });

    it('mostra 2 arance con peso totale per 300g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Arance', grams: 300 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('2 arance (da ~300g ciascuna)');
    });

    it('mostra peso atteso reale anche con quantità non multiplo', () => {
      const meal = makeMeal([makePortion({ foodName: 'Arance', grams: 400 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('3 arance (da ~450g ciascuna)');
    });
  });

  describe('Pesche: numero intero con peso atteso reale (da ~Xg)', () => {
    it('mostra "1 pesca (da ~150g)" con peso atteso reale', () => {
      const meal = makeMeal([makePortion({ foodName: 'Pesche', grams: 150 })]);
      const text = formatMealForCopy(meal, 'Spuntino');
      expect(text).toContain('1 pesca (da ~150g)');
    });

    it('mostra 1 pesca anche con quantità < 150g (es. 45g)', () => {
      const meal = makeMeal([makePortion({ foodName: 'Pesche', grams: 45 })]);
      const text = formatMealForCopy(meal, 'Spuntino');
      expect(text).toContain('1 pesca (da ~150g)');
      expect(text).not.toContain('45g');
    });

    it('mostra 2 pesche con peso totale per 300g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Pesche', grams: 300 })]);
      const text = formatMealForCopy(meal, 'Spuntino');
      expect(text).toContain('2 pesche (da ~300g ciascuna)');
    });

    it('mostra peso atteso reale anche con quantità non multiplo', () => {
      const meal = makeMeal([makePortion({ foodName: 'Pesche', grams: 200 })]);
      const text = formatMealForCopy(meal, 'Spuntino');
      // 200g rounds to 1 pesca at 150g
      expect(text).toContain('1 pesca (da ~150g)');
    });
  });

  describe('Peperoni: numero intero + peso atteso', () => {
    it('mostra il numero di peperoni invece dei grammi', () => {
      const meal = makeMeal([makePortion({ foodName: 'Peperoni rossi', grams: 150 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('1 peperone (da ~150g)');
    });

    it('mostra più peperoni per porzioni grandi', () => {
      const meal = makeMeal([makePortion({ foodName: 'Peperoni', grams: 300 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('2 peperoni (da ~300g)');
    });
  });

  describe('Melanzane: numero intero + peso atteso', () => {
    it('mostra il numero di melanzane invece dei grammi', () => {
      const meal = makeMeal([makePortion({ foodName: 'Melanzane', grams: 200 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('1 melanzana (da ~200g)');
    });
  });

  describe('Cioccolato: quadretti invece di grammi', () => {
    it('mostra i quadretti per il cioccolato fondente', () => {
      const meal = makeMeal([makePortion({ foodName: 'Cioccolato fondente', grams: 20 })]);
      const text = formatMealForCopy(meal, 'Spuntino');
      expect(text).toContain('2 quadretti (da ~20g)');
    });

    it('mostra 1 quadretto per 10g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Cioccolato fondente', grams: 10 })]);
      const text = formatMealForCopy(meal, 'Spuntino');
      expect(text).toContain('1 quadretto (da ~10g)');
    });
  });

  describe('Petto di pollo: no precisione al grammo', () => {
    it('arrotonda a multipli di 10g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Petto di pollo', grams: 241 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('~240g');
      expect(text).not.toContain('241g');
    });

    it('arrotonda correttamente 247g a 250g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Petto di pollo', grams: 247 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('~250g');
    });
  });

  describe('Porzioni con quantità nulla', () => {
    it('non mostra porzioni con grams=0 e unitValue=0', () => {
      const meal = makeMeal([
        makePortion({ foodName: 'Semi di Chia', grams: 0, unit: 'cucchiai', unitValue: 0 }),
        makePortion({ foodName: 'Riso', grams: 80 }),
      ]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).not.toContain('Semi di Chia');
      expect(text).toContain('Riso');
    });

    it('non mostra porzioni con grams=0 senza unitValue', () => {
      const meal = makeMeal([
        makePortion({ foodName: 'Semi di Chia', grams: 0 }),
        makePortion({ foodName: 'Riso', grams: 80 }),
      ]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).not.toContain('Semi di Chia');
    });
  });

  describe('Tonno in lattite: conversione da grammi a lattite', () => {
    it('mostra 1 lattina per 80g (valore medio comune)', () => {
      const portion = makePortion({ foodName: 'Tonno in scatola', grams: 80 });
      expect(getUnitDisplay(portion)).toBe('1 lattina');
    });

    it('mostra 1 lattina anche con quantità < 80g (es. 40g)', () => {
      const portion = makePortion({ foodName: 'Tonno in scatola', grams: 40 });
      expect(getUnitDisplay(portion)).toBe('1 lattina');
    });

    it('mostra 2 lattite per 160g', () => {
      const portion = makePortion({ foodName: 'Tonno in scatola', grams: 160 });
      expect(getUnitDisplay(portion)).toBe('2 lattite');
    });

    it('esclude il salmone dal formatting lattite', () => {
      const portion = makePortion({ foodName: 'Tonno salmone', grams: 80 });
      expect(getUnitDisplay(portion)).toBe('80g');
    });
  });

  describe('Tonno: visualizzazione piano con peso lattina', () => {
    it('mostra 1 lattina con peso reale della lattina (~80g)', () => {
      const meal = makeMeal([makePortion({ foodName: 'Tonno in scatola', grams: 80 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('1 lattina (~80g)');
    });

    it('mostra 1 lattina con peso reale anche con quantità < 80g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Tonno in scatola', grams: 40 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      // 40g arrotonda a 1 lattina, peso totale = 80g
      expect(text).toContain('1 lattina (~80g)');
    });
  });

  describe('Tofu: peso del panetto', () => {
    it('mostra 1 panetto per 150g', () => {
      const portion = makePortion({ foodName: 'Tofu', grams: 150 });
      expect(getUnitDisplay(portion)).toBe('1 panetto');
    });

    it('mostra 1 panetto anche con quantità < 150g', () => {
      const portion = makePortion({ foodName: 'Tofu', grams: 100 });
      expect(getUnitDisplay(portion)).toBe('1 panetto');
    });
  });

  describe('Zucchina: peso atteso reale (da ~Xg)', () => {
    it('mostra 1 zucchina con peso atteso reale', () => {
      const meal = makeMeal([makePortion({ foodName: 'Zucchine', grams: 150 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('1 zucchina (da ~150g)');
    });

    it('mostra 2 zucchine per 300g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Zucchine', grams: 300 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('2 zucchine (da ~300g)');
    });

    it('mostra peso atteso reale anche con quantità < 150g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Zucchine', grams: 85 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('1 zucchina (da ~150g)');
    });
  });

  describe('Gallette di riso: peso singole gallette', () => {
    it('mostra il numero di gallette con peso atteso', () => {
      const meal = makeMeal([makePortion({ foodName: 'Gallette di riso', grams: 20 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('2 gallette (da ~20g)');
    });

    it('mostra 1 gallette per 10g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Gallette di riso', grams: 10 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('1 gallette (da ~10g)');
    });

    it('mostra peso atteso reale anche con quantità non multiplo', () => {
      const meal = makeMeal([makePortion({ foodName: 'Gallette di riso', grams: 25 })]);
      const text = formatMealForCopy(meal, 'Pranzo');
      expect(text).toContain('3 gallette (da ~30g)');
    });
  });

  describe('Avena in fiocchi: arrotondamento a multipli di 5g', () => {
    it('arrotonda a multipli di 5g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Avena in fiocchi', grams: 43.13 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('45g'); // 43.13 arrotonda a 45 (multiplo di 5)
      expect(text).not.toContain('43g');
      expect(text).not.toContain('43.13g');
    });

    it('arrotonda correttamente 87.9g a 90g', () => {
      const meal = makeMeal([makePortion({ foodName: 'Avena in fiocchi', grams: 87.9 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('90g');
    });

    it('arrotonda 40g a 40g (già multiplo di 5)', () => {
      const meal = makeMeal([makePortion({ foodName: 'Avena in fiocchi', grams: 40 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('40g');
    });
  });

  describe('Avena plain oatmeal: arrotondamento a multipli di 5g', () => {
    it('arrotonda a multipli di 5g anche per avena plain', () => {
      const meal = makeMeal([makePortion({ foodName: 'Avena', grams: 43.13 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('45g'); // 43.13 arrotonda a 45 (multiplo di 5)
      expect(text).not.toContain('43g');
      expect(text).not.toContain('43.13g');
    });

    it('arrotonda 37g a 35g (multiplo di 5 più vicino)', () => {
      const meal = makeMeal([makePortion({ foodName: 'Avena', grams: 37 })]);
      const text = formatMealForCopy(meal, 'Colazione');
      expect(text).toContain('35g'); // 37 arrotonda a 35
    });
  });

  describe('getUnitDisplay per MealCard', () => {
    it('mostra quadretti per il cioccolato', () => {
      const portion = makePortion({ foodName: 'Cioccolato fondente', grams: 20 });
      expect(getUnitDisplay(portion)).toBe('2 quadretti');
    });

    it('mostra melanzane intere', () => {
      const portion = makePortion({ foodName: 'Melanzane', grams: 200 });
      expect(getUnitDisplay(portion)).toBe('1 melanzana');
    });

    it('arrotonda il petto di pollo a 10g', () => {
      const portion = makePortion({ foodName: 'Petto di pollo', grams: 241 });
      expect(getUnitDisplay(portion)).toBe('240g');
    });
  });
});