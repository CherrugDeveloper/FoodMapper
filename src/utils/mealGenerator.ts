import { FOODS_DATABASE } from './foodsData';
import type { FoodItem, FoodNutrition, CostCategory } from './foodsData';
import type { NutritionalResults, UserData } from './nutritionEngine';
import type { DietPhase, MealKey, DateKey, MealPortion, GeneratedMeal, DayPlan, Recipe } from '../types/dietPlan';
import type { AvoidedFood } from '../types/foodSubstitution';
import { cleanFoodName } from './mealCopyFormatter';

/**
 * Unit types for food display - whole units instead of grams where appropriate
 */
export type FoodUnit = 'g' | 'uova' | 'vasetti' | 'quadrati' | 'cucchiai' | 'cucchiaini' | 'fette' | 'pz' | 'noci' | 'patate' | 'banane' | 'lamponi' | 'tofu' | 'tempeh';

/**
 * Ordina le porzioni secondo la struttura del pasto italiano.
 * L'ordine è: Primo (carboidrati), Secondo (proteine), Contorno (verdure),
 * Panificati, Frutta secca, Dessert (frutta).
 */
export const sortPortionsByItalianMealStructure = (portions: MealPortion[]): MealPortion[] => {
  const orderMap: Record<string, number> = {
    // 1. Primo (carboidrati principali)
    'riso': 1, 'pasta': 1, 'cereali': 1, 'grano': 1, 'avena': 1, 'quinoa': 1, 'farro': 1, 'mais': 1, 'polenta': 1,
    // 2. Secondo (proteine)
    'carne': 2, 'pesce': 2, 'pollo': 2, 'uova': 2, 'legumi': 2, 'tofu': 2, 'tempeh': 2, 'yogurt': 2, 'ricotta': 2, 'parmigiano': 2,
    // 3. Contorno (verdure)
    'verdura': 3, 'insalata': 3, 'verdure': 3, 'zucchine': 3, 'melanzane': 3, 'spinaci': 3, 'broccoli': 3, 'cavolfiore': 3, 'finocchi': 3, 'carote': 3, 'peperoni': 3, 'pomodori': 3, 'rucola': 3,
    // 4. Pane
    'pane': 4, 'fette': 4, 'grissini': 4, 'crackers': 4,
    // 5. Frutta
    'frutta': 5, 'frutti': 5, 'mela': 5, 'pera': 5, 'banana': 5, 'arancia': 5, 'kiwi': 5, 'fragole': 5, 'mirtilli': 5, 'melone': 5, 'anguria': 5, 'pesche': 5, 'albicocche': 5, 'ciliegie': 5, 'uva': 5,
    // 6. Dolce
    'cioccolato': 6, 'dolce': 6, 'torta': 6, 'gelato': 6,
    // 7. Frutta secca
    'noci': 7, 'mandorle': 7, 'nocciole': 7, 'anacardi': 7, 'pistacchi': 7, 'pinoli': 7,
    // 8. Semi
    'semi': 8, 'chia': 8, 'zucca': 8, 'lino': 8,
    // 9. Olio
    'olio': 9,
    // 10. Eventuale sale
    'sale': 10
  };
  
  return portions.sort((a, b) => {
    const aCategory = a.foodName.toLowerCase();
    const bCategory = b.foodName.toLowerCase();
    
    let aOrder = 99;
    let bOrder = 99;
    
    // Cerca l'ordine per categoria per entrambi gli alimenti
    // IMPORTANTE: usare il PRIMO match per evitare conflitti con sottocategorie
    // (es. "Pasta al pomodoro" contiene sia 'pasta' che 'pomodoro' - deve usare 'pasta')
    for (const [category, order] of Object.entries(orderMap)) {
      if (aCategory.includes(category)) {
        aOrder = order;
        break;
      }
    }
    for (const [category, order] of Object.entries(orderMap)) {
      if (bCategory.includes(category)) {
        bOrder = order;
        break;
      }
    }
    
    return aOrder - bOrder;
  });
};

/**
 * Esplicit meal keys arrays for each meal count (1-7)
 * Ensures correct meal ordering, especially for 5 meals (ends with dinner, not generic snack)
 */
const MEAL_KEYS_BY_COUNT: Record<number, MealKey[]> = {
  1: ['cena'],
  2: ['colazione', 'cena'],
  3: ['colazione', 'pranzo', 'cena'],
  4: ['colazione', 'spuntinoMattina', 'pranzo', 'cena'],
  5: ['colazione', 'spuntinoMattina', 'pranzo', 'spuntinoPomeriggio', 'cena'],
  6: ['colazione', 'spuntinoMattina', 'pranzo', 'spuntinoPomeriggio', 'spuntinoSera', 'cena'],
  7: ['colazione', 'spuntinoMattina', 'pranzo', 'spuntinoPomeriggio', 'spuntino', 'spuntinoSera', 'cena']
};

/**
 * Caloric distribution for different meal counts
 * Values represent the percentage of daily calories for each meal position
 */
const MEAL_KCAL_SHARES: Record<number, number[]> = {
  1: [1.0], // Only dinner-style large meal
  2: [0.35, 0.65], // Breakfast + Dinner
  3: [0.30, 0.40, 0.30], // Breakfast + Lunch + Dinner (Italian style)
  4: [0.25, 0.10, 0.35, 0.30], // Breakfast + Morning Snack + Lunch + Dinner
  5: [0.20, 0.08, 0.30, 0.07, 0.35], // Breakfast + Morning Snack + Lunch + Afternoon Snack + Dinner
  6: [0.18, 0.07, 0.28, 0.06, 0.25, 0.16], // With evening snack
  7: [0.15, 0.06, 0.25, 0.05, 0.20, 0.15, 0.14] // Full day with all snacks
};

/**
 * Protein distribution for different meal counts
 */
const MEAL_PROTEIN_SHARES: Record<number, number[]> = {
  1: [1.0],
  2: [0.30, 0.70],
  3: [0.25, 0.40, 0.35],
  4: [0.20, 0.10, 0.35, 0.35],
  5: [0.20, 0.08, 0.28, 0.07, 0.37],
  6: [0.15, 0.06, 0.28, 0.04, 0.30, 0.17],
  7: [0.12, 0.05, 0.25, 0.04, 0.20, 0.15, 0.19]
};

/**
 * Slot roles for each meal position
 */
type SlotRole = 'carb' | 'protein' | 'fat' | 'veg' | 'fruit';

/**
 * Current month for seasonal prioritization
 */
const currentMonth = new Date().getMonth() + 1; // 1-12

/**
 * Opzioni per il controllo delle sostituzioni alimenti
 */
export interface SubstitutionCheckOptions {
  /** Lista di alimenti da evitare */
  avoidedFoods?: AvoidedFood[];
  /** Food ID già usati nel giorno */
  usedFoodIds?: Set<string>;
}

/**
 * Verifica se un alimento è evitato in base alla lista delle preferenze
 * @param foodId - ID dell'alimento da verificare
 * @param options - Opzioni di controllo (avoidedFoods, usedFoodIds)
 * @param currentDayIndex - Giorno corrente per il filtro "day"
 * @param currentMealKey - Chiave del pasto corrente per il filtro "meal"
 * @returns true se l'alimento è evitato
 */
export const isFoodAvoided = (
  foodId: string,
  options?: SubstitutionCheckOptions,
  currentDayIndex?: number,
  currentMealKey?: MealKey
): boolean => {
  if (!options?.avoidedFoods || options.avoidedFoods.length === 0) {
    return false;
  }

  const now = new Date();

  return options.avoidedFoods.some(af => {
    if (af.foodId !== foodId) return false;

    // Controlla se è scaduta
    if (af.expiresAt && af.expiresAt < now) return false;

    // Controlla l'ambito
    if (af.appliedTo === 'all') return true;
    if (af.appliedTo === 'meal' && currentMealKey) return true;
    if (af.appliedTo === 'day' && currentDayIndex !== undefined) return true;

    return false;
  });
};

/**
 * Trova il miglior sostituto per un alimento evitato
 * @param originalFoodId - ID dell'alimento originale
 * @param role - Ruolo del pasto (carb, protein, fat, veg, fruit)
 * @param mealKey - Chiave del pasto corrente
 * @param options - Opzioni per il filtro FODMAP
 * @param usedFoodIds - Food ID già usati nel giorno
 * @param avoidedFoods - Lista di alimenti evitati
 * @returns FoodItem del miglior sostituto o undefined
 */
export const findBestSubstitute = (
  originalFoodId: string,
  role: SlotRole,
  mealKey: MealKey,
  options: {
    phase: DietPhase;
    conditions?: string[];
    userAllergens?: string[];
    ibsType?: 'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none';
  },
  usedFoodIds: Set<string>,
  avoidedFoods: AvoidedFood[]
): FoodItem | null => {
  const originalFood = FOODS_DATABASE.find(f => f.id === originalFoodId);
  if (!originalFood) return null;

  // Trova il pool con FODMAP filtering
  const pool = getMealPool(role, mealKey, {
    phase: options.phase,
    conditions: options.conditions,
    userAllergens: options.userAllergens,
    ibsType: options.ibsType
  });

  // Filtra alimenti non evitati e non usati
  const availableFoods = pool.filter(foodId => {
    if (usedFoodIds.has(foodId)) return false;
    return !isFoodAvoided(foodId, { avoidedFoods }, undefined, mealKey);
  });

  if (availableFoods.length === 0) return null;

  // Calcola lo score per ogni candidato e scegli il migliore
  const candidates = availableFoods.map(foodId => {
    const food = FOODS_DATABASE.find(f => f.id === foodId);
    if (!food) return { foodId, score: 0 };

    // Score basato su macro similarity
    const proteinDiff = Math.abs((food.nutrition.protein || 0) - (originalFood.nutrition.protein || 0));
    const carbsDiff = Math.abs((food.nutrition.carbs || 0) - (originalFood.nutrition.carbs || 0));
    const fatDiff = Math.abs((food.nutrition.fat || 0) - (originalFood.nutrition.fat || 0));

    const macroScore = 100 - Math.min(100, (proteinDiff + carbsDiff + fatDiff) / 3);

    // FODMAP score
    let fodmapScore = 100;
    if (options.phase === 'phase1' && food.fodmapLevel !== 'low') {
      fodmapScore = 0;
    } else if (food.fodmapLevel === 'medium') {
      fodmapScore = 75;
    }

    // Cost score (0 = low cost = best)
    const costScore = food.costCategory === 'low' ? 25 :
                      food.costCategory === 'medium' ? 50 : 100;

    // Total score
    const totalScore = (macroScore * 0.5) + (fodmapScore * 0.3) + ((100 - costScore) * 0.2);

    return { foodId, food, score: totalScore };
  });

  // Ordina per score decrescente e restituisci il migliore
  const best = candidates
    .filter(c => c.food)
    .sort((a, b) => b.score - a.score)[0];

  return best?.food ?? null;
};

/**
 * Checks if a food is in season based on its months field
 * Foods without months field are considered year-round available
 */
const isFoodInSeason = (food: FoodItem): boolean => {
  if (!food.months || food.months.length === 0) return true;
  return food.months.includes(currentMonth);
};

/**
 * Sorts a pool of food IDs by:
 * 1. Low cost first (low < medium < high)
 * 2. In-season items second
 * 3. Deterministic fallback by ID for reproducibility
 */
const sortByCostAndSeasonal = (ids: string[]): string[] => {
  return [...ids].sort((a, b) => {
    const foodA = FOODS_DATABASE.find(f => f.id === a);
    const foodB = FOODS_DATABASE.find(f => f.id === b);
    
    if (!foodA || !foodB) return 0;
    
    const costA = foodA.costCategory ?? 'medium';
    const costB = foodB.costCategory ?? 'medium';
    
    const costOrder: Record<CostCategory, number> = { 'low': 0, 'medium': 1, 'high': 2 };
    const costDiff = costOrder[costA] - costOrder[costB];
    if (costDiff !== 0) return costDiff;
    
    const seasonA = isFoodInSeason(foodA) ? 0 : 1;
    const seasonB = isFoodInSeason(foodB) ? 0 : 1;
    if (seasonA !== seasonB) return seasonA - seasonB;
    
    return a.localeCompare(b);
  });
};

/**
 * Tariffe giornaliere di grassi per pasto (15-25g)
 * Basate su obiettivo 20-30% delle calorie giornaliere da grassi
 */
export const FAT_TARGET_MIN = 15;  // g per pasto
export const FAT_TARGET_MAX = 25;  // g per pasto
export const FAT_TARGET_MEDIAN = 20; // g per pasto

/**
 * IBS-D: Limite fibra per-pasto
 * Per evitare distensione e sintomi, limitare a 7g per pasto
 * Corrisponde a ~1g di fibra per 100g di verdura medie
 */
export const IBS_D_FIBER_PER_MEAL_MAX = 7.5;

/**
 * Soglia giornaliera di sodio consigliata (OMS)
 * Valuta 2000mg/giorno per adulti sani e per ogni sottotipo di IBS
 * Corrisponde a ~5g di sale da cucina (1 cucchiaino raso)
 */
export const SODIUM_DAILY_TARGET = 2000; // mg/giorno - soglia OMS per adulti

/**
 * Food Dose Limits - Limiti massimi e minimi per alimenti specifici
 * Basati su linee guida nutrizionali RDA/OMS e praticità culinaria italiana
 */

/**
 * Interfaccia per i limiti di dosaggio di un alimento
 * - min: Quantità minima consentita (g) - per evitare porzioni irrilevanti
 * - max: Quantità massima consentita (g) - per porzioni sane
 */
export interface FoodDoseLimit {
  min: number;
  max: number;
}

/**
 * Mappa dei limiti per dosaggio di alimenti specifici
 * Chiave: ID alimento
 * Valore: Oggetto con min (grammi minimi) e max (grammi massimi)
 */
