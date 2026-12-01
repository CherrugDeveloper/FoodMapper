import type { FoodUnit } from '../types/dietPlan';

/**
 * Unità intere che mostrano valore arrotondato
 */
export const WHOLE_UNITS: FoodUnit[] = ['uova', 'noci', 'patate', 'banane', 'lamponi', 'tofu', 'tempeh', 'lattine'];

/**
 * Pesi riferimento per unità whole (grammi per unità)
 * Valori basati su standard USDA e porzioni medie comuni
 */
export const WHOLE_UNIT_WEIGHTS: Record<FoodUnit, number> = {
  g: 0,
  kg: 0,
  ml: 0,
  uova: 50,
  vasetti: 0,
  quadrati: 0,
  cucchiai: 0,
  cucchiaini: 0,
  fette: 0,
  pz: 0,
  noci: 5,
  patate: 180,
  banane: 120,
  lamponi: 20,
  tofu: 150, // panetto intero ~150g (allineato a FOODS_DATABASE ID 35 unitWeight)
  tempeh: 100, // panetto medio
  lattine: 80, // lattina di tonno ~80g (valore medio comune)
};

/**
 * Pesi specifici per alimenti con unità particolari
 */
export const FOOD_SPECIFIC_WEIGHTS = {
  mandorle: 1,      // 1g per mandorla (allineato a FOODS_DATABASE ID 38 unitWeight)
  zucchine: 150,    // 150g per zucchina media
  polenta: 100,     // 100g porzione standard
  pane: 40,         // 40g fetta media
  pasta: 75,        // 75g peso crudo
};

/**
 * Mapping unità a etichette italiane
 */
export const unitLabels: Record<FoodUnit, string> = {
  g: 'g',
  kg: 'kg',
  ml: 'ml',
  uova: 'uova',
  vasetti: 'vasetti',
  quadrati: 'quadrati',
  cucchiai: 'cucchiai',
  cucchiaini: 'cucchiaini',
  fette: 'fette',
  pz: 'pz',
  noci: 'noci',
  patate: 'patate',
  banane: 'banane',
  lamponi: 'lamponi',
  tofu: 'tofu',
  tempeh: 'tempeh',
  lattine: 'lattine',
};

/**
 * Convert unità in grammi per alimenti con unità intere.
 * Se l'alimento non ha una conversione definita, restituisce 0.
 * 
 * @param unitValue - Il numero di unità (es. 1 per 1 arancia)
 * @param foodName - Il nome dell'alimento (es. "arancia rossa")
 * @returns Il peso in grammi corrispondente, o 0 se non c'è conversione
 */
export function convertUnitsToGrams(unitValue: number, foodName: string): number {
  if (unitValue === 0 || !foodName) {
    return 0;
  }

  const lower = foodName.toLowerCase();

  // Arance: 150g each
  if (lower.includes('aranc')) {
    return unitValue * 150;
  }

  // Banane: 120g each
  if (lower.includes('banan')) {
    return unitValue * 120;
  }

  // Patate: 180g each
  if (lower.includes('patat')) {
    return unitValue * 180;
  }

  // Tofu: 150g per panetto
  if (lower.includes('tofu')) {
    return unitValue * 150;
  }

  // Tempeh: 100g per panetto
  if (lower.includes('tempeh')) {
    return unitValue * 100;
  }

  // Tonno in scatola: 80g per lattina (valore medio comune)
  if (lower.includes('tonno') && !lower.includes('salmone')) {
    return unitValue * 80;
  }

  // Noci: 5g each
  if (lower.includes('noci') || lower.includes('walnut')) {
    return unitValue * 5;
  }

  // Nocciole: 5g each
  if (lower.includes('nocciola') || lower.includes('hazelnut')) {
    return unitValue * 5;
  }

  // Mandorle: 1g each
  if (lower.includes('mandorl')) {
    return unitValue * 1;
  }

  // Zucchine: 150g each
  if (lower.includes('zucchin')) {
    return unitValue * 150;
  }

  // Uova: 50g each
  if (lower.includes('uova') || lower.includes('uovo')) {
    return unitValue * 50;
  }

  // Alimenti senza conversione unità→grammi
  return 0;
}

/**
 * Estrai il nome standard dell'unità per un alimento.
 * Usato per determinare quale conversione applicare.
 * 
 * @param foodName - Il nome dell'alimento
 * @returns Il nome dell'unità standard (es. "arance", "lattine") o null se non è un alimento con unità
 */
export function getUnitNameForFood(foodName: string): string | null {
  if (!foodName) return null;
  
  const lower = foodName.toLowerCase();

  if (lower.includes('aranc')) return 'arance';
  if (lower.includes('banan')) return 'banane';
  if (lower.includes('patat')) return 'patate';
  if (lower.includes('tofu')) return 'tofu';
  if (lower.includes('tempeh')) return 'tempeh';
  if (lower.includes('tonno') && !lower.includes('salmone')) return 'lattine';
  if (lower.includes('noci') || lower.includes('walnut')) return 'noci';
  if (lower.includes('nocciola') || lower.includes('hazelnut')) return 'nocciole';
  if (lower.includes('mandorl')) return 'mandorle';
  if (lower.includes('zucchin')) return 'zucchine';
  if (lower.includes('uova') || lower.includes('uovo')) return 'uova';
  
  return null;
}