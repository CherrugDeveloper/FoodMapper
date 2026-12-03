import { useState, useCallback, useEffect } from 'react';
import { FOODS_DATABASE } from '../utils/foodsData';
import type { AvoidedFood, SubstitutionOptions, SubstitutionCandidate, SubstitutionPreferences } from '../types/foodSubstitution';
import { getMealPool } from '../utils/mealGenerator';
import type { MealKey } from '../types/dietPlan';

const STORAGE_KEY = 'foodmapper_substitution_preferences';

/**
 * Hook per gestire le sostituzioni alimenti
 */
export function useFoodSubstitutions() {
  const [preferences, setPreferences] = useState<SubstitutionPreferences>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Deserializza le date
        parsed.avoidedFoods.forEach((af: AvoidedFood) => {
          af.createdAt = new Date(af.createdAt);
          if (af.expiresAt) {
            af.expiresAt = new Date(af.expiresAt);
          }
        });
        return parsed;
      }
    } catch {
      // JSON parse failed, use defaults
    }
    return {
      avoidedFoods: [],
      customSubstitutions: {},
      showSubstitutionSuggestions: true,
    };
  });

  // Persist preferences
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Storage failed silently
    }
  }, [preferences]);

  /**
   * Aggiunge un alimento alla lista dei da evitare
   */
  const addAvoidedFood = useCallback((food: AvoidedFood) => {
    setPreferences(prev => ({
      ...prev,
      avoidedFoods: [...prev.avoidedFoods, food],
    }));
  }, []);

  /**
   * Rimuove un alimento dalla lista dei da evitare
   */
  const removeAvoidedFood = useCallback((foodId: string, scope?: 'meal' | 'day' | 'all') => {
    setPreferences(prev => {
      let newAvoided = prev.avoidedFoods.filter(af => af.foodId !== foodId);
      
      // Se si specifica uno scope, rimuovi solo le regole con quell'ambito
      if (scope) {
        newAvoided = prev.avoidedFoods.filter(af => 
          af.foodId !== foodId || af.appliedTo !== scope
        );
      }
      
      return {
        ...prev,
        avoidedFoods: newAvoided,
        // Rimuovi anche sostituzioni personalizzate se presenti
        customSubstitutions: Object.fromEntries(
          Object.entries(prev.customSubstitutions).filter(([id]) => id !== foodId)
        ),
      };
    });
  }, []);

  /**
   * Imposta una sostituzione personalizzata
   */
  const setCustomSubstitution = useCallback((originalFoodId: string, substituteFoodId: string) => {
    setPreferences(prev => ({
      ...prev,
      customSubstitutions: {
        ...prev.customSubstitutions,
        [originalFoodId]: substituteFoodId,
      },
    }));
  }, []);

  /**
   * Rimuove una sostituzione personalizzata
   */
  const removeCustomSubstitution = useCallback((originalFoodId: string) => {
    setPreferences(prev => ({
      ...prev,
      customSubstitutions: Object.fromEntries(
        Object.entries(prev.customSubstitutions).filter(([id]) => id !== originalFoodId)
      ),
    }));
  }, []);

  /**
   * Verifica se un alimento è evitato in un contesto specifico
   */
  const isFoodAvoided = useCallback((
    foodId: string,
    context?: { mealKey?: MealKey; dayIndex?: number }
  ): boolean => {
    const now = new Date();
    
    return preferences.avoidedFoods.some(af => {
      if (af.foodId !== foodId) return false;
      
      // Controlla se è scaduta
      if (af.expiresAt && af.expiresAt < now) return false;
      
      // Se è temporanea, controlla se scade in futuro
      if (af.duration === 'temporary' && af.expiresAt && af.expiresAt < now) {
        return false;
      }
      
      // Controlla l'ambito
      if (af.appliedTo === 'all') return true;
      if (af.appliedTo === 'meal' && context?.mealKey) return true;
      if (af.appliedTo === 'day' && context?.dayIndex !== undefined) return true;
      
      return false;
    });
  }, [preferences.avoidedFoods]);

  /**
   * Trova i migliori sostituti per un alimento
   */
  const getSubstitutes = useCallback((
    originalFoodId: string,
    options: SubstitutionOptions
  ): SubstitutionCandidate[] => {
    const originalFood = FOODS_DATABASE.find(f => f.id === originalFoodId);
    if (!originalFood) return [];

    const { mealRole, phase: optionPhase, conditions: optionConditions, 
            userAllergens: optionAllergens, ibsType, usedFoodIds = new Set(),
            remainingNutrition = { calories: 200, protein: 10, carbs: 30, fat: 15, fiber: 3, sodium: 400 },
            mealKey = 'pranzo' } = options;

    // Controlla se c'è una sostituzione personalizzata
    const customSub = preferences.customSubstitutions[originalFoodId];
    if (customSub) {
      const subFood = FOODS_DATABASE.find(f => f.id === customSub);
      if (subFood) {
        return [{
          foodId: subFood.id,
          foodName: subFood.name,
          score: 100,
          macroScore: 95,
          fodmapScore: 100,
          costScore: 50,
          reason: 'Sostituzione personalizzata',
        }];
      }
    }

    // Trova pool di alimenti per il ruolo
    // eslint-disable-next-line no-useless-assignment
    let pool: string[] = [];
    try {
      pool = getMealPool(mealRole, mealKey, {
        phase: optionPhase,
        conditions: [
          ...(optionConditions || []),
          ...(optionAllergens || []).map(a => `allergy_${a}`)
        ],
        userAllergens: optionAllergens || [],
        ibsType
      });
    } catch {
      // Se getMealPool fallisce, usa pool vuoto
      pool = [];
    }

    // Filtra out alimenti evitati e usati
    const availableFoods = pool.filter(id => 
      !isFoodAvoided(id) && !usedFoodIds.has(id)
    );

    if (availableFoods.length === 0) return [];

    // Calcola lo score per ogni candidato
    const candidates: SubstitutionCandidate[] = availableFoods.map(foodId => {
      const food = FOODS_DATABASE.find(f => f.id === foodId);
      if (!food || !food.nutrition) {
        return {
          foodId,
          foodName: FOODS_DATABASE.find(f => f.id === foodId)?.name || '',
          score: 0,
          macroScore: 0,
          fodmapScore: 0,
          costScore: 50,
          reason: 'Alimento non trovato',
        };
      }

      // Calcola macro score
      const proteinDiff = Math.abs((food.nutrition.protein || 0) - (remainingNutrition.protein || 0));
      const carbsDiff = Math.abs((food.nutrition.carbs || 0) - (remainingNutrition.carbs || 0));
      const fatDiff = Math.abs((food.nutrition.fat || 0) - (remainingNutrition.fat || 0));
      
      const macroScore = 100 - Math.min(100, (proteinDiff + carbsDiff + fatDiff) / 3);
      
      // Calcola FODMAP score
      let fodmapScore = 100;
      if (optionPhase === 'phase1' && food.fodmapLevel !== 'low') {
        fodmapScore = 0;
      } else if (optionPhase === 'phase0' && food.fodmapLevel === 'high') {
        fodmapScore = 50;
      } else if (food.fodmapLevel === 'medium') {
        fodmapScore = 75;
      }

      // Calcola cost score (0 = low cost = best, 100 = high cost = worst)
      const costScore = food.costCategory === 'low' ? 25 : 
                        food.costCategory === 'medium' ? 50 : 100;

      // Score totale ponderato
      const totalScore = (macroScore * 0.5) + (fodmapScore * 0.3) + ((100 - costScore) * 0.2);

      // Genera ragione
      // eslint-disable-next-line no-useless-assignment
      let reason = '';
      if (fodmapScore < 100) {
        reason = food.fodmapLevel === 'low' ? 'Basso FODMAP' :
                 food.fodmapLevel === 'medium' ? 'FODMAP medio' : 'Alto FODMAP';
      } else if (food.costCategory === 'low') {
        reason = 'Economico';
      } else {
        reason = 'Adatto';
      }

      return {
        foodId: food.id,
        foodName: food.name,
        score: Math.round(totalScore),
        macroScore: Math.round(macroScore),
        fodmapScore,
        costScore,
        reason,
      };
    });

    // Ordina per score decrescente
    return candidates.sort((a, b) => b.score - a.score);
  }, [preferences.customSubstitutions, isFoodAvoided]);

  /**
   * Aggiorna le preferenze di sostituzione
   */
  const updatePreferences = useCallback((updates: Partial<SubstitutionPreferences>) => {
    setPreferences(prev => ({ ...prev, ...updates }));
  }, []);

  /**
   * Reset delle sostituzioni
   */
  const resetSubstitutions = useCallback(() => {
    setPreferences({
      avoidedFoods: [],
      customSubstitutions: {},
      showSubstitutionSuggestions: true,
    });
  }, []);

  return {
    preferences,
    avoidedFoods: preferences.avoidedFoods,
    customSubstitutions: preferences.customSubstitutions,
    addAvoidedFood,
    removeAvoidedFood,
    setCustomSubstitution,
    removeCustomSubstitution,
    isFoodAvoided,
    getSubstitutes,
    updatePreferences,
    resetSubstitutions,
  };
}