export const FOOD_DOSE_LIMITS: Record<string, FoodDoseLimit> = {
  // ============================================
  // PROTEINE - Secondi piatti / Colazioni proteiche
  // ============================================
  '33': { min: 120, max: 400 },  // Petto di Pollo: 120-400g (medio 200-250g)
  '100': { min: 80, max: 300 },  // Petto di Tacchino: 80-300g
  '34': { min: 100, max: 250 },  // Salmone: 100-250g (omega-3)
  '35': { min: 125, max: 150 },  // Tofu: 125-150g (unità scatola)
  '36': { min: 80, max: 200 },   // Yogurt greco: 80-200g (1-2 vasetti)
  '38': { min: 10, max: 30 },    // Mandorle: 10-30g (10-30 pezzi)
  '57': { min: 80, max: 200 },   // Tempeh: 80-200g
  '13': { min: 100, max: 250 },  // Uova: 2-3 uova = 100-150g, max 250g giornaliero

  // ============================================
  // CARBROIDRATI - Primi piatti / Colazioni
  // ============================================
  '2': { min: 150, max: 320 },   // Riso Bianco: 150-320g (riso soffiato incluso)
  '3': { min: 40, max: 80 },     // Avena: 40-80g (porzione per colazione)
  '94': { min: 150, max: 320 },  // Riso Integrale: 150-320g
  '147': { min: 150, max: 320 }, // Riso soffiato: 150-320g
  '65': { min: 150, max: 300 },  // Acqua: 150-300ml (per porridge)
  '96': { min: 100, max: 250 },  // Pane senza glutine: 100-250g

  // ============================================
  // VERDURE - Contorni / Insalate
  // ============================================
  '5': { min: 80, max: 300 },    // Zucchine: 80-300g
  '6': { min: 80, max: 250 },    // Carote: 80-250g
  '7': { min: 80, max: 250 },    // Patate: 80-250g
  '19': { min: 50, max: 150 },   // Spinaci: 50-150g
  '21': { min: 50, max: 200 },   // Peperoni: 50-200g
  '22': { min: 100, max: 200 },  // Pomodori: 100-200g
  '24': { min: 150, max: 400 },  // Patate: 150-400g (per cena)
  '25': { min: 80, max: 400 },   // Zucca butternut: 80-400g
  '26': { min: 80, max: 250 },   // Melanzane: 80-250g
  '50': { min: 20, max: 50 },    // Rucola: 20-50g (per insalata)
  '47': { min: 100, max: 250 },  // Broccoli: 100-250g

  // ============================================
  // FRUTTA - Dolci/Frutta fresca
  // ============================================
  '27': { min: 80, max: 200 },   // Arance: 80-200g (1-2 spicchi)
  '28': { min: 80, max: 150 },   // Kiwi: 80-150g (1-2 pezzi)
  '29': { min: 100, max: 200 },  // Banane: 100-200g (1-2 pezzi)
  '30': { min: 80, max: 150 },   // Melone cantalupo: 80-150g
  '31': { min: 100, max: 200 },  // Ananas: 100-200g
  '32': { min: 80, max: 150 },   // Ciliegie: 80-150g
  '52': { min: 100, max: 200 },  // Papaia: 100-200g
  '53': { min: 80, max: 150 },   // Lamponi: 80-150g
  '54': { min: 40, max: 100 },   // Prugne secche: 40-100g
  '55': { min: 80, max: 150 },   // Uva: 80-150g

  // ============================================
  // GRASSI - Condimenti/olive/noci
  // ============================================
  '37': { min: 5, max: 30 },     // Olio EVO: 5-30g (1-3 cucchiai)
  '39': { min: 5, max: 25 },     // Semi di chia: 5-25g (1-2 cucchiai)
  '40': { min: 5, max: 20 },     // Semi di zucca: 5-20g
  '41': { min: 5, max: 25 },     // Cioccolato: 5-25g (1-3 quadrati)
  '68': { min: 10, max: 40 },    // Noci: 10-40g (2-8 pezzi)
  '72': { min: 5, max: 20 },     // Olive: 5-20g (2-6 pezzi)
  '73': { min: 5, max: 20 },     // Pinoli: 5-20g (1-2 cucchiai)

  // ============================================
  // FORMAGGI / PROTEINE DERIVATE
  // ============================================
  '92': { min: 80, max: 200 },   // Ricotta: 80-200g (1-2 vasetti)

  // ============================================
  // ALOI - Condimenti spezie
  // ============================================
  '12': { min: 5, max: 40 },     // Parmigiano: 5-40g (fettine o grattugiato)

  // ============================================
  // LATTE E DERIVATI PROTEICI
  // ============================================
  '103': { min: 80, max: 150 },  // Mandarino: 80-150g
  '132': { min: 80, max: 150 },  // Frutta varia 132: 80-150g
  '133': { min: 80, max: 150 },  // Frutta varia 133: 80-150g
  '134': { min: 80, max: 150 },  // Frutta varia 134: 80-150g
  '135': { min: 80, max: 150 },  // Frutta varia 135: 80-150g
  '136': { min: 80, max: 150 },  // Frutta varia 136: 80-150g
  '137': { min: 80, max: 150 },  // Frutta varia 137: 80-150g
  '138': { min: 80, max: 150 },  // Frutta varia 138: 80-150g
  '139': { min: 80, max: 150 },  // Frutta varia 139: 80-150g
  '141': { min: 80, max: 150 },  // Cereale 141: 80-150g
  '142': { min: 80, max: 150 },  // Cereale 142: 80-150g
  '143': { min: 80, max: 150 },  // Cereale 143: 80-150g
  '145': { min: 80, max: 150 },  // Cereale 145: 80-150g
  '146': { min: 80, max: 150 },  // Cereale 146: 80-150g
  '148': { min: 80, max: 150 },  // Cereale 148: 80-150g
  '149': { min: 80, max: 150 },  // Cereale 149: 80-150g
  '150': { min: 80, max: 150 },  // Cereale 150: 80-150g
  '151': { min: 80, max: 150 },  // Cereale 151: 80-150g
  '152': { min: 80, max: 150 },  // Cereale 152: 80-150g
  '153': { min: 80, max: 150 },  // Cereale 153: 80-150g
  '154': { min: 80, max: 150 },  // Cereale 154: 80-150g
  '155': { min: 80, max: 150 },  // Cereale 155: 80-150g
  '156': { min: 80, max: 150 },  // Cereale 156: 80-150g
  '157': { min: 80, max: 150 },  // Cereale 157: 80-150g
  '158': { min: 80, max: 150 },  // Cereale 158: 80-150g
  '159': { min: 80, max: 150 },  // Cereale 159: 80-150g
  '160': { min: 80, max: 150 },  // Cereale 160: 80-150g
  '161': { min: 80, max: 150 },  // Proteina 161: 80-150g
  '162': { min: 80, max: 150 },  // Proteina 162: 80-150g
  '163': { min: 80, max: 150 },  // Proteina 163: 80-150g
  '164': { min: 80, max: 150 },  // Proteina 164: 80-150g
  '165': { min: 80, max: 150 },  // Proteina 165: 80-150g
  '166': { min: 80, max: 150 },  // Proteina 166: 80-150g
  '167': { min: 80, max: 150 },  // Proteina 167: 80-150g
  '168': { min: 80, max: 150 },  // Proteina 168: 80-150g
  '169': { min: 80, max: 150 },  // Proteina 169: 80-150g
  '170b': { min: 80, max: 150 }, // Verdura aggiuntiva 170b: 80-150g
  '171b': { min: 80, max: 150 }, // Verdura aggiuntiva 171b: 80-150g
  '172b': { min: 80, max: 150 }, // Verdura aggiuntiva 172b: 80-150g
  '173b': { min: 80, max: 150 }, // Verdura aggiuntiva 173b: 80-150g
  '174b': { min: 80, max: 150 }, // Verdura aggiuntiva 174b: 80-150g
  '175b': { min: 80, max: 150 }, // Verdura aggiuntiva 175b: 80-150g
  '176b': { min: 80, max: 150 }, // Verdura aggiuntiva 176b: 80-150g
  '177b': { min: 80, max: 150 }, // Verdura aggiuntiva 177b: 80-150g
  '178b': { min: 80, max: 150 }, // Verdura aggiuntiva 178b: 80-150g
  '179b': { min: 80, max: 150 }, // Verdura aggiuntiva 179b: 80-150g
  '180b': { min: 80, max: 150 }, // Verdura aggiuntiva 180b: 80-150g
  '181b': { min: 80, max: 150 }, // Verdura aggiuntiva 181b: 80-150g
  '182b': { min: 80, max: 150 }, // Verdura aggiuntiva 182b: 80-150g
  '183b': { min: 80, max: 150 }, // Verdura aggiuntiva 183b: 80-150g
  '184b': { min: 80, max: 150 }, // Verdura aggiuntiva 184b: 80-150g
  '185b': { min: 80, max: 150 }, // Verdura aggiuntiva 185b: 80-150g
  '197b': { min: 80, max: 150 }, // Frutta aggiuntiva 197b: 80-150g
  '198b': { min: 80, max: 150 }, // Frutta aggiuntiva 198b: 80-150g
  '199b': { min: 80, max: 150 }, // Frutta aggiuntiva 199b: 80-150g
  '200b': { min: 80, max: 150 }, // Frutta aggiuntiva 200b: 80-150g
  '201b': { min: 80, max: 150 }, // Frutta aggiuntiva 201b: 80-150g
  '202b': { min: 80, max: 150 }, // Frutta aggiuntiva 202b: 80-150g
  '203b': { min: 80, max: 150 }, // Frutta aggiuntiva 203b: 80-150g
  '204b': { min: 80, max: 150 }, // Frutta aggiuntiva 204b: 80-150g
  '205b': { min: 80, max: 150 }, // Frutta aggiuntiva 205b: 80-150g
  '206b': { min: 80, max: 150 }, // Frutta aggiuntiva 206b: 80-150g
  '207b': { min: 80, max: 150 }, // Frutta aggiuntiva 207b: 80-150g
  '213b': { min: 80, max: 150 }, // Proteina aggiuntiva 213b: 80-150g
  '214b': { min: 80, max: 150 }, // Proteina aggiuntiva 214b: 80-150g
  '215b': { min: 5, max: 20 },   // Cioccolato fondente: 5-20g
  '216b': { min: 5, max: 20 },   // Miele: 5-20g
  '217b': { min: 5, max: 20 },   // Salsa di soia: 5-20g
  '218b': { min: 5, max: 20 },   // Pecorino: 5-20g
  '219b': { min: 5, max: 20 },   // Parmigiano: 5-20g
  '220b': { min: 5, max: 20 },   // Maionese: 5-20g
  '221b': { min: 5, max: 20 },   // Yogurt: 5-20g
  '222b': { min: 5, max: 20 },   // Burro: 5-20g
  '223b': { min: 5, max: 20 },   // Olio di semi: 5-20g
  '224b': { min: 5, max: 20 },   // Avena: 5-20g
  '225b': { min: 5, max: 20 },   // Riso: 5-20g
  '226b': { min: 5, max: 20 },   // Pasta: 5-20g
  '227b': { min: 5, max: 20 },   // Polenta: 5-20g
  '228b': { min: 5, max: 20 },   // Pane: 5-20g
};

/**
 * Funzione per verificare se una quantità rispetta i limiti di dosaggio
 * @param foodId - ID dell'alimento
 * @param grams - Quantità in grammi
 * @returns true se la quantità è entro i limiti, false altrimenti
 */
export const isWithinFoodDoseLimits = (foodId: string, grams: number): boolean => {
  const limit = FOOD_DOSE_LIMITS[foodId];
  if (!limit) return true; // Nessun limite definito = sempre valido
  return grams >= limit.min && grams <= limit.max;
};

/**
 * Funzione per applicare i limiti di dosaggio a una quantità
 * @param foodId - ID dell'alimento
 * @param grams - Quantità in grammi da limitare
 * @returns Quantità limitata nei range consentiti
 */
export const applyFoodDoseLimits = (foodId: string, grams: number): number => {
  const limit = FOOD_DOSE_LIMITS[foodId];
  if (!limit) return grams; // Nessun limite definito = nessuna modifica

  if (grams < limit.min) {
    return limit.min;
  }
  if (grams > limit.max) {
    return limit.max;
  }
  return grams;
};

/**
 * Pool di alimenti per ruolo: solo low-FODMAP nella base; gli high-FODMAP
 * compaiono solo in fase 2/3 come reintroduzione testata.
 *
 * Per spuntini mattina/pomeriggio si usano solo carboidrati complessi (non patate).
 */
const POOLS: Record<SlotRole, string[]> = {
  carb: ['3', '2', '16', '24', '18', '27', '234b'], // Aggiunta arance (27) - low FODMAP, adatte alla colazione; Rimosso grano saraceno (17) e quinoa (15) - insolito per colazione italiana. Quinoa disponibile solo per pranzo/cena
  protein: ['33', '100', '34', '13', '35', '36', '12', '57'], // Aggiunto Tacchino (100) - pollo e tacchino separati
  fat: ['37', '38', '39', '40', '41', '68', '72', '83'], // Grassi: EVO (lunch_dinner), mandorle, chia, zucca, noci, olive, sesamo/tahina
  veg: ['5', '6', '19', '20', '21', '22', '25', '26', '230b', '231b', '232b', '233b'], // Aggiunti broccoli (230b), cavolfiore (231b), cavolini di Bruxelles (232b), piselli freschi (233b) medium FODMAP
  fruit: ['9', '27', '28', '29', '30', '31', '235b', '236b', '237b'], // Papaia (52) rimossa - difficile da trovare/costosa in Italia; Aggiunte pesche (235b), prugne (236b), ciliegie (237b) medium FODMAP
};

/**
 * Pool specializzato per alimenti ricchi di omega-3 (ALA/EPA/DHA)
 * Inclusi solo alimenti low FODMAP con buona fonte di omega-3
 */
const OMEGA3_POOL = ['39', '68', '34']; // Semi chia (ALA 17000mg), noci (ALA 9080mg), sarde/sgombro (EPA/DHA 1800mg)

interface FodmapFilterOptions {
  phase: DietPhase;
  conditions: string[];
  phaseDay?: number;
  testGroup?: 'Fruttani' | 'Lattosio' | 'Fruttosio' | 'Galattani' | 'Polioli';
  userAllergens?: string[];
  ibsType?: 'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none';
}

/**
 * Verifica se un alimento è adatto per la fase di dieta corrente
 * in base al livello FODMAP e alle condizioni utente
 */
const isFoodFodmapCompatible = (
  food: FoodItem,
  options: FodmapFilterOptions
): boolean => {
  const { phase, conditions, userAllergens = [] } = options;
  
  // Celiaco: nessun grano
  if (conditions.includes('celiac') && food.allergens?.includes('gluten')) {
    return false;
  }
  
  // Fase 0: tutti gli alimenti permessi, eccetto FODMAP medio/alto
  if (phase === 'phase0' || phase === 'phase0-pre-start') {
    if (food.allergens && food.allergens.some(a => userAllergens.includes(a))) {
      return false;
    }
    // L'intollerante al lattosio non vede latte/formaggi freschi
    if (conditions.includes('lactose_intolerant') && food.allergens?.includes('milk')) {
      return false;
    }
    // In fase 0, escludi FODMAP medio/alto (es. mais dolce, cavolini di Bruxelles)
    // Questi vengono reintrodotti nelle fasi successive
    if (food.fodmapLevel === 'medium' || food.fodmapLevel === 'high') {
      return false;
    }
    return true;
  }
  
  // Fase 1: solo low-FODMAP
  if (phase === 'phase1') {
    if (food.fodmapLevel !== 'low') {
      return false;
    }
    // Check allergeni
    if (food.allergens && food.allergens.some(a => userAllergens.includes(a))) {
      return false;
    }
    // L'intollerante al lattosio non vede latte/formaggi freschi
    if (conditions.includes('lactose_intolerant') && food.allergens?.includes('milk')) {
      return false;
    }
    return true;
  }
  
  // Fase 2: alimenti con test group specifico (solo se il giorno è del loro gruppo)
  if (phase === 'phase2') {
    if (food.fodmapLevel === 'high') {
      if (food.triggerGroup !== options.testGroup) {
        return false;
      }
    } else if (food.fodmapLevel === 'low') {
      // Low-FODMAP ok
    } else if (food.fodmapLevel === 'medium') {
      // Medium FODMAP consentiti solo se non sono in trigger group
      if (food.triggerGroup && food.triggerGroup !== options.testGroup) {
        return false;
      }
    }
    if (food.allergens && food.allergens.some(a => userAllergens.includes(a))) {
      return false;
    }
    // L'intollerante al lattasio non vede latte/formaggi freschi
    if (conditions.includes('lactose_intolerant') && food.allergens?.includes('milk')) {
      return false;
    }
    return true;
  }
  
  // Fase 3: tutti gli alimenti, salvo allergeni
  if (food.allergens && food.allergens.some(a => userAllergens.includes(a))) {
    return false;
  }
  // L'intollerante al lattosio non vede latte/formaggi freschi
  if (conditions.includes('lactose_intolerant') && food.allergens?.includes('milk')) {
    return false;
  }
  return true;
};

/**
 * Restituisce il testo alternativo per un alimento, rimuovendo il riferimento
 * "Gluten-Free" / "senza glutine" se l'utente NON è celiaco.
 * Questo evita di suggerire alternative senza glutine a chi non ne ha bisogno.
 */
export const getAlternativeText = (
  food: FoodItem,
  conditions: string[]
): string => {
  if (!food.alternative) return '';
  
  // Se l'utente è celiaco, mostra l'alternativa completa
  if (conditions.includes('celiac')) {
    return food.alternative;
  }
  
  // Se NON è celiaco, rimuovi riferimenti a "Gluten-Free" / "senza glutine"
  let alt = food.alternative;
  // Rimuovi "Gluten-Free" e varianti
  alt = alt.replace(/Gluten-Free/gi, '');
  alt = alt.replace(/senza glutine/gi, '');
  alt = alt.replace(/certificati?\s*/gi, '');
  // Pulisci spazi multipli e virgole/spazi finali
  alt = alt.replace(/\s{2,}/g, ' ').trim();
  alt = alt.replace(/,\s*$/, '').trim();
  alt = alt.replace(/\s*o\s*$/i, '').trim();
  
  return alt;
};

/**
 * Applica il filtro FODMAP dinamico al pool di alimenti
 */
const filterPoolByFodmap = (
  pool: string[],
  options: FodmapFilterOptions
): string[] => {
  return pool.filter(foodId => {
    const food = FOODS_DATABASE.find(f => f.id === foodId);
    if (!food) return false;
    return isFoodFodmapCompatible(food, options);
  });
};

/**
 * Restituisce i pool di alimenti filtrati in base al mealSuitability per tipi di pasto specifici.
 */
const filterPoolByMealSuitability = (pool: string[], mealType: 'breakfast' | 'snack' | 'lunch_dinner'): string[] => {
  return pool.filter(foodId => {
    const food = FOODS_DATABASE.find(f => f.id === foodId);
    if (!food) return false;
    const suitability = food.mealSuitability ?? 'any';
    // Gestisce sia valori singoli che array di mealSuitability
    const suitabilityArray = Array.isArray(suitability) ? suitability : [suitability];
    return suitabilityArray.includes(mealType) || suitabilityArray.includes('any');
  });
};

/**
 * Gets the appropriate food pool for a specific meal type, filtering by mealSuitability
 * and FODMAP restrictions based on the current phase and user conditions.
 * Uses dedicated snack carb pool to avoid issues with buckwheat texture complaints.
 */
export const getMealPool = (
  role: SlotRole,
  mealKey: MealKey,
  options?: {
    phase?: DietPhase;
    conditions?: string[];
    phaseDay?: number;
    testGroup?: 'Fruttani' | 'Lattosio' | 'Fruttosio' | 'Galattani' | 'Polioli';
    userAllergens?: string[];
    ibsType?: 'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none';
  }
): string[] => {
  let mealType: 'breakfast' | 'snack' | 'lunch_dinner' | 'any';
  
  if (mealKey === 'colazione') {
    mealType = 'breakfast';
  } else if (mealKey.includes('spuntino')) {
    mealType = 'snack';
  } else {
    mealType = 'lunch_dinner';
  }
  
  // Per gli snack, usa pool dedicato per carboidrati (esclude grano saraceno)
    if (role === 'carb' && mealType === 'snack') {
      let snackCarbPool = SNACK_CARB_POOL;
      // Apply FODMAP/allergen filtering if options provided
      if (options) {
        const fodmapOptions: FodmapFilterOptions = {
          phase: options.phase ?? 'phase0',
          conditions: options.conditions ?? [],
          phaseDay: options.phaseDay,
          testGroup: options.testGroup,
          userAllergens: options.userAllergens,
          ibsType: options.ibsType
        };
        snackCarbPool = filterPoolByFodmap(snackCarbPool, fodmapOptions);
      }
      // Apply seasonal filtering: exclude foods not in season
      snackCarbPool = snackCarbPool.filter(foodId => {
        const food = FOODS_DATABASE.find(f => f.id === foodId);
        if (!food) return false;
        return isFoodInSeason(food);
      });
      return snackCarbPool;
    }
  
  const pool = POOLS[role] ?? [];
  
  // Get base pool with meal suitability filtering
  let effectivePool = pool;
  if (mealType === 'breakfast') {
    effectivePool = filterPoolByMealSuitability(pool, 'breakfast');
  } else if (mealType === 'snack') {
    effectivePool = filterPoolByMealSuitability(pool, 'snack');
  }
  
  // Apply FODMAP filtering if options provided
  if (options) {
    const fodmapOptions: FodmapFilterOptions = {
      phase: options.phase ?? 'phase0',
      conditions: options.conditions ?? [],
      phaseDay: options.phaseDay,
      testGroup: options.testGroup,
      userAllergens: options.userAllergens,
      ibsType: options.ibsType
    };
    effectivePool = filterPoolByFodmap(effectivePool, fodmapOptions);
  }

  // FIX: Escludi avena in fiocchi (ID '3') dal pool carboidrati per pranzo/cena
  // per evitare porridge dolce a pranzo. Il porridge salato occasionale è gestito altrove.
  if (role === 'carb' && mealType === 'lunch_dinner') {
    effectivePool = effectivePool.filter(id => id !== '3');
  }

  // FIX: Escludi pane senza glutine (ID '18') se l'utente non è celiaco
  // Il pane GF ha senso solo per chi ha allergia/intolleranza al glutine
  if (options && !options.conditions?.includes('celiac')) {
    effectivePool = effectivePool.filter(id => id !== '18');
  }
  
  // FIX: Escludi patate (ID '24') dalla colazione
  // Le patate sono adatte solo per pranzo/cena in contesto italiano tradizionale
  if (mealType === 'breakfast') {
    effectivePool = effectivePool.filter(id => id !== '24');
  }

  return effectivePool;
};


// Pool per carboidrati negli snack: esclude grano saraceno per evitare complaint texture
// Include alimenti pratici e available tutto l'anno (gallette/crackers di riso, riso soffiato)
// più lamponi (53) in estate come alternativa fresca.
// NOTA: l'ID '24' (Patate) ha mealSuitability 'lunch_dinner', quindi non è adatto agli snack
// NOTA: il riso (ID 2, 94) richiede cottura, non adatto a snack veloci
// Lamponi (53) ha months: [6,7,8,9] - solo estate; gli altri sono year-round
// IDs with mealSuitability 'snack' and practical availability:
//   ID 150: Gallette di riso - always available (snack pratico)
//   ID 151: Crackers di riso - always available (snack pratico)
//   ID 147: Riso soffiato - always available (snack pratico)
//   ID 53: Lamponi - summer only (6-9)
//   ID 29: Banana - always available (snack dolce pratico)
const SNACK_CARB_POOL = ['150', '53', '147', '151', '29']; // Gallette di riso, lamponi (estate), riso soffiato, crackers di riso, banana

// Quantità minima per entrate proteiche negli snack (grams)
// Aumentato da 20g a 25g per porzioni più soddisfacenti
// Tofu e uova vengono usati in porzioni più piccole, ma devono avere un minimo significativo
const MIN_SNAP_PROTEIN_GRAMS = 10;

// Quantità minima di carboidrati negli snack (grams)
// Ridotto da 60g a 30g per evitare snack ipercalorici (es. 60g riso = ~200 kcal)
const SNACK_CARB_MIN_GRAMS = 30;

// Soglia per quantità irrisorie (grams)
// Quantità sotto questa soglia vengono redistribuite sugli altri macro
const IRRELEVANT_THRESHOLD_GRAMS = 5;

// Reintroduzioni facoltative per la fase 3 (porzione moderata, solo se tollerata)
const REINTRO_POOL = ['8', '11', '14', '1', '23', '32', '42', '7', '4', '10'];

// Limiti di porzione sensati per ruolo (grammi)
// Aggiornati per porzioni realistiche acquistabili al supermercato
// Carboidrati: 60-200g (es. 1 tazza riso, 150g avena, 2 fette pane)
// Proteine: 100-200g (es. 2 uova, 150g yogurt, 100g tofu)
// Grassi: 10-25g (es. 10 mandorle, 1 cucchiaio semi, 5g cioccolato)
// Verdura: 150-250g (porzione media da portata)
// Frutta: 100-160g (1-2 frutti medi)
const GRAMS_RANGE: Record<SlotRole, [number, number]> = {
  carb: [60, 200],
  protein: [100, 200],
  fat: [10, 25],
  veg: [150, 250],
  fruit: [100, 160]
}

const foodById = (id: string): FoodItem | undefined => FOODS_DATABASE.find(f => f.id === id);

const emptyNutrition = (): FoodNutrition => ({ calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 });

/**
 * Helper function to detect portions with visually zero values.
 * A portion is considered "zero" and should be filtered out if:
 * - grams === 0 AND (unitValue is undefined OR unitValue === 0)
 * - unitValue === 0 with any grams value (user wouldn't display "0 cucchiai")
 * - unit is a whole unit type (uova, fette, cucchiaini, etc.) with unitValue === 0
 */
const isZeroPortion = (p: MealPortion): boolean => {
  // Se grams è 0, verifica se c'è una quantità valida tramite unitValue
  if (p.grams === 0) {
    return p.unitValue === undefined || p.unitValue === 0;
  }
  // unitValue = 0 significa che l'utente vedrà "0 [unità]" - filtra
  if (p.unitValue !== undefined && p.unitValue === 0) {
    return true;
  }
  return false;
};

const scale = (n: FoodNutrition, grams: number): FoodNutrition => {
  const scaled: FoodNutrition = {
    calories: Math.round(n.calories * grams / 100),
    protein: Math.round(n.protein * grams / 100 * 10) / 10,
    carbs: Math.round(n.carbs * grams / 100 * 10) / 10,
    fat: Math.round(n.fat * grams / 100 * 10) / 10,
    fiber: Math.round(n.fiber * grams / 100 * 10) / 10,
    sodium: Math.round(n.sodium * grams / 100),
    sugar: Math.round(n.sugar * grams / 100 * 10) / 10
  };
  return redistributeIrrelevantMacros(scaled);
};

const add = (a: FoodNutrition, b: FoodNutrition): FoodNutrition => ({
  calories: a.calories + b.calories,
  protein: Math.round((a.protein + b.protein) * 10) / 10,
  carbs: Math.round((a.carbs + b.carbs) * 10) / 10,
  fat: Math.round((a.fat + b.fat) * 10) / 10,
  fiber: Math.round((a.fiber + b.fiber) * 10) / 10,
  sodium: a.sodium + b.sodium,
  sugar: Math.round((a.sugar + b.sugar) * 10) / 10
});

const clampGrams = (grams: number, role: SlotRole): number =>
  Math.round(Math.min(GRAMS_RANGE[role][1], Math.max(GRAMS_RANGE[role][0], grams)));

/**
 * Gestisce la redistribuzione delle macro quando ci sono quantità irrisorie.
 * Quando una quantità di macro è sotto la soglia IRRELEVANT_THRESHOLD_GRAMS (5g),
 * le sue calorie vengono redistribuite sugli altri macro per mantenere il target calorico.
 *
 * Logica di redistribuzione:
 * - Proteine irrisorie → 70% sui carboidrati, 30% sui grassi
 * - Carboidrati irrisori → 40% sui proteine, 60% sui grassi
 * - Grassi irrisori → 30% sui proteine, 70% sui carboidrati
 *
 * @param nutrition - Oggetto nutrienti con kcal, protein, carbs, fat
 * @returns Nutrienti con macro redistribuiti se necessario
 */
const redistributeIrrelevantMacros = (nutrition: FoodNutrition): FoodNutrition => {
  const isRelevant = (value: number): boolean => Math.abs(value) >= IRRELEVANT_THRESHOLD_GRAMS;

  // Se tutti i macro sono significativi, restituisci così com'è
  if (isRelevant(nutrition.protein) && isRelevant(nutrition.carbs) && isRelevant(nutrition.fat)) {
    return nutrition;
  }

  // Se tutti i macro sono irrisori o zero, mantieni calcoli calorici solo se possibili
  const hasAnySignificant = nutrition.protein !== 0 || nutrition.carbs !== 0 || nutrition.fat !== 0;
  if (!hasAnySignificant) {
    return nutrition;
  }

  // Calcola la quantità irrisoria
  let protein = nutrition.protein;
  let carbs = nutrition.carbs;
  let fat = nutrition.fat;

  // Se la proteina è irrisoria, redistribuisci su carboidrati e grassi
  if (!isRelevant(protein) && protein !== 0) {
    const proteinKcal = Math.abs(protein) * 4;
    // Distribuisci il 70% sui carboidrati, 30% sui grassi
    carbs += Math.sign(protein) * proteinKcal * 0.7 / 4;
    fat += Math.sign(protein) * proteinKcal * 0.3 / 9;
    protein = 0;
  }

  // Se i carboidrati sono irrisori, redistribuisci su proteine e grassi
  if (!isRelevant(carbs) && carbs !== 0) {
    const carbsKcal = Math.abs(carbs) * 4;
    protein += Math.sign(carbs) * carbsKcal * 0.4 / 4;
    fat += Math.sign(carbs) * carbsKcal * 0.6 / 9;
    carbs = 0;
  }

  // Se i grassi sono irrisori, redistribuisci su proteine e carboidrati
  if (!isRelevant(fat) && fat !== 0) {
    const fatKcal = Math.abs(fat) * 9;
    protein += Math.sign(fat) * fatKcal * 0.3 / 4;
    carbs += Math.sign(fat) * fatKcal * 0.7 / 4;
    fat = 0;
  }

  return {
    calories: nutrition.calories,
    protein: Math.round(protein * 10) / 10,
    carbs: Math.round(carbs * 10) / 10,
    fat: Math.round(fat * 10) / 10,
    fiber: nutrition.fiber,
    sodium: nutrition.sodium
  };
};

/**
 * Arrotonda le quantità a incrementi pratici (5g per cereali/legumi, 10g per grassi)
 * per evitare valori troppo precisi come 123g.
 */
const roundToPracticalGrams = (grams: number, increment: number = 5): number =>
  Math.round(grams / increment) * increment;

/**
 * Converte i grammi in unità intere quando l'alimento supporta porzioni intere
 * (uova, yogurt in vasetti da 125g, cioccolato in quadrati, ecc.)
 * Ritorna il valore in unità e la conversione in grammi equivalenti.
 */
const snapToWholeUnits = (foodId: string, grams: number): { units: number; grams: number } => {
  const unitMap: Record<string, { unit: FoodUnit; unitGrams: number; min: number; max: number }> = {
    '13': { unit: 'uova', unitGrams: 50, min: 2, max: 4 }, // Min 2 uova (100g) per porzione
    '35': { unit: 'pz', unitGrams: 150, min: 1, max: 2 }, // Tofu: panetto intero ~150g
    '57': { unit: 'pz', unitGrams: 100, min: 1, max: 2 }, // Tempeh: panetto intero ~100g
    '29': { unit: 'pz', unitGrams: 120, min: 1, max: 3 }, // Banana: pezzo intero ~120g
    '36': { unit: 'vasetti', unitGrams: 125, min: 1, max: 2 },
    '92': { unit: 'vasetti', unitGrams: 125, min: 1, max: 2 },
    '41': { unit: 'quadrati', unitGrams: 10, min: 1, max: 3 },
    '37': { unit: 'cucchiai', unitGrams: 10, min: 1, max: 3 },
    '83': { unit: 'cucchiaini', unitGrams: 5, min: 1, max: 3 }, // Olio di Sesamo: 5g cucchiaino
    '67': { unit: 'cucchiai', unitGrams: 10, min: 1, max: 2 },
    '1': { unit: 'fette', unitGrams: 50, min: 1, max: 4 },
    '16': { unit: 'fette', unitGrams: 50, min: 1, max: 4 }, // Pane integrale: 50g fetta
    '18': { unit: 'fette', unitGrams: 50, min: 1, max: 4 },
    '38': { unit: 'pz', unitGrams: 1, min: 5, max: 20 }, // Mandorle: 1g each
    '68': { unit: 'pz', unitGrams: 5, min: 3, max: 8 }, // Noci: 5g each
    '39': { unit: 'cucchiai', unitGrams: 12, min: 1, max: 2 }, // Semi Chia: 12g cucchiaio
    '40': { unit: 'cucchiai', unitGrams: 10, min: 1, max: 2 }, // Semi Zucca: 10g cucchiaio
    '72': { unit: 'pz', unitGrams: 3, min: 5, max: 20 }, // Olive: 3g each
    '73': { unit: 'cucchiai', unitGrams: 8, min: 1, max: 2 }, // Pinoli: 8g cucchiaio
    '22': { unit: 'pz', unitGrams: 150, min: 1, max: 3 }, // Pomodori: 150g conteggio
    '24': { unit: 'pz', unitGrams: 180, min: 1, max: 3 }, // Patate: 180g conteggio
    '53': { unit: 'pz', unitGrams: 20, min: 1, max: 3 }, // Lamponi: ~10-12 lamponi per 20g
    '15': { unit: 'pz', unitGrams: 150, min: 1, max: 3 }, // Quinoa: porzione intera 150g
    '27': { unit: 'pz', unitGrams: 150, min: 1, max: 3 }, // Arance: pezzo intero 150g
    '96': { unit: 'pz', unitGrams: 100, min: 1, max: 4 }, // Mais fresco: 100g conteggio
    '97': { unit: 'pz', unitGrams: 100, min: 1, max: 3 }, // Polenta di mais: 100g porzione
  };
  
  const entry = unitMap[foodId];
  if (!entry) {
    // Alimento senza unità intere definite (es. petto di pollo, pesce):
    // units: 0 fa sì che i chiamanti applichino roundToPracticalGrams,
    // evitando che i grammi grezzi (es. 185.1851851851852) finiscano nell'output.
    return { units: 0, grams: Math.round(grams) };
  }
  
  const rawUnits = grams / entry.unitGrams;
  
  // Se la quantità è troppo piccola per un'unità intera valida,
  // arrotonda i grammi invece di restituire unitValue = 0.
  // Questo previene l'apparizione di "0 cucchiai", "0 fette", ecc.
  if (rawUnits < entry.min) {
    return { units: 0, grams: Math.round(grams) };
  }
  
  const units = Math.max(entry.min, Math.min(entry.max, Math.round(rawUnits)));
  const snappedGrams = units * entry.unitGrams;
  
  return { units, grams: snappedGrams };
};

/**
 * Restituisce i grammi per unità per un alimento specifico
 */
const getUnitGrams = (foodId: string): number => {
  const unitMap: Record<string, number> = {
    '13': 50,   // Uova: 50g each
    '35': 150,  // Tofu: 150g panetto
    '57': 100,  // Tempeh: 100g panetto
    '29': 120,  // Banana: 120g pezzo
    '36': 125,  // Yogurt: 125g vasetto
    '92': 125,  // Ricotta: 125g vasetto
    '41': 10,   // Cioccolato: 10g quadrato
    '37': 10,   // Olio EVO: 10g cucchiaio
    '83': 5,    // Olio Sesamo: 5g cucchiaino
    '67': 10,   // Ghee: 10g cucchiaio
    '1': 50,    // Pane: 50g fetta
    '16': 50,   // Pane integrale: 50g fetta
    '18': 50,   // Pane GF: 50g fetta
    '38': 1,    // Mandorle: 1g each
    '68': 5,    // Noci: 5g each
    '39': 12,   // Semi Chia: 12g cucchiaio
    '40': 10,   // Semi Zucca: 10g cucchiaio
    '72': 3,    // Olive: 3g each
    '73': 8,    // Pinoli: 8g cucchiaio
    '22': 150,  // Pomodori: 150g conteggio
    '24': 180,  // Patate: 180g conteggio
    '15': 150,  // Quinoa: 150g porzione
    '27': 150,  // Arance: 150g pezzo
    '134': 150, // Pesche: 150g pezzo
    '96': 100,  // Mais fresco: 100g conteggio
    '97': 100,  // Polenta di mais: 100g porzione
  };
  return unitMap[foodId] || 1;
};

/**
 * Restituisce il tipo di unità per un alimento specifico
 */
export const getUnitType = (foodId: string): FoodUnit => {
  const unitMap: Record<string, FoodUnit> = {
    '13': 'uova',
    '35': 'pz',
    '57': 'pz',
    '29': 'pz',
    '36': 'vasetti',
    '92': 'vasetti',
    '41': 'quadrati',
    '37': 'cucchiai',
    '83': 'cucchiaini', // Olio di Sesamo: ~4.5g per cucchiaino
    '67': 'cucchiai',
    '1': 'fette',
    '16': 'fette',
    '18': 'fette',
    '38': 'pz',   // Mandorle
    '68': 'pz',   // Noci
    '39': 'cucchiai', // Semi Chia
    '40': 'cucchiai', // Semi Zucca
    '72': 'pz',   // Olive
    '73': 'cucchiai', // Pinoli
    '22': 'pz',   // Pomodori
    '24': 'pz',   // Patate
    '53': 'pz',   // Lamponi
    '15': 'pz',   // Quinoa
    '27': 'pz',   // Arance
    '134': 'pz',  // Pesche
    '96': 'pz',   // Mais fresco
    '97': 'pz',   // Polenta di mais
  };
  return unitMap[foodId] || 'g';
};

/**
 * Determina il gruppo FODMAP testato in un giorno specifico della fase 2.
 * Ogni gruppo viene testato per 3 giorni consecutivi.
 */
export function getPhase2TestGroup(phaseDay: number): 'Fruttani' | 'Lattosio' | 'Fruttosio' | 'Galattani' | 'Polioli' | null {
  const groups: Array<'Fruttani' | 'Lattosio' | 'Fruttosio' | 'Galattani' | 'Polioli'> = [
    'Fruttani', 'Lattosio', 'Fruttosio', 'Galattani', 'Polioli'
  ];
  const groupIndex = Math.floor(phaseDay / 3);
  return groups[groupIndex] ?? null;
}

/**
 * Gets a human-readable name for the meal key
 */
const getMealName = (mealKey: MealKey): string => {
  const names: Record<MealKey, string> = {
    'colazione': 'colazione',
    'spuntinoMattina': 'spuntino mattina',
    'pranzo': 'pranzo',
    'spuntinoPomeriggio': 'spuntino pomeriggio',
    'spuntino': 'spuntino',
    'spuntinoSera': 'spuntino sera',
    'cena': 'cena'
  };
  return names[mealKey];
};

/**
 * Checks if a meal key represents a breakfast-style meal
 */
const isBreakfastMeal = (mealKey: MealKey): boolean => {
  return mealKey === 'colazione';
};

/**
 * Checks if a meal key represents a snack-style meal
 */
const isSnackMealType = (mealKey: MealKey): boolean => {
  return mealKey.includes('spuntino');
};

/**
 * Checks if a meal key represents a main meal (not a snack)
 */
const isMainMealType = (mealKey: MealKey): boolean => {
  return mealKey === 'colazione' || mealKey === 'pranzo' || mealKey === 'cena';
};

/**
 * Determines the slot roles for a given meal key
 */
const getMealSlots = (mealKey: MealKey): SlotRole[] => {
  switch (mealKey) {
    case 'colazione':
      return ['carb', 'protein', 'fruit', 'fat'];
    case 'pranzo':
      return ['carb', 'protein', 'veg', 'fat'];
    case 'cena':
      return ['protein', 'carb', 'veg', 'fat'];
    case 'spuntino':
      return ['fruit', 'protein', 'fat'];
    case 'spuntinoMattina':
      return ['carb', 'protein', 'fruit'];
    case 'spuntinoPomeriggio':
      // Added carb slot to fill remaining calories when no dessert is served
      return ['carb', 'protein', 'fat'];
    case 'spuntinoSera':
      return ['fruit', 'protein', 'fat'];
    default:
      return ['carb', 'protein', 'veg', 'fat'];
  }
};

/**
 * Genera raccomandazioni omega-3 per il giorno
 * Restituisce gli ID degli alimenti ricchi di omega-3 che non sono stati già usati
 */
const getOmega3Recommendations = (
  usedFoodIds: Set<string>,
  mealCount: 1 | 2 | 3 | 4 | 5 | 6 | 7
): string[] => {
  const omega3InPool: string[] = [];
  
  // Aggiungi almeno un alimento omega-3 ogni 2-3 pasti
  const omega3Meals = Math.max(1, Math.floor(OMEGA3_POOL.length / mealCount));
  
  for (let i = 0; i < omega3Meals && omega3InPool.length < OMEGA3_POOL.length; i++) {
    const idx = i * 2;
    if (idx < OMEGA3_POOL.length && !usedFoodIds.has(OMEGA3_POOL[idx])) {
      omega3InPool.push(OMEGA3_POOL[idx]);
    }
  }
  
  return omega3InPool;
};

/**
 * Genera un giorno pianificazione con numero dinamico di pasti (1-7)
 * Priorità sui costi bassi e stagionali per migliore sostenibilità.
 * @param mealCount - Numero di pasti per giorno (1-7)
 */
export interface GenerateDayPlanOptions {
  /** Lista di alimenti da evitare */
  avoidedFoods?: AvoidedFood[];
  /** Food ID già usati nel giorno */
  usedFoodIds?: Set<string>;
}

export function generateDayPlan(
  results: NutritionalResults,
  userData: UserData | null,
  phase: DietPhase,
  dayIndex = 0,
  phaseDay = 0,
  startDate?: string,
  mealCount: 1 | 2 | 3 | 4 | 5 | 6 | 7 = 7,
  options?: GenerateDayPlanOptions
): DayPlan {
  const conditions = userData?.conditions ?? [];

  // Normalize ibsType early for case-insensitive comparison
  // Must be done once at the top to avoid redeclaration errors
  // Also normalize to lowercase for consistent matching
  const normalizedIbsType = userData?.ibsType?.toLowerCase().trim();
  const isIBSD = normalizedIbsType === 'ibs-d' || normalizedIbsType === 'ibsd';

  // Get avoided foods and used food IDs from options
  const avoidedFoods = options?.avoidedFoods ?? [];
  const usedFoodIds = options?.usedFoodIds ?? new Set<string>();

  // Get meal keys based on meal count using explicit mapping
  const mealKeys: MealKey[] = MEAL_KEYS_BY_COUNT[mealCount];

  // Get kcal and protein shares for this meal count
  const kcalShares = MEAL_KCAL_SHARES[mealCount];
  const proteinShares = MEAL_PROTEIN_SHARES[mealCount];

  // Adattamenti per condizioni: il celiaco non vede frumento neppure in fase 3,
  // l'intollerante al lattasio non vede latte/formaggi freschi, l'iperteso evita
  // i formaggi stagionati come fonte proteica, il diabetico privilegia carboidrati
  // a basso carico glicemico (avena, quinoa, grano saraceno in testa al pool).
  const userAllergens = userData?.allergens ?? [];
  const proteinPool = conditions.includes('hypertension')
      ? POOLS.protein.filter(id => id !== '12')
      : POOLS.protein;
    // Filter protein pool for allergens only
    const filteredProteinPool = proteinPool.filter(id => {
      const food = FOODS_DATABASE.find(f => f.id === id);
      if (food?.allergens && food.allergens.some(a => userAllergens.includes(a))) return false;
      return true;
    });
  const reintroPool = REINTRO_POOL.filter(id => {
    if (conditions.includes('celiac') && id === '1') return false;
    const food = FOODS_DATABASE.find(f => f.id === id);
    if (food?.allergens && food.allergens.some(a => userAllergens.includes(a))) return false;
    return true;
  });

    /**
     * Maps a food name to its category/type to prevent duplicate food types in a day.
   * This ensures fine-grained deduplication: different variants of the same food
   * (e.g., "Olive verdi" vs "Olive nere", "Noci giapponesi" vs "Noci comuni") are
   * considered different types, but the same variant won't appear twice.
   *
   * IMPORTANT: Proteine (tempeh, tofu) and grassi speciali (olio di sesamo, tahina)
   * sono gestiti separatamente per pasto.
   */
  const getFoodType = (foodName: string): string => {
    const lower = foodName.toLowerCase();

    // Oli (olio di sesamo, olio evo)
    if (lower.includes('olio di sesamo') || lower.includes('sesamo')) return 'olio-sesamo';
    if (lower.includes('olio evo') || lower.includes('olio extra vergine')) return 'olio-evo';
    if (lower.includes('olio di mais') || lower.includes('olio di mais')) return 'olio-mais';
    if (lower.includes('olio') && !lower.includes('sesamo') && !lower.includes('mais') && !lower.includes('evo')) return 'olio-generic';

    // Tahina (semola di sesamo)
    if (lower.includes('tahina') || lower.includes('semola di sesamo')) return 'tahina';

    // Frutta - singole varietà
    if (lower.includes('banana verde') || lower.includes('banana (soda')) return 'banana-verde';
    if (lower.includes('banana')) return 'banana';
    if (lower.includes('mango')) return 'mango';
    if (lower.includes('ananas')) return 'ananas';
    if (lower.includes('arance') || (lower.includes('aranc') && !lower.includes('oliva'))) return 'arance';
    if (lower.includes('lampon') || lower.includes('raspberry')) return 'lamponi';
    if (lower.includes('mela') || lower.includes('ferro')) return 'mele';
    if (lower.includes('pera')) return 'pere';
    if (lower.includes('kiwi')) return 'kiwi';
    if (lower.includes('fragole') || lower.includes('fragol')) return 'fragole';

    // Verdure/Carboidrati - singole varietà
    if (lower.includes('patat')) return 'patate';
    if (lower.includes('peperone')) {
      if (lower.includes('verde')) return 'peperoni-verdi';
      if (lower.includes('rosso')) return 'peperoni-rossi';
      if (lower.includes('giallo')) return 'peperoni-gialli';
      return 'peperoni';
    }
    if (lower.includes('zucchin')) return 'zucchine';
    if (lower.includes('melanzan')) return 'melanzane';
    if (lower.includes('spinaci')) return 'spinaci';
    if (lower.includes('cavolfiore') || lower.includes('broccoli')) return 'cavoli';
    if (lower.includes('pomodor')) return 'pomodori';
    if (lower.includes('carot')) return 'carote';
    if (lower.includes('finocch')) return 'finocchi';
    if (lower.includes('rucola')) return 'rucola';
    if (lower.includes('insalata')) return 'insalata';

    // Legumi (carboidrati)
    if (lower.includes('lenticch')) return 'lenticchie';
    if (lower.includes('cicerchie') || lower.includes('chickpea')) return 'cicerchie';
    if (lower.includes('fave') || lower.includes('fava')) return 'fave';

    // Cereali
    if (lower.includes('riso')) return 'riso';
    if (lower.includes('pasta')) {
      if (lower.includes('riso')) return 'riso';
      return 'pasta';
    }
    if (lower.includes('quinoa')) return 'quinoa';
    if (lower.includes('farro')) return 'farro';
    // Mais fresco vs Polenta di mais - sono cibi diversi
    if (lower.includes('mais fresco')) return 'mais-fresco';
    if (lower.includes('polenta di mais') || lower.includes('polenta')) return 'polenta-di-mais';
    if (lower.includes('avena') || lower.includes('avena')) return 'avena';
    if (lower.includes('grano saraceno') || lower.includes('sorgo')) return 'grano-saraceno';

    // Noci e semi - OGNI VARIETÀ è UN TIPO DISTINTO
    if (lower.includes('noci') && (lower.includes('giapponesi') || lower.includes('itsu'))) return 'noci-giapponesi';
    if (lower.includes('noci') && lower.includes('romane')) return 'noci-romane';
    if (lower.includes('noci') && lower.includes('walnut')) return 'noci-walnut';
    if (lower.includes('noci') && !lower.includes('giapponesi') && !lower.includes('romane') && !lower.includes('walnut')) return 'noci-comuni';

    if (lower.includes('mandorl')) return 'mandorle';
    if (lower.includes('nocciole') || lower.includes('hazelnut')) return 'nocciole';
    if (lower.includes('anacardi') || (lower.includes('noci') && !lower.includes('comuni'))) return 'anacardi';
    if (lower.includes('pistacchi')) return 'pistacchi';
    if (lower.includes('semi di chia') || lower.includes('chia')) return 'semi-chia';
    if (lower.includes('semi di zucca') || lower.includes('zucca') && !lower.includes('pasta')) return 'semi-zucca';
    if (lower.includes('semi di lino') || lower.includes('lino')) return 'semi-lino';
    if (lower.includes('semi di sesamo') || (lower.includes('sesamo') && !lower.includes('olio'))) return 'semi-sesamo';
    if (lower.includes('pinoli')) return 'pinoli';

    // Formaggi e proteine
    if (lower.includes('yogurt greco') || lower.includes('yogurt')) return 'yogurt';
    if (lower.includes('ricotta')) return 'ricotta';
    if (lower.includes('formaggio fresco')) return 'formaggio-fresco';
    if (lower.includes('parmigiano')) return 'parmigiano';

    // Pane e prodotti da forno
    if (lower.includes('pane')) return 'pane';
    if (lower.includes('fetta') || lower.includes('fette')) return 'pane-giallo';
    if (lower.includes('crackers') || lower.includes('cracker')) return 'crackers';
    if (lower.includes('grissini') || lower.includes('biscotti')) return 'grissini';

    // Uova
    if (lower.includes('uova')) return 'uova';

    // Tofu, tempeh (proteine vegetali) - mappati entrambi a 'soia' per dedup giornaliero
    if (lower.includes('tofu') || lower.includes('tempeh')) return 'soia';

    // Pollo, pesce, carne
    if (lower.includes('pollo')) return 'pollo';
    if (lower.includes('salmone') || lower.includes('sgombro') || lower.includes('sarde')) return 'pesce';
    if (lower.includes('carne')) return 'carne';

    // Default: usa l'ID come fallback
    return `food-${foodName}`;
  };

  // Track food types already used in this day to prevent duplicate ingredient types
  const usedFoodTypes = new Set<string>();

  /**
   * Selects a food from the pool, preferring low-cost and in-season items.
   * Implements cost-based prioritization for sustainability.
   * Sorts the pool by cost and seasonality before selection.
   * Also checks food type to prevent same ingredient in multiple meals.
   * Skips foods that are in the avoided list.
   */
  const pickRotating = (pool: string[], index: number, currentMealKey: MealKey): FoodItem => {
    // Guard against undefined or null pool (can happen when FODMAP/allergen filtering excludes all foods)
    if (!Array.isArray(pool) || pool.length === 0) {
      // Fallback: try to get at least one food from a base pool
      const basePool = POOLS.protein ?? POOLS.carb ?? POOLS.veg ?? POOLS.fat ?? POOLS.fruit;
      if (!basePool || basePool.length === 0) {
        throw new Error(`Empty or invalid food pool provided to pickRotating`);
      }
      const fallbackFoodId = basePool[0];
      const fallbackFood = foodById(fallbackFoodId);
      if (fallbackFood) {
        usedFoodIds.add(fallbackFoodId);
        usedFoodTypes.add(getFoodType(fallbackFood.name));
        return fallbackFood;
      }
    }
    
    // Sort pool by sustainability (cost, then seasonality)
    const sortedPool = sortByCostAndSeasonal(pool);
    let safeIndex = ((index % sortedPool.length) + sortedPool.length) % sortedPool.length;
    
    // Skip foods already used in this day (by ID), OR food types already used, OR avoided
    let foodId = sortedPool[safeIndex];
    const maxAttempts = sortedPool.length + 1;
    let attempts = 0;
    while (attempts < maxAttempts) {
      const currentFood = foodById(foodId);
      if (!currentFood) {
        attempts++;
        safeIndex = ((safeIndex + 1) % sortedPool.length + sortedPool.length) % sortedPool.length;
        foodId = sortedPool[safeIndex];
        continue;
      }
      
      const foodType = getFoodType(currentFood.name);
      const isAvoided = isFoodAvoided(foodId, { avoidedFoods }, dayIndex, currentMealKey);
      
      if (!usedFoodIds.has(foodId) && !usedFoodTypes.has(foodType) && !isAvoided) {
        break;
      }
      
      // If food is avoided, try to find a substitute
      if (isAvoided) {
        attempts++;
        safeIndex = ((safeIndex + 1) % sortedPool.length + sortedPool.length) % sortedPool.length;
        foodId = sortedPool[safeIndex];
        continue;
      }
      
      attempts++;
      safeIndex = ((safeIndex + 1) % sortedPool.length + sortedPool.length) % sortedPool.length;
      foodId = sortedPool[safeIndex];
    }
    
    // FIX: If we exhausted all attempts without finding a food that satisfies
    // both usedFoodIds AND usedFoodTypes constraints, fall back to selecting
    // any food not in usedFoodIds or avoided (even if its type is already used).
    // This prevents duplicate ingredients (e.g., gallette di riso in both snacks)
    // when the pool contains mostly foods of the same type.
    if (attempts >= maxAttempts) {
      let foundInPool = false;
      for (let i = 0; i < sortedPool.length; i++) {
        const candidateId = sortedPool[(safeIndex + i) % sortedPool.length];
        if (!usedFoodIds.has(candidateId) && !isFoodAvoided(candidateId, { avoidedFoods }, dayIndex, currentMealKey)) {
          foodId = candidateId;
          foundInPool = true;
          break;
        }
      }
      // Se non abbiamo trovato nulla nel pool corrente, prova tutti i pool disponibili
      if (!foundInPool) {
        const allPoolIds = [...(POOLS.protein ?? []), ...(POOLS.carb ?? []), ...(POOLS.veg ?? []), ...(POOLS.fat ?? []), ...(POOLS.fruit ?? [])];
        for (const id of allPoolIds) {
          if (!usedFoodIds.has(id) && !isFoodAvoided(id, { avoidedFoods }, dayIndex, currentMealKey)) {
            foodId = id;
            break;
          }
        }
      }
    }
    
    const food = foodById(foodId);
    if (!food) {
      // Final fallback: try any food from POOLS that's not used and not avoided
      const allPoolIds = [...(POOLS.protein ?? []), ...(POOLS.carb ?? []), ...(POOLS.veg ?? []), ...(POOLS.fat ?? []), ...(POOLS.fruit ?? [])];
      for (const id of allPoolIds) {
        if (!usedFoodIds.has(id) && !isFoodAvoided(id, { avoidedFoods }, dayIndex, currentMealKey)) {
          const fallbackFood = foodById(id);
          if (fallbackFood) {
            usedFoodIds.add(id);
            usedFoodTypes.add(getFoodType(fallbackFood.name));
            return fallbackFood;
          }
        }
      }
      throw new Error(`No valid food found in any pool`);
    }
    // Mark this food as used for the rest of the day
    usedFoodIds.add(foodId);
    usedFoodTypes.add(getFoodType(food.name));
    return food;
  };

  const phase2TestGroup = phase === 'phase2' ? getPhase2TestGroup(phaseDay) : null;
  const testGroupIds = phase2TestGroup
    ? FOODS_DATABASE.filter(f => f.fodmapLevel === 'high' && f.triggerGroup === phase2TestGroup).map(f => f.id)
    : [];

  // Ensure phase2TestGroup is not null when used as string later
  const safePhase2TestGroup = phase2TestGroup ?? undefined;

  // Track fat already contributed by other slots

  // Convert ibsType to the expected format for getMealPool (title case)
  // This function is defined inside map() for consistency with meal-scoped logic
  const getMealPoolIbsType = (): 'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none' | undefined => {
    if (!normalizedIbsType) return undefined;
    if (normalizedIbsType === 'none') return 'none';
    if (normalizedIbsType === 'ibs-d') return 'IBS-D';
    if (normalizedIbsType === 'ibs-c') return 'IBS-C';
    if (normalizedIbsType === 'ibs-m') return 'IBS-M';
    if (normalizedIbsType === 'unknown') return 'unknown';
    return undefined;
  };
  const mealPoolIbsType = getMealPoolIbsType();
  
  let meals: GeneratedMeal[] = mealKeys.map((mealKey, mealIdx) => {
  // Track cumulative protein from previous meals
  const mealKcal = results.targetCaloriesKcal * kcalShares[mealIdx];
  
  // IBS-D: cap proteico per evitare overshoot del target calcolato
  // Usa la variabile isIBSD già normalizzata in cima alla funzione
  // Nota: 'none' e undefined significano l'utente senza IBS (nessun limite)
  
  // Usa il target proteico calcolato da nutritionEngine.ts come base
  // Per IBS-D: max 1.4 g/kg (1.6 g/kg con biohacking)
  // Per altri tipi IBS (IBS-C, IBS-M): nessun limite, usa target calcolato
  const IBS_D_PROTEIN_CAP_G_PER_KG = isIBSD ? (userData!.bioHacking ? 1.6 : 1.4) : Infinity;
  // Cap per proteina per pasto: target proteico del pasto con limite IBS-D
  // Per IBS-D: max 1.4 g/kg diviso per numero di pasti
  const mealProteinCap = userData?.weightKg && isIBSD
    ? Math.min(userData.weightKg * IBS_D_PROTEIN_CAP_G_PER_KG / mealCount, userData.bioHacking ? 166 / mealCount : 133 / mealCount)
    : Infinity;
  const proteinTarget = Math.min(results.proteins * proteinShares[mealIdx], mealProteinCap);
  const portions: MealPortion[] = [];
  let usedKcal = 0;
  let mealFatGrams = 0;
  const slotGrams: Record<SlotRole, number> = {
    fruit: 0,
    protein: 0,
    fat: 0,
    veg: 0,
    carb: 0,
  };

  // Determine if this is breakfast or snack based on meal key
  const isBreakfast = isBreakfastMeal(mealKey);
  const isSnack = isSnackMealType(mealKey);

    // Get effective protein pool with FODMAP filtering
    const effectiveProteinPool = isBreakfast
      ? getMealPool('protein', mealKey, { phase, conditions, phaseDay, testGroup: safePhase2TestGroup, userAllergens, ibsType: mealPoolIbsType })
      : isSnack
      ? getMealPool('protein', mealKey, { phase, conditions, phaseDay, testGroup: safePhase2TestGroup, userAllergens, ibsType: mealPoolIbsType })
      : filteredProteinPool;

    // Get slot definitions for this meal
    const slots = getMealSlots(mealKey);

    // Proteine: grammi ricavati dal target proteico del pasto
        // Negli snack, forziamo una quantità minima di proteine per evitare porzioni troppo piccole
        const proteinFood = pickRotating(effectiveProteinPool, mealIdx + dayIndex * 2 + (phase === 'phase2' ? 1 : 0), mealKey);
    const rawProteinGrams = proteinTarget;
    const proteinGrams = isSnack && rawProteinGrams < MIN_SNAP_PROTEIN_GRAMS
      ? MIN_SNAP_PROTEIN_GRAMS
      : roundToPracticalGrams(rawProteinGrams);
    
    // Convert protein target to food grams needed
    const proteinPer100g = proteinFood.nutrition.protein;
    const rawFoodGrams = proteinPer100g > 0 ? (proteinGrams / proteinPer100g) * 100 : 0;

    // Converte in unità intere per alimenti con porzioni intere (uova, yogurt, ricotta)
    const proteinWholeUnits = snapToWholeUnits(proteinFood.id, rawFoodGrams);
    // Use the actual snapped amount for tracking (not capped at target)
    let finalProteinGrams = proteinWholeUnits.grams;

    // Applica limiti di dosaggio per alimenti specifici (es. tofu, pollo, riso)
    if (proteinFood.id && FOOD_DOSE_LIMITS[proteinFood.id]) {
      finalProteinGrams = applyFoodDoseLimits(proteinFood.id, finalProteinGrams);
    }

    // FILTRI: Eseguiamo filtri per grams = 0 o unitValue non valido
    // Se units === 0 ma grams > 0, usiamo roundToPracticalGrams per porzioni non intere
    const hasValidProteinGrams = finalProteinGrams > 0;
    const hasValidProteinUnits = proteinWholeUnits.units > 0;
    const finalProteinForSlot = hasValidProteinGrams ? (hasValidProteinUnits ? finalProteinGrams : roundToPracticalGrams(finalProteinGrams, 5)) : 0;

    // Solo aggiungi proteine se ci sono grammi validi
    if (hasValidProteinGrams) {
      const proteinNutrition = scale(proteinFood.nutrition, finalProteinGrams);
      usedKcal += proteinNutrition.calories;
      mealFatGrams += proteinNutrition.fat;
    }

    for (const role of slots) {
      if (role === 'protein') {
        // Aggiungi proteine se ci sono grammi validi (usa grams arrotondati se units === 0)
        if (hasValidProteinGrams) {
          slotGrams.protein = finalProteinForSlot;
        }
      } else if (role === 'veg' || role === 'fruit') {
              const mealPool = getMealPool(role, mealKey, { phase, conditions, phaseDay, testGroup: safePhase2TestGroup, userAllergens, ibsType: mealPoolIbsType });
              const food = pickRotating(
                mealPool,
                mealIdx + dayIndex * 3 + (isSnackMealType(mealKey) ? 2 : 0),
                mealKey
              );
        // Riduci porzioni snack: frutta 100g→80g per evitare snack ipercalorici
        // Applica limiti di dosaggio per alimenti specifici
        const rawGrams = role === 'veg' ? 180 : (isSnack ? 80 : 130);
        const finalGrams = applyFoodDoseLimits(food.id, rawGrams);
        const nutrition = {
          calories: Math.round(food.nutrition.calories * finalGrams / 100),
          protein: Math.round(food.nutrition.protein * finalGrams / 100 * 10) / 10,
          carbs: Math.round(food.nutrition.carbs * finalGrams / 100 * 10) / 10,
          fat: Math.round(food.nutrition.fat * finalGrams / 100 * 10) / 10,
          fiber: Math.round(food.nutrition.fiber * finalGrams / 100 * 10) / 10,
          sugar: Math.round(food.nutrition.sugar * finalGrams / 100 * 10) / 10,
          sodium: food.nutrition.micronutrients?.sodium ? Math.round(food.nutrition.micronutrients.sodium * finalGrams / 100) : 0
        };
        mealFatGrams += nutrition.fat;

        // Solo aggiungi verdura/frutta se ci sono grammi validi
        if (finalGrams > 0) {
          portions.push({
            foodId: food.id,
            foodName: cleanFoodName(food.name),
            grams: finalGrams,
            nutrition,
            isConfirmed: false,
            isModified: false
          });
          usedKcal += scale(food.nutrition, finalGrams).calories;
        }
      } else if (role === 'fat') {
              const effectiveFatPool = getMealPool('fat', mealKey, { phase, conditions, phaseDay, testGroup: safePhase2TestGroup, userAllergens, ibsType: mealPoolIbsType });
              const food = pickRotating(effectiveFatPool, mealIdx + dayIndex * 4 + (phase === 'phase3' ? 2 : 0), mealKey);

        // Nuova logica: obiettivo 15-25g di grassi per pasto
        // Calcoliamo i grassi necessari rispetto al target giornaliero
        const totalFatGrams = results.fats;
        const mealFatTarget = totalFatGrams / mealCount; // Target medio per pasto
        
        // Rispetto al range target 15-25g
        const targetFatGrams = Math.min(
          FAT_TARGET_MAX,
          Math.max(FAT_TARGET_MIN, mealFatTarget)
        );
        
        // Calcoliamo i grassi mancanti
        const remainingFatNeeded = Math.max(targetFatGrams - mealFatGrams, 0);
        
        // Calcoliamo i grassi effettivi
        // Priorità: raggiungere il target, ma non esagerare con le calorie
        // Proteggi da NaN: usa 0 come fallback se mealKcal è NaN
        const maxFatFromCalories = isNaN(mealKcal) ? 0 : mealKcal * 0.35 / 9;
        const effectiveFatGrams = Math.min(remainingFatNeeded, maxFatFromCalories);

        // Solo aggiungi grassi se c'è reale capacità calorica
        // BUG FIX: Usa IRRELEVANT_THRESHOLD_GRAMS invece di 0 per assicurarsi che
        // vengano sempre generati grassi quando serve (evita NaN nella normalizzazione)
        const effectiveFatGramsFinal = Math.max(effectiveFatGrams, IRRELEVANT_THRESHOLD_GRAMS);
        
        // Converte in unità intere per alimenti con porzioni intere
                        const fatWhole = snapToWholeUnits(food.id, effectiveFatGramsFinal);
                        // FILTRI: Eseguiamo filtri per grams = 0 o unitValue non valido
                        // Se grams > 0, aggiungiamo la porzione (usa grams snapati se units > 0, altrimenti roundToPracticalGrams)
                        // FIX: Per alimenti con unità intere (in unitMap), se units === 0 significa che la porzione
                        // è sotto il minimo. In questo caso portiamo al minimo (1 unità) invece di usare grammi grezzi.
                        const unitMap = {
                          '13': { unitGrams: 50, min: 1 },
                          '35': { unitGrams: 150, min: 1 },
                          '57': { unitGrams: 100, min: 1 },
                          '29': { unitGrams: 120, min: 1 },
                          '36': { unitGrams: 125, min: 1 },
                          '92': { unitGrams: 125, min: 1 },
                          '41': { unitGrams: 10, min: 1 },
                          '37': { unitGrams: 10, min: 1 },
                          '83': { unitGrams: 5, min: 1 },
                          '67': { unitGrams: 10, min: 1 },
                          '1': { unitGrams: 50, min: 1 },
                          '18': { unitGrams: 50, min: 1 },
                          '38': { unitGrams: 1, min: 5 },
                          '68': { unitGrams: 5, min: 3 },
                          '39': { unitGrams: 12, min: 1 },
                          '40': { unitGrams: 10, min: 1 },
                          '72': { unitGrams: 3, min: 5 },
                          '73': { unitGrams: 8, min: 1 },
                          '22': { unitGrams: 150, min: 1 },
                          '24': { unitGrams: 180, min: 1 },
                          '53': { unitGrams: 20, min: 1 },
                          '15': { unitGrams: 150, min: 1 },
                          '96': { unitGrams: 100, min: 1 },
                          '97': { unitGrams: 100, min: 1 },
                        };
                        const unitEntry = unitMap[food.id];
                        const hasValidFatGrams = fatWhole.grams > 0;
                        let finalFatGrams = 0;
                        let finalFatUnits = 0;
                        if (hasValidFatGrams) {
                          if (fatWhole.units > 0) {
                            finalFatGrams = fatWhole.grams;
                            finalFatUnits = fatWhole.units;
                          } else if (unitEntry) {
                            // Alimento con unità intere ma sotto il minimo: porta al minimo
                            finalFatUnits = unitEntry.min;
                            finalFatGrams = finalFatUnits * unitEntry.unitGrams;
                          } else {
                            // Alimento senza unità definite: usa grammi arrotondati
                            finalFatGrams = roundToPracticalGrams(effectiveFatGramsFinal, 5);
                            finalFatUnits = 0;
                          }
                        }
                        
                        if (finalFatGrams > 0) {
                          const nutrition = {
                            calories: Math.round(food.nutrition.calories * finalFatGrams / 100),
                            protein: Math.round(food.nutrition.protein * finalFatGrams / 100 * 10) / 10,
                            carbs: Math.round(food.nutrition.carbs * finalFatGrams / 100 * 10) / 10,
                            fat: Math.round(food.nutrition.fat * finalFatGrams / 100 * 10) / 10,
                            fiber: Math.round(food.nutrition.fiber * finalFatGrams / 100 * 10) / 10,
                            sugar: Math.round(food.nutrition.sugar * finalFatGrams / 100 * 10) / 10,
                            sodium: food.nutrition.micronutrients?.sodium ? Math.round(food.nutrition.micronutrients.sodium * finalFatGrams / 100) : 0
                          };
                          mealFatGrams += nutrition.fat;
                          portions.push({
                            foodId: food.id,
                            foodName: cleanFoodName(food.name),
                            grams: finalFatGrams,
                            nutrition,
                            isConfirmed: false,
                            isModified: false,
                            // Etichetta omega-3 se appartenente al pool
                            omega3Rich: OMEGA3_POOL.includes(food.id),
                            // Mostra unità per grassi (cucchiai, ecc.) con unitValue valido (> 0)
                            unit: finalFatUnits > 0 ? getUnitType(food.id) : undefined,
                            unitValue: finalFatUnits > 0 ? finalFatUnits : undefined
                          });
                          usedKcal += scale(food.nutrition, finalFatGrams).calories;
                        }
      }
    }

    // Carboidrati: riempieno l'energia residua del pasto
    // Usa pool specifico per tipo di pasto (colazione esclude patate)
    if (slots.includes('carb')) {
      const effectiveCarbPool = getMealPool('carb', mealKey, { phase, conditions, phaseDay, testGroup: safePhase2TestGroup, userAllergens, ibsType: mealPoolIbsType });
      const carbFood = pickRotating(effectiveCarbPool, mealIdx + dayIndex * 5 + (mealIdx === mealCount - 1 && mealCount >= 2 ? 3 : 0), mealKey);
      const residualKcal = Math.max(mealKcal - usedKcal, 0);
      const isSnackMeal = isSnackMealType(mealKey);
      let minGrams = GRAMS_RANGE.carb[0];
      if (isSnackMeal) {
        minGrams = SNACK_CARB_MIN_GRAMS;
      }
      const rawGrams = clampGrams(residualKcal / carbFood.nutrition.calories * 100, 'carb');
      const minAdjustedGrams = clampGrams(minGrams, 'carb');
      const finalRawGrams = rawGrams < minAdjustedGrams && residualKcal > 0 ? minAdjustedGrams : rawGrams;
      // Converte in unità intere per alimenti con porzioni intere (pane, ecc.)
      const carbWhole = snapToWholeUnits(carbFood.id, finalRawGrams);
      // Calcola i grammi finali applicando i limiti di dosaggio
            let finalCarbGrams: number;
            if (carbWhole.units > 0) {
              const unitGrams = carbWhole.units * getUnitGrams(carbFood.id);
              finalCarbGrams = applyFoodDoseLimits(carbFood.id, unitGrams);
            } else {
              finalCarbGrams = applyFoodDoseLimits(carbFood.id, roundToPracticalGrams(finalRawGrams));
            }
            // Solo aggiungi carboidrati se ci sono grammi validi E unitValue corretto (se applicabile)
            if (finalCarbGrams > 0 && (carbWhole.units === 0 || carbWhole.units > 0)) {
              portions.unshift({
                foodId: carbFood.id,
                foodName: cleanFoodName(carbFood.name),
                grams: finalCarbGrams,
                nutrition: {
                  calories: Math.round(carbFood.nutrition.calories * finalCarbGrams / 100),
                  protein: Math.round(carbFood.nutrition.protein * finalCarbGrams / 100 * 10) / 10,
                  carbs: Math.round(carbFood.nutrition.carbs * finalCarbGrams / 100 * 10) / 10,
                  fat: Math.round(carbFood.nutrition.fat * finalCarbGrams / 100 * 10) / 10,
                  fiber: Math.round(carbFood.nutrition.fiber * finalCarbGrams / 100 * 10) / 10,
                  sugar: Math.round(carbFood.nutrition.sugar * finalCarbGrams / 100 * 10) / 10,
                  sodium: carbFood.nutrition.micronutrients?.sodium ? Math.round(carbFood.nutrition.micronutrients.sodium * finalCarbGrams / 100) : 0
                },
                isConfirmed: false,
                isModified: false,
                // Mostra unità per carboidrati (fette di pane, ecc.) con unitValue valido
                unit: carbWhole.units > 0 ? getUnitType(carbFood.id) : undefined,
                unitValue: carbWhole.units > 0 ? carbWhole.units : undefined
              }); // i carboidrati aprono il pasto
      
       // Aggiungi acqua per il porridge alla colazione
        if (carbFood.id === '3') {
          portions.push({
            foodId: '65',
            foodName: 'Acqua',
            grams: 200,
            nutrition: {
              calories: 0,
              protein: 0,
              carbs: 0,
              fat: 0,
              fiber: 0,
              sugar: 0,
              sodium: 0
            },
            isConfirmed: false,
            isModified: false
          });
        }
      }
    }

// Inserisci la proteina nella posizione definita dagli slot
// Riusa i valori già calcolati nel blocco proteine iniziale (finalProteinGrams, proteinWholeUnits)
// SOLO se ci sono grammi validi
// Se units > 0, usa i valori snapati; altrimenti arrotonda a incrementi pratici
if (hasValidProteinGrams) {
  const gramsToUse = hasValidProteinUnits ? finalProteinGrams : roundToPracticalGrams(finalProteinGrams, 5);
  const proteinPortion: MealPortion = {
    foodId: proteinFood.id,
    foodName: cleanFoodName(proteinFood.name),
    grams: gramsToUse,
    nutrition: {
      calories: Math.round(proteinFood.nutrition.calories * gramsToUse / 100),
      protein: Math.round(proteinFood.nutrition.protein * gramsToUse / 100 * 10) / 10,
      carbs: Math.round(proteinFood.nutrition.carbs * gramsToUse / 100 * 10) / 10,
      fat: Math.round(proteinFood.nutrition.fat * gramsToUse / 100 * 10) / 10,
      fiber: Math.round(proteinFood.nutrition.fiber * gramsToUse / 100 * 10) / 10,
      sugar: Math.round(proteinFood.nutrition.sugar * gramsToUse / 100 * 10) / 10,
      sodium: proteinFood.nutrition.micronutrients?.sodium ? Math.round(proteinFood.nutrition.micronutrients.sodium * gramsToUse / 100) : 0
    },
    isConfirmed: false,
    isModified: false,
    // Mostra unità per proteine (uova, vasetti) con unitValue valido (> 0)
    unit: hasValidProteinUnits ? getUnitType(proteinFood.id) : undefined,
    unitValue: hasValidProteinUnits ? proteinWholeUnits.units : undefined
  };
  const proteinIdx = slots.indexOf('protein');
  portions.splice(Math.min(proteinIdx, portions.length), 0, proteinPortion);
}

// Fase 2: test di reintroduzione del gruppo FODMAP assegnato al giorno
if (safePhase2TestGroup && testGroupIds.length > 0) {
  const testFood = foodById(testGroupIds[dayIndex % testGroupIds.length]);
  if (testFood) {
    const testFoodType = getFoodType(testFood.name);
    // Solo aggiungi se il tipo non è già stato usato nel giorno
    if (!usedFoodTypes.has(testFoodType) && !usedFoodIds.has(testFood.id)) {
      portions.push({
        foodId: testFood.id,
        foodName: cleanFoodName(testFood.name),
        grams: 60,
        nutrition: {
          calories: Math.round(testFood.nutrition.calories * 60 / 100),
          protein: Math.round(testFood.nutrition.protein * 60 / 100 * 10) / 10,
          carbs: Math.round(testFood.nutrition.carbs * 60 / 100 * 10) / 10,
          fat: Math.round(testFood.nutrition.fat * 60 / 100 * 10) / 10,
          fiber: Math.round(testFood.nutrition.fiber * 60 / 100 * 10) / 10,
          sugar: Math.round(testFood.nutrition.sugar * 60 / 100 * 10) / 10,
          sodium: testFood.nutrition.micronutrients?.sodium ? Math.round(testFood.nutrition.micronutrients.sodium * 60 / 100) : 0
        },
        isConfirmed: false,
        isModified: false,
        reintroduced: true,
        testGroup: safePhase2TestGroup
      });
      // Registra il cibo/usato per prevenire duplicazione
      usedFoodIds.add(testFood.id);
      usedFoodTypes.add(testFoodType);
    }
  }
}

// Fase 3: una reintroduzione facoltativa per pranzo e cena (main meals only)
// Usa pickRotating che gestisce già la deduplicazione tramite usedFoodIds
if (phase === 'phase3' && isMainMealType(mealKey) && reintroPool.length > 0) {
  const reintroFood = pickRotating(reintroPool, mealIdx + dayIndex, mealKey);
  if (reintroFood) {
    const reintroWhole = snapToWholeUnits(reintroFood.id, 50);
    portions.push({
      foodId: reintroFood.id,
      foodName: cleanFoodName(reintroFood.name),
      grams: reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50,
      nutrition: {
        calories: Math.round(reintroFood.nutrition.calories * (reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50) / 100),
        protein: Math.round(reintroFood.nutrition.protein * (reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50) / 100 * 10) / 10,
        carbs: Math.round(reintroFood.nutrition.carbs * (reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50) / 100 * 10) / 10,
        fat: Math.round(reintroFood.nutrition.fat * (reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50) / 100 * 10) / 10,
        fiber: Math.round(reintroFood.nutrition.fiber * (reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50) / 100 * 10) / 10,
        sugar: Math.round(reintroFood.nutrition.sugar * (reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50) / 100 * 10) / 10,
        sodium: reintroFood.nutrition.micronutrients?.sodium ? Math.round(reintroFood.nutrition.micronutrients.sodium * (reintroWhole.units > 0 ? reintroWhole.units * getUnitGrams(reintroFood.id) : 50) / 100) : 0
      },
      isConfirmed: false,
      isModified: false,
      reintroduced: true,
      // Mostra unità per reintroduzioni
      unit: reintroWhole.units > 0 ? getUnitType(reintroFood.id) : undefined,
      unitValue: reintroWhole.units > 0 ? reintroWhole.units : undefined
    });
  }
}


  // Rimuovi porzioni con quantità nulla (grams=0 e unitValue=0/undefined)
  // Queste porzioni generavano output come "Semi di Chia: 0 cucchiai" nel diario
  const validPortions = portions.filter(p => !isZeroPortion(p));

  // Ordina le porzioni secondo la struttura del pasto italiano:
  // 1. Primo (carboidrati: riso, pasta, cereali)
  // 2. Secondo (proteine: carne, pesce, uova, legumi)
  // 3. Contorno (verdure)
  // 4. Panificati (pane, prodotti da forno)
  // 5. Frutta secca (noci, mandorle, semi)
  // 6. Dessert (frutta, yogurt, dolci)
  const orderedPortions = sortPortionsByItalianMealStructure(validPortions);

  // NOTA: p.nutrition è già calcolato per i grammi della porzione (non per 100g),
  // quindi NON va riscalato con scale() altrimenti si ottiene un double-scaling
  // che produce valori errati (fino a NaN quando totals.protein diventa 0).
  const totals = orderedPortions.reduce((acc, p) => add(acc, {
    calories: p.nutrition.calories,
    protein: p.nutrition.protein,
    carbs: p.nutrition.carbs,
    fat: p.nutrition.fat,
    fiber: p.nutrition.fiber,
    sodium: p.nutrition.sodium,
    sugar: p.nutrition.sugar
  }), emptyNutrition());

  // IBS-D: Aggressive fiber limit - 25g daily target distributed across meals
  // Uses iterative proportional reduction on veg/fruit/carb portions
  // Max fiber per meal = 25g / mealCount (distributed proportionally)
  // Use already-normalized ibsType from function start
  let adjustedPortions: MealPortion[] = orderedPortions;
  let adjustedTotals = totals;
  const MAX_FIBER_DAILY = 25;
  const MAX_FIBER_PER_MEAL = Math.max(5, Math.min(25, Math.round(MAX_FIBER_DAILY / mealCount)));

  if (isIBSD && adjustedTotals.fiber > MAX_FIBER_PER_MEAL) {
    // Iteratively reduce fiber until under the limit
    let iteration = 0;
    const maxIterations = 20;

    while (adjustedTotals.fiber > MAX_FIBER_PER_MEAL && iteration < maxIterations) {
      const excessFiber = adjustedTotals.fiber - MAX_FIBER_PER_MEAL;

      // Find portions that contribute to fiber
      // Include: vegetable/fruit, carb foods, and high-fiber seeds/nuts (even with low carbs)
      const reduceablePortions = adjustedPortions.filter((p): p is MealPortion => {
        const food = foodById(p.foodId);
        if (!food || !food.nutrition) return false;
        // Reduce if has fiber > 0 and is not primarily protein/fat
        // Exclude: eggs, meat, fish, oils, cheese (high protein/fat, low fiber)
        const isProteinFat = p.nutrition.protein > 3 || p.nutrition.fat > 5;
        const hasFiber = p.nutrition.fiber > 0;
        return hasFiber && !isProteinFat;
      });

      if (reduceablePortions.length === 0) break;

      // Calculate total fiber from reduceable portions
      const totalReduceableFiber = reduceablePortions.reduce((sum, p) =>
        sum + p.nutrition.fiber, 0
      );

      if (totalReduceableFiber <= 0) break;

      // Distribute reduction proportionally across reduceable portions
      // Map returns MealPortion[] | null[], so we need to filter nulls immediately
      const mappedPortions = adjustedPortions.map(p => {
        const isReduceable = reduceablePortions.some(rp => rp.grams === p.grams && rp.nutrition.fiber === p.nutrition.fiber);

        if (!isReduceable) return p;

        // Proportional reduction based on fiber contribution
        const fiberContribution = p.nutrition.fiber / totalReduceableFiber;
        const reductionAmount = excessFiber * fiberContribution;
        const maxReduction = p.grams * 0.9; // Allow up to 90% reduction for aggressive limiting
        const actualReduction = Math.min(reductionAmount, maxReduction);

        let newGrams = Math.max(p.grams - actualReduction, 0);
        // Ensure minimum 5g portion to avoid sub-threshold values
        if (newGrams < 5) {
          newGrams = 5;
        }
        if (newGrams <= 0.1) return null; // Remove portions that go to nearly zero

        const factor = newGrams / p.grams;
        return {
          ...p,
          grams: Math.round(newGrams * 100) / 100, // Round to 2 decimals
          nutrition: {
            ...p.nutrition,
            calories: Math.round(p.nutrition.calories * factor),
            protein: Math.round(p.nutrition.protein * factor * 10) / 10,
            carbs: Math.round(p.nutrition.carbs * factor * 10) / 10,
            fat: Math.round(p.nutrition.fat * factor * 10) / 10,
            fiber: Math.round(p.nutrition.fiber * factor * 10) / 10
          }
        };
      });

      // Remove null portions (those reduced to nearly zero) and ensure we have valid portions
      adjustedPortions = mappedPortions.filter(p => p !== null);

      // Guard against empty array - if no portions left, use empty nutrition
      if (adjustedPortions.length === 0) {
        adjustedTotals = emptyNutrition();
        break;
      }

      // Recalculate totals
      adjustedTotals = adjustedPortions.reduce((acc, p) => add(acc, {
        calories: p.nutrition.calories,
        protein: p.nutrition.protein,
        carbs: p.nutrition.carbs,
        fat: p.nutrition.fat,
        fiber: p.nutrition.fiber,
        sodium: p.nutrition.sodium,
        sugar: p.nutrition.sugar
      }), emptyNutrition());

      iteration++;
    }

    // If still over limit after iterations, apply final hard reduction
    if (adjustedTotals.fiber > MAX_FIBER_PER_MEAL && adjustedPortions.length > 0) {
      const finalReduction = adjustedTotals.fiber - MAX_FIBER_PER_MEAL;
      
      // Map can return null, filter immediately to maintain type safety
      const mappedAgain = adjustedPortions.map(p => {
        // Only reduce portions with significant fiber
        if (p.nutrition.fiber <= 0.5) return p;
        const reductionRatio = Math.min(finalReduction * 0.6 / p.nutrition.fiber, 0.8);
        let newGrams = p.grams * (1 - reductionRatio);
        // Ensure minimum 5g portion to avoid sub-threshold values
        if (newGrams < 5) {
          newGrams = 5;
        }
        if (newGrams <= 0.1) return null;
        return {
          ...p,
          grams: Math.round(newGrams * 100) / 100,
          nutrition: {
            ...p.nutrition,
            calories: Math.round(p.nutrition.calories * (newGrams / p.grams)),
            protein: Math.round(p.nutrition.protein * (newGrams / p.grams) * 10) / 10,
            carbs: Math.round(p.nutrition.carbs * (newGrams / p.grams) * 10) / 10,
            fat: Math.round(p.nutrition.fat * (newGrams / p.grams) * 10) / 10,
            fiber: Math.round(p.nutrition.fiber * (newGrams / p.grams) * 10) / 10
          }
        };
      });
      
      adjustedPortions = mappedAgain.filter(p => p !== null);

      // Guard against empty array
      if (adjustedPortions.length === 0) {
        adjustedTotals = emptyNutrition();
      } else {
        // Recalculate after final reduction
        adjustedTotals = adjustedPortions.reduce((acc, p) => add(acc, {
          calories: p.nutrition.calories,
          protein: p.nutrition.protein,
          carbs: p.nutrition.carbs,
          fat: p.nutrition.fat,
          fiber: p.nutrition.fiber,
          sodium: p.nutrition.sodium,
          sugar: p.nutrition.sugar
        }), emptyNutrition());
      }
    }
  }

  // Ensure fiber is actually under the limit after all reductions
  // Use a safety margin to account for rounding that might push over the limit
  const SAFETY_FIBER_LIMIT = MAX_FIBER_PER_MEAL - 0.05;
  while (adjustedTotals.fiber > SAFETY_FIBER_LIMIT && adjustedPortions.length > 0) {
    // Find the portion with most fiber to reduce further
    const nonNullPortions = adjustedPortions;
    if (nonNullPortions.length === 0) break;
    
    const maxFiberPortion = nonNullPortions.reduce((max, p) =>
      p.nutrition.fiber > max.nutrition.fiber ? p : max
    );
    
    if (!maxFiberPortion || maxFiberPortion.nutrition.fiber <= 0.5) break;
    
    const excess = adjustedTotals.fiber - SAFETY_FIBER_LIMIT;
    // Calculate the exact fiber reduction needed from this portion
    const portionFiberReduction = Math.min(
      excess * 1.1, // 10% extra reduction to ensure we're under limit after rounding
      maxFiberPortion.nutrition.fiber - 0.1, // Leave at least 0.1g fiber to avoid zeroing out
      maxFiberPortion.grams * 0.8 // Max 80% reduction
    );
    
    if (portionFiberReduction <= 0) break;
    
    // Calculate new grams that would give us the target fiber
    const currentFiber = maxFiberPortion.nutrition.fiber;
    const currentGrams = maxFiberPortion.grams;
    const targetFiber = Math.max(currentFiber - portionFiberReduction, 0.1);
    
    if (targetFiber <= 0.1) break;
    
    const newGrams = Math.max(currentGrams * (targetFiber / currentFiber), 5);
    const factor = newGrams / currentGrams;
    
    adjustedPortions = adjustedPortions.map(p => {
      if (p.foodId !== maxFiberPortion.foodId) return p;
      return {
        ...p,
        grams: Math.round(newGrams * 100) / 100,
        nutrition: {
          ...p.nutrition,
          calories: Math.round(p.nutrition.calories * factor),
          protein: Math.round(p.nutrition.protein * factor * 10) / 10,
          carbs: Math.round(p.nutrition.carbs * factor * 10) / 10,
          fat: Math.round(p.nutrition.fat * factor * 10) / 10,
          fiber: Math.round(p.nutrition.fiber * factor * 10) / 10
        }
      };
    });
    
    adjustedTotals = adjustedPortions.reduce((acc, p) => add(acc, {
      calories: p.nutrition.calories,
      protein: p.nutrition.protein,
      carbs: p.nutrition.carbs,
      fat: p.nutrition.fat,
      fiber: p.nutrition.fiber,
      sodium: p.nutrition.sodium,
      sugar: p.nutrition.sugar
    }), emptyNutrition());
  }

  // Final check: if still over, force reduce the highest fiber portion
  const nonNullForFinal = adjustedPortions;
  if (adjustedTotals.fiber > MAX_FIBER_PER_MEAL && nonNullForFinal.length > 0) {
    const highestFiberIdx = nonNullForFinal.reduce((maxIdx, p, idx) =>
      p.nutrition.fiber > (nonNullForFinal[maxIdx].nutrition.fiber || 0) ? idx : maxIdx, 0
    );
    
    if (highestFiberIdx >= 0 && nonNullForFinal[highestFiberIdx]?.nutrition.fiber > 0.5) {
      const excess = adjustedTotals.fiber - MAX_FIBER_PER_MEAL;
      const p = nonNullForFinal[highestFiberIdx];
      if (!p) {
        // Fallback: totals already valid at this point
      } else {
        const currentFiber = p.nutrition.fiber;
        const maxReduction = Math.min(excess + 0.5, currentFiber * 0.9);
        
        if (maxReduction > 0) {
          const targetFiber = Math.max(currentFiber - maxReduction, 0.1);
          const factor = targetFiber / currentFiber;
          const newGrams = Math.max(p.grams * factor, 5);
          
          adjustedPortions = adjustedPortions.map((portion, idx) => {
            if (idx !== highestFiberIdx) return portion;
            return {
              ...portion,
              grams: Math.round(newGrams * 100) / 100,
              nutrition: {
                ...portion.nutrition,
                calories: Math.round(portion.nutrition.calories * factor),
                protein: Math.round(portion.nutrition.protein * factor * 10) / 10,
                carbs: Math.round(portion.nutrition.carbs * factor * 10) / 10,
                fat: Math.round(portion.nutrition.fat * factor * 10) / 10,
                fiber: Math.round(portion.nutrition.fiber * factor * 10) / 10
              }
            };
          });
          
          adjustedTotals = adjustedPortions.reduce((acc, p) => add(acc, {
            calories: p.nutrition.calories,
            protein: p.nutrition.protein,
            carbs: p.nutrition.carbs,
            fat: p.nutrition.fat,
            fiber: p.nutrition.fiber,
            sodium: p.nutrition.sodium,
            sugar: p.nutrition.sugar
          }), emptyNutrition());
        }
      }
    }
  }

  const mealTotalKcal = adjustedTotals.calories;
  return {
    name: getMealName(mealKey).charAt(0).toUpperCase() + getMealName(mealKey).slice(1),
    key: mealKey,
    portions: adjustedPortions,
    totalNutrition: {
      calories: mealTotalKcal,
      protein: adjustedTotals.protein,
      carbs: adjustedTotals.carbs,
      fat: adjustedTotals.fat,
      fiber: adjustedTotals.fiber,
      sugar: adjustedTotals.sugar,
      sodium: adjustedTotals.sodium
    },
    isConfirmed: false
  };
  });

  // Calcola omega-3 recommendations per il giorno
  const omega3UsedFoodIds = new Set<string>();
  meals.forEach(meal => {
    meal.portions.forEach(p => omega3UsedFoodIds.add(p.foodId));
  });
  const omega3Recommend = getOmega3Recommendations(omega3UsedFoodIds, mealCount);

  const totals = meals.reduce((acc, m) => add(acc, {
    calories: m.totalNutrition.calories,
    protein: m.totalNutrition.protein,
    carbs: m.totalNutrition.carbs,
    fat: m.totalNutrition.fat,
    fiber: m.totalNutrition.fiber,
    sodium: m.totalNutrition.sodium,
    sugar: m.totalNutrition.sugar
  }), emptyNutrition());

  // Usa il target proteico calcolato da nutritionEngine.ts come base
  // Per IBS-D: max 1.4 g/kg (1.6 g/kg con biohacking)
  // Per altri tipi IBS (IBS-C, IBS-M): nessun limite, usa target calcolato
  const IBS_D_PROTEIN_CAP_G_PER_KG = isIBSD ? (userData!.bioHacking ? 1.6 : 1.4) : Infinity;
  const IBS_D_PROTEIN_CAP_GRAMS = userData?.weightKg && isIBSD
    ? Math.min(userData.weightKg * IBS_D_PROTEIN_CAP_G_PER_KG, userData.bioHacking ? 166 : 133)
    : Infinity;

  const cappedProtein = isIBSD
    ? Math.min(totals.protein, IBS_D_PROTEIN_CAP_GRAMS)
    : totals.protein;

  // Use provided startDate or fallback to today
  const effectiveStartDate = startDate || new Date().toISOString().split('T')[0];

  // Normalize protein to match daily target exactly before returning
  // Use results.proteins (the actual target) instead of hardcoded 100
  // IMPORTANT: Do NOT scale back up to results.proteins if capped - that defeats the IBS-D cap
  const normalizedProtein = cappedProtein;

  // Fat target is calculated as 0.9g/kg in nutritionEngine.ts
  // For IBS-D, we preserve the fat target (not scaled)
  const normalizedFat = results.fats;

  // Calculate remaining calories for carbs after protein and fat
  // Target calories = (protein * 4) + (fat * 9) + (carbs * 4)
  // So carbs = (targetCalories - proteinCalories - fatCalories) / 4
  // Handle NaN/undefined values gracefully to prevent debug output issues
  const targetKcal = typeof results.targetCaloriesKcal === 'number' && !isNaN(results.targetCaloriesKcal)
    ? results.targetCaloriesKcal
    : 0;
  const safeProtein = typeof normalizedProtein === 'number' && !isNaN(normalizedProtein) && isFinite(normalizedProtein)
    ? normalizedProtein
    : 0;
  const safeFat = typeof normalizedFat === 'number' && !isNaN(normalizedFat) && isFinite(normalizedFat)
    ? normalizedFat
    : 0;
  
  const proteinCalories = safeProtein * 4;
  const fatCalories = safeFat * 9;
  // Calculate carbs from remaining calories after protein and fat
  // Target calories = (protein * 4) + (fat * 9) + (carbs * 4)
  // So carbs = (targetCalories - proteinCalories - fatCalories) / 4
  // Handle NaN/undefined values gracefully to prevent debug output issues
  const carbCaloriesNeeded = Math.max(targetKcal - proteinCalories - fatCalories, 0);
  const rawNormalizedCarbs = Math.round(carbCaloriesNeeded / 4 * 10) / 10;
  
  // Ensure minimum carbs to prevent zero values (especially for IBS-D fiber limiting)
  // IBS-D users need at least 10% of carbs target as safety margin
  const safeCarbs = typeof results.carbs === 'number' && !isNaN(results.carbs) && isFinite(results.carbs)
    ? results.carbs
    : 0;
  const MIN_CARBS_PER_MEAL = Math.max(10, Math.round(safeCarbs / mealCount * 0.1));
  const normalizedCarbs = Math.max(rawNormalizedCarbs ?? 0, MIN_CARBS_PER_MEAL);

  // IBS-D: cap fibre giornaliera a 25g
  const IBS_FIBER_CAP = 25;
  // Usa la fibra reale calcolata dalle porzioni (non stimata al 5%)
  // i valori di fibra vengono calcolati da totals.fiber che somma il fibra di ogni porzione
  const rawFiber = typeof totals.fiber === 'number' && !isNaN(totals.fiber) && isFinite(totals.fiber)
    ? totals.fiber
    : 0;
  // Usa la variabile isIBSD già normalizzata in cima alla funzione
  const safeFiberTarget = typeof results.fiber === 'number' && !isNaN(results.fiber) && isFinite(results.fiber)
    ? results.fiber
    : 0;
  const fiberTarget = isIBSD ? IBS_FIBER_CAP : Math.round(safeFiberTarget * 10) / 10;
  const normalizedFiber = Math.min(rawFiber, fiberTarget);

  // IBS-D: cap sodio giornaliero a 2000mg
  // Linee guida cliniche IBS-D: apporto normale (~2000mg/giorno, circa 5g di sale)
  const rawSodium = totals.sodium;
  const normalizedSodium = isIBSD ? Math.min(rawSodium, SODIUM_DAILY_TARGET) : rawSodium;

  // Recalculate kcal to ensure exact target
  // Use safe values to prevent NaN in kcal calculation
  const normalizedKcal = Math.round((safeProtein * 4 + normalizedCarbs * 4 + safeFat * 9) * 10) / 10;

  // Debug logging for macro tracking (using Vite env)
  if (import.meta.env.DEV || import.meta.env.PROD === false) {
    const debugCarbs = typeof results.carbs === 'number' && !isNaN(results.carbs) ? results.carbs : 0;
    const debugFiber = typeof results.fiber === 'number' && !isNaN(results.fiber) ? results.fiber : 0;
    const debugSodium = totals.sodium;
    console.debug(`[Macro Normalization] Day ${dayIndex} (${phase}):
      Target - Protein: ${results.proteins}g (${normalizedProtein}g final),
               Carbs: ${debugCarbs}g (${normalizedCarbs}g final),
               Fat: ${results.fats}g (${normalizedFat}g final),
               Fiber: ${debugFiber}g (${normalizedFiber}g final),
               Sodium: ${debugSodium}mg (${normalizedSodium}mg final),
      Total Kcal: ${normalizedKcal}`);
  }

  // Sanitize portions: round to practical values and apply minimum portion size
  // This ensures no portion has awkward decimal values (e.g., 29.68g of pumpkin)
  // and all portions are at least 30g (minimum practical serving size)
  meals = meals.map(meal => {
    const sanitizedPortions = (meal.portions ?? []).filter(portion => {
      const food = FOODS_DATABASE.find(f => f.id === portion.foodId);
      if (food?.allergens && food.allergens.some(a => userAllergens.includes(a))) {
        return false;
      }
      return true;
    }).map(portion => {
      const roundedGrams = roundPortionAmount(portion.grams, portion.foodId);
      const finalGrams = applyMinPortionSize(roundedGrams);
      
      // Update nutrition values based on new gram amount
      const factor = finalGrams / portion.grams;
      const updatedNutrition = {
        calories: Math.round(portion.nutrition.calories * factor),
        protein: Math.round(portion.nutrition.protein * factor * 10) / 10,
        carbs: Math.round(portion.nutrition.carbs * factor * 10) / 10,
        fat: Math.round(portion.nutrition.fat * factor * 10) / 10,
        fiber: Math.round(portion.nutrition.fiber * factor * 10) / 10,
        sugar: portion.nutrition.sugar,
        sodium: Math.round(portion.nutrition.sodium * factor)
      };
      
      return {
        ...portion,
        grams: finalGrams,
        nutrition: updatedNutrition
      };
    });
    return {
      ...meal,
      portions: sanitizedPortions
    };
  });

  // Recalculate daily totals after sanitizing all meals
  // Use sanitized totals for all nutrients to ensure consistency with portion adjustments
  const sanitizedTotals = meals.reduce((acc, m) => add(acc, {
    calories: m.totalNutrition.calories,
    protein: m.totalNutrition.protein,
    carbs: m.totalNutrition.carbs,
    fat: m.totalNutrition.fat,
    fiber: m.totalNutrition.fiber,
    sodium: m.totalNutrition.sodium,
    sugar: m.totalNutrition.sugar
  }), emptyNutrition());

  return {
    dayIndex,
    phase,
    phaseDay,
    date: getDateFromDayIndex(dayIndex, effectiveStartDate),
    meals,
    dailyTotals: {
      calories: normalizedKcal,
      protein: normalizedProtein,
      carbs: normalizedCarbs,
      fat: normalizedFat,
      fiber: sanitizedTotals.fiber,
      sugar: sanitizedTotals.sugar,
      sodium: normalizedSodium
    },
    omega3Recommendations: omega3Recommend.length > 0 ? omega3Recommend : undefined,
    isCompleted: false
  };
}

/**
 * Calculates the day index from a target date and the diet start date.
 * @param date - Target date in ISO format (YYYY-MM-DD)
 * @param startDate - Diet start date in ISO format (YYYY-MM-DD)
 * @returns The 0-based day index from the start date
 */
const parseLocalDate = (dateStr: string): Date => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export function getDayIndexFromDate(date: DateKey, startDate: DateKey): number {
  const start = parseLocalDate(startDate);
  const target = parseLocalDate(date);
  const diffTime = target.getTime() - start.getTime();
  return Math.round(diffTime / (24 * 60 * 60 * 1000));
}

/**
 * Calculates the date string from a day index and the diet start date.
 * @param dayIndex - 0-based day index from the start date
 * @param startDate - Diet start date in ISO format (YYYY-MM-DD)
 * @returns The ISO date string (YYYY-MM-DD) for the given day index
 */
export function getDateFromDayIndex(dayIndex: number, startDate: DateKey): DateKey {
  const start = parseLocalDate(startDate);
  const target = new Date(start.getFullYear(), start.getMonth(), start.getDate() + dayIndex);
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, '0');
  const d = String(target.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
/**
 * Arrotonda una quantità in grammi a valori statici/adatti per migliorare
 * l'affidabilità e l'usabilità delle porzioni.
 * Evita valori decimali con virgolette lunghe (es. 29.68g di zucca).
 *
 * @param grams - La quantità in grammi da arrotondare
 * @param foodId - L'ID dell'alimento per mappare a valori statici
 * @returns La quantità arrotondata in grammi
 */
export const roundPortionAmount = (grams: number, foodId?: string): number => {
  // Mappa di valori statici per alimenti con porzioni note
  // Questi valori evitano arrotondamenti decimali inutili
  const STATIC_PORTIONS: Record<string, number> = {
    '25': 400,  // Zucca butternut
    '24': 400,  // Patate
    '2': 320,   // Riso
    '27': 80,   // Arance
    '39': 12,   // Semi di chia (1 cucchiaio)
    '36': 125,  // Yogurt greco
    '68': 15,   // Noci
    '50': 15,   // Rucola
    '41': 25,   // Cioccolato
    '37': 25,   // Olio EVO
    '6': 250,   // Carote
    '5': 180,   // Zucchine
    '33': 500,  // Petto di pollo
    '12': 40,   // Parmigiano
    '22': 80,   // Pomodori
  };

  // Se c'è un ID alimento, applica i limiti di dosaggio
  if (foodId) {
    // Se ha un valore statico definito, usa quel valore
    if (STATIC_PORTIONS[foodId] !== undefined) {
      // Applica limite massimo da FOOD_DOSE_LIMITS se definito
      const doseLimit = FOOD_DOSE_LIMITS[foodId];
      if (doseLimit) {
        return Math.min(STATIC_PORTIONS[foodId], doseLimit.max);
      }
      return STATIC_PORTIONS[foodId];
    }

    // Altrimenti, arrotonda a incrementi di 5g (valore pratico) e applica limiti
    const rounded = Math.round(grams / 5) * 5;
    return applyFoodDoseLimits(foodId, rounded);
  }

  // Altrimenti, arrotonda a incrementi di 5g (valore pratico)
  return Math.round(grams / 5) * 5;
};

/**
 * Applica una soglia minima alle quantità di porzione.
 * Garantisce che nessuna porzione sia sotto una quantità minima per evitare
 * valori irrilevanti o porzioni non pratiche.
 *
 * @param grams - La quantità in grammi
 * @param minGrams - La soglia minima (default 30g)
 * @param foodId - ID dell'alimento per applicare limiti specifici
 * @returns La quantità almeno minGrams
 */
export const applyMinPortionSize = (grams: number, minGrams: number = 30, foodId?: string): number => {
  // Se c'è un ID alimento, verifica e applica il limite minimo
  if (foodId) {
    const doseLimit = FOOD_DOSE_LIMITS[foodId];
    if (doseLimit) {
      return Math.max(grams, doseLimit.min);
    }
  }
  return Math.max(grams, minGrams);
};

/**
 * Crea una MealPortion a partire da un ID alimento e grammi.
 * Helper locale usato da createRecipesForAllMeals per costruire ricette di esempio.
 * Applica arrotondamento e soglia minima alle porzioni.
 */
const createRecipePortion = (foodId: string, grams: number): MealPortion => {
  const food = FOODS_DATABASE.find(f => f.id === foodId);
  if (!food) {
    throw new Error(`Food with id ${foodId} not found`);
  }
  // Applica arrotondamento e soglia minima
  const roundedGrams = roundPortionAmount(grams, foodId);
  const finalGrams = applyMinPortionSize(roundedGrams, 30, foodId);
  
  const factor = finalGrams / 100;
  return {
    foodId,
    foodName: food.name,
    grams: finalGrams,
    nutrition: {
      calories: Math.round(food.nutrition.calories * factor),
      protein: Math.round(food.nutrition.protein * factor * 10) / 10,
      carbs: Math.round(food.nutrition.carbs * factor * 10) / 10,
      fat: Math.round(food.nutrition.fat * factor * 10) / 10,
      fiber: Math.round(food.nutrition.fiber * factor * 10) / 10,
      sugar: Math.round((food.nutrition.carbs * 0.1) * factor * 10) / 10,
      sodium: Math.round((food.nutrition.micronutrients?.sodium || 0) * factor * 10) / 10,
    },
    isConfirmed: false,
    isModified: false,
  };
};


/**
 * Crea almeno una ricetta di esempio per ogni tipo di pasto (MealKey).
 * Garantisce copertura per colazione, spuntini (mattina/pomeriggio/sera),
 * pranzo e cena, così che ogni configurazione (1-7 pasti) abbia ricette dedicate.
 */
export const createRecipesForAllMeals = (): Recipe[] => {
  const now = new Date().toISOString();
  const base = {
    isCustom: false,
    sourceDayIndex: -1,
    createdAt: now,
    updatedAt: now,
  };

  return [
    // COLAZIONE
    {
      ...base,
      id: 'recipe-colazione-1',
      name: 'Porridge di Avena con Frutta',
      mealType: 'colazione',
      servings: 1,
      prepTimeMinutes: 5,
      cookTimeMinutes: 5,
      difficulty: 'easy',
      tags: ['vegetarian', 'low-fodmap', 'veloce', 'colazione'],
      portions: [
        createRecipePortion('3', 50),   // Avena
        createRecipePortion('65', 200), // Acqua
        createRecipePortion('27', 80),  // Arance
        createRecipePortion('39', 10),  // Semi di chia
      ],
      instructions: [
        'Portare l\'acqua a ebollizione in un pentolino.',
        'Aggiungere l\'avena e cuocere a fuoco basso per 5 minuti, mescolando.',
        'Versare il porridge in una ciotola e guarnire con fette d\'arancia.',
        'Completare con i semi di chia per un extra di omega-3.',
      ],
    },
    // SPUNTINO MATTINA
    {
      ...base,
      id: 'recipe-spuntino-mattina-1',
      name: 'Yogurt con Semi di Chia e Arancia',
      mealType: 'spuntinoMattina',
      servings: 1,
      prepTimeMinutes: 2,
      cookTimeMinutes: 0,
      difficulty: 'easy',
      tags: ['vegetarian', 'low-fodmap', 'veloce', 'spuntino'],
      portions: [
        createRecipePortion('36', 125), // Yogurt greco
        createRecipePortion('39', 10),  // Semi di chia
        createRecipePortion('27', 60),  // Arance
      ],
      instructions: [
        'Versare lo yogurt greco in una ciotola.',
        'Aggiungere i semi di chia e mescolare.',
        'Guarnire con spicchi d\'arancia fresca.',
      ],
    },
    // PRANZO
    {
      ...base,
      id: 'recipe-pranzo-1',
      name: 'Risotto alla Zucca e Salvia',
      mealType: 'pranzo',
      servings: 4,
      prepTimeMinutes: 15,
      cookTimeMinutes: 25,
      difficulty: 'medium',
      tags: ['vegetarian', 'low-fodmap', 'autunnale', 'comfort-food'],
      portions: [
        createRecipePortion('2', 320),  // Riso
        createRecipePortion('25', 400), // Zucca butternut
        createRecipePortion('37', 25),  // Olio EVO
        createRecipePortion('12', 40),  // Parmigiano Reggiano
        createRecipePortion('50', 15),  // Rucola
      ],
      instructions: [
        'Tagliare la zucca a cubetti piccoli e cuocerla a vapore finché morbida.',
        'In una casseruola, tostare il riso a secco per 2-3 minuti.',
        'Aggiungere la crema di zucca e brodo caldo un mestolo alla volta, mescolando.',
        'A metà cottura unire i cubetti di zucca rimasti.',
        'Mantecare con parmigiano e olio EVO a fuoco spento.',
        'Guarnire con rucola fresca.',
      ],
    },
    // SPUNTINO POMERIGGIO
    {
      ...base,
      id: 'recipe-spuntino-pomeriggio-1',
      name: 'Bastoncini di Verdure con Olio EVO',
      mealType: 'spuntinoPomeriggio',
      servings: 1,
      prepTimeMinutes: 5,
      cookTimeMinutes: 0,
      difficulty: 'easy',
      tags: ['vegetarian', 'low-fodmap', 'veloce', 'spuntino'],
      portions: [
        createRecipePortion('5', 100), // Zucchine
        createRecipePortion('6', 80),  // Carote
        createRecipePortion('37', 10), // Olio EVO
      ],
      instructions: [
        'Lavare e tagliare le verdure a bastoncini.',
        'Condire con olio EVO a crudo e un pizzico di sale.',
        'Servire subito come spuntino fresco.',
      ],
    },
    // SPUNTINO (generico)
    {
      ...base,
      id: 'recipe-spuntino-1',
      name: 'Fetta di Pane con Pomodoro',
      mealType: 'spuntino',
      servings: 1,
      prepTimeMinutes: 3,
      cookTimeMinutes: 0,
      difficulty: 'easy',
      tags: ['vegetarian', 'low-fodmap', 'veloce', 'spuntino'],
      portions: [
        createRecipePortion('18', 50),  // Pane
        createRecipePortion('22', 80),  // Pomodori
        createRecipePortion('37', 10),  // Olio EVO
        createRecipePortion('50', 20),  // Rucola
      ],
      instructions: [
        'Tostare la fetta di pane.',
        'Tagliare i pomodori a fette e disporli sul pane.',
        'Condire con olio EVO e guarnire con rucola.',
      ],
    },
    // SPUNTINO SERA
    {
      ...base,
      id: 'recipe-spuntino-sera-1',
      name: 'Yogurt con Frutta Secca',
      mealType: 'spuntinoSera',
      servings: 1,
      prepTimeMinutes: 2,
      cookTimeMinutes: 0,
      difficulty: 'easy',
      tags: ['vegetarian', 'low-fodmap', 'veloce', 'spuntino'],
      portions: [
        createRecipePortion('36', 125), // Yogurt greco
        createRecipePortion('68', 15),  // Noci
        createRecipePortion('27', 50),  // Arance
      ],
      instructions: [
        'Versare lo yogurt in una ciotola.',
        'Aggiungere le noci spezzettate.',
        'Guarnire con spicchi d\'arancia.',
      ],
    },
    // CENA
    {
      ...base,
      id: 'recipe-cena-1',
      name: 'Pollo al Forno con Patate e Carote',
      mealType: 'cena',
      servings: 4,
      prepTimeMinutes: 10,
      cookTimeMinutes: 40,
      difficulty: 'easy',
      tags: ['pollo', 'low-fodmap', 'forno', 'mediterraneo'],
      portions: [
        createRecipePortion('33', 500), // Petto di pollo/tacchino
        createRecipePortion('24', 400), // Patate
        createRecipePortion('6', 250),  // Carote
        createRecipePortion('37', 30),  // Olio EVO
        createRecipePortion('27', 40),  // Arance
      ],
      instructions: [
        'Disporre pollo e verdure su teglia con olio, sale e rosmarino.',
        'Infornare a 200°C per 35-40 minuti finché il pollo è cotto e le verdure dorate.',
        'Servire caldo con il fondo di cottura filtrato.',
      ],
    },
  ];
};