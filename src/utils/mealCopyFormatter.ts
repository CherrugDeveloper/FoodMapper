import type { MealPortion, GeneratedMeal, DayPlan, DietPhase } from '../types/dietPlan';
import type { FoodUnit } from '../types/dietPlan';
import type { MealPortion as MealPortionType } from '../types/dietPlan';

// Importa le costanti di conversione da portionConversion.ts
import {
  WHOLE_UNITS,
  WHOLE_UNIT_WEIGHTS,
  FOOD_SPECIFIC_WEIGHTS,
  unitLabels
} from './portionConversion';

/**
 * Helper function to detect portions with visually zero values.
 * A portion is considered "zero" and should be filtered out if:
 * - grams === 0 AND (unitValue is undefined OR unitValue === 0)
 * - unitValue === 0 with any grams value (user wouldn't display "0 cucchiai")
 */
export const isZeroPortion = (p: MealPortionType): boolean => {
  if (p.grams === 0) {
    return p.unitValue === undefined || p.unitValue === 0;
  }
  if (p.unitValue !== undefined && p.unitValue === 0) {
    return true;
  }
  return false;
};

export interface CopyNutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
}

export interface FormattedMeal {
  displayName: string;
  portions: Array<{ foodName: string; display: string }>;
  nutrition: CopyNutrition;
}

/** Formattazione numeri - restituisce stringa senza arrotondamento */
export const formatExact = (n: number): string => {
  if (!isFinite(n)) return '0';
  return n.toString();
};

/** Formattazione numeri con precisione decimale opzionale */
export const formatNum = (n: number, d = 0): string => {
  if (!isFinite(n)) return '0';
  return n.toFixed(d);
};

/** Mapping unità a etichette italiane */
export { unitLabels } from './portionConversion';

/** Formattazione porzione per copia (es: "3 uova", "7 pz") */
export const formatAmount = (p: { grams: number; unit?: FoodUnit; unitValue?: number }): string => {
  if (p.unitValue !== undefined && p.unit) {
    const label = unitLabels[p.unit] || p.unit;
    const isWholeUnit = WHOLE_UNITS.includes(p.unit);
    const value = isWholeUnit ? Math.round(p.unitValue) : formatNum(p.unitValue);
    const weight = WHOLE_UNIT_WEIGHTS[p.unit];
    if (isWholeUnit && weight) {
      return `${value} ${label} (da ~${weight}g)`;
    }
    return `${value} ${label}`;
  }
  return `${formatNum(Math.round(p.grams))}g`;
};

/** Pulisce il nome dell'alimento per una visualizzazione più pulita */
export const cleanFoodName = (name: string): string => {
  let cleaned = name
    .replace(/ certificati$/i, '')
    .replace(/Gluten-Free/gi, 'senza glutine');

  // Rimuovi parentesi con informazioni compound tipo "(mix, max ~30g)"
  cleaned = cleaned.replace(/\s*\(mix[^)]*\)/gi, '');
  cleaned = cleaned.replace(/\s*\(max\s*~?\d+g\)/gi, '');
  cleaned = cleaned.replace(/\s*\(mix[^)]*\)/gi, '');

  // Trasforma "banana (soda, non matura)" in "banana verde"
  if (/\(soda,?\s*non\s*matura\)/i.test(cleaned)) {
    cleaned = cleaned.replace(/\([^)]*\)/g, '').trim() + ' verde';
  }

  // Rimuovi parentesi doppie tipo "Olio di Sesamo (olio di sesamo)"
  cleaned = cleaned.replace(/\(([^)]+)\)/gi, (match, p1) => {
    const withoutParens = cleaned.replace(/\s*\([^)]*\)/g, '').trim();
    const normalizedP1 = p1.toLowerCase().replace(/\s+/g, '');
    const normalizedWithoutParens = withoutParens.toLowerCase().replace(/\s+/g, '');
    // Se il contenuto della parentesi è lo stesso del nome esterno (o viceversa)
    if (normalizedP1 === normalizedWithoutParens ||
        normalizedP1 === normalizedWithoutParens.replace('di', '').replace('e', '')) {
      return ''; // Rimuovi la parentesi se ripete il nome
    }
    return match;
  });

  // Rimuovi suffix (mix, max ~Xg) da Semi di Zucca e simili
  cleaned = cleaned.replace(/\s*\(mix[^)]*\)/gi, '');

  return cleaned.trim();
};

/** Ottiene il display unità per ingredienti specifici */
const getSpecialUnitDisplay = (portion: MealPortion): string | null => {
  const foodName = portion.foodName.toLowerCase();

  // Arance: 150g each - mostra numero intero + peso atteso reale
  if (foodName.includes('aranc')) {
    const count = Math.max(1, Math.round(portion.grams / 150));
    const totalWeight = Math.round(count * 150);
    return count === 1 ? `1 arancia (da ~${totalWeight}g)` : `${count} arance (da ~${totalWeight}g ciascuna)`;
  }

  // Pesche: 150g each - mostra numero intero + peso atteso reale
  // NB: 'pesch' (senza vocale finale) per matchare sia "pesca" che "pesche"
  if (foodName.includes('pesch')) {
    const count = Math.max(1, Math.round(portion.grams / 150));
    const totalWeight = Math.round(count * 150);
    return count === 1 ? `1 pesca (da ~${totalWeight}g)` : `${count} pesche (da ~${totalWeight}g ciascuna)`;
  }

  // Semi di chia: 12g each
  if (foodName.includes('chia') || foodName.includes('semi di chia')) {
    const count = Math.round(portion.grams / 12);
    return count > 0 ? (count === 1 ? '1 cucchiaio' : `${count} cucchiai`) : null;
  }

  // Banane: 120g each
  if (foodName.includes('banan')) {
    const count = Math.round(portion.grams / 120);
    return count > 0 ? (count === 1 ? '1 banana' : `${count} banane`) : null;
  }

  // Patate: 180g each
  // NB: 'patat' (senza vocale finale) per matchare sia "patata" che "patate"
  if (foodName.includes('patat')) {
    const count = Math.round(portion.grams / 180);
    return count > 0 ? (count === 1 ? '1 patata' : `${count} patate`) : null;
  }

  // Tofu: 150g per panetto (allineato a FOODS_DATABASE ID 35 unitWeight)
  if (foodName.includes('tofu')) {
    const count = Math.round(portion.grams / 150);
    return count > 0 ? (count === 1 ? '1 panetto' : `${count} panetti`) : null;
  }

  // Tempeh: 100g per panetto
  if (foodName.includes('tempeh')) {
    const count = Math.round(portion.grams / 100);
    return count > 0 ? (count === 1 ? '1 panetto' : `${count} panetti`) : null;
  }

  // Tonno in scatola: 80g per lattina (valore medio comune)
  // Forma ipofonica: 1 lattina, 2 lattite, 3 lattini
  if (foodName.includes('tonno') && !foodName.includes('salmone')) {
    const count = Math.max(1, Math.round(portion.grams / 80));
    if (count === 1) return '1 lattina';
    if (count >= 2 && count <= 9) return `${count} lattite`;
    return `${count} lattine`;
  }

  // Walnuts (noci): 5g each
  if (foodName.includes('noci') || foodName.includes('walnut')) {
    const count = Math.round(portion.grams / 5);
    return count > 0 ? (count === 1 ? '1 noce' : `${count} noci`) : null;
  }

  // Hazelnuts (nocciole): 5g each
  if (foodName.includes('nocciola') || foodName.includes('hazelnut')) {
    const count = Math.round(portion.grams / 5);
    return count > 0 ? (count === 1 ? '1 nocciola' : `${count} nocciole`) : null;
  }

  // Mandorle: 5g each
  if (foodName.includes('mandorl')) {
    const count = Math.round(portion.grams / FOOD_SPECIFIC_WEIGHTS.mandorle);
    return count > 0 ? (count === 1 ? '1 mandorla' : `${count} mandorle`) : null;
  }

  // Zucchine: 150g each
  if (foodName.includes('zucchin')) {
    const count = Math.round(portion.grams / FOOD_SPECIFIC_WEIGHTS.zucchine);
    return count > 0 ? (count === 1 ? '1 zucchina' : `${count} zucchine`) : null;
  }

  // Mais/Polenta: 100g porzione standard
  // NB: 'mais' non deve matchare "Mais dolce" (FODMAP medium, ID 234b) né "Mais fresco" (ID 96, tipo diverso):
  // solo "Polenta di mais" (ID 97) va etichettata come porzione di polenta.
  if (foodName.includes('polenta') || (foodName.includes('mais') && !foodName.includes('dolce') && !foodName.includes('fresco'))) {
    const count = Math.round(portion.grams / FOOD_SPECIFIC_WEIGHTS.polenta);
    return count > 0 ? (count === 1 ? '1 porzione di polenta di mais' : `${count} porzioni di polenta di mais`) : null;
  }

  // Lamponi: 20g each
  if (foodName.includes('lampon') || foodName.includes('raspberry')) {
    const count = Math.round(portion.grams / 20);
    return count > 0 ? (count === 1 ? '1 lamponi' : `${count} lamponi`) : null;
  }

  // Melanzane: 200g each
  // NB: 'melanzan' (senza vocale finale) per matchare sia "melanzana" che "melanzane"
  if (foodName.includes('melanzan')) {
    const count = Math.round(portion.grams / 200);
    return count > 0 ? (count === 1 ? '1 melanzana' : `${count} melanzane`) : null;
  }

  // Cioccolato: 10g per quadretto
  // NB: 'cioccolat' (senza vocale finale) per matchare "cioccolato", "cioccolata", "cioccolati"
  if (foodName.includes('cioccolat')) {
    const count = Math.round(portion.grams / 10);
    return count > 0 ? (count === 1 ? '1 quadretto' : `${count} quadretti`) : null;
  }

  // Petto di pollo / carne bianca: arrotonda a multipli di 10g
  // NB: 'pollo' e 'petto' matchano "pollo", "petti", "petto"
  if (foodName.includes('pollo') || foodName.includes('petto')) {
    const rounded = Math.round(portion.grams / 10) * 10;
    return rounded > 0 ? `${rounded}g` : null;
  }

  // Pane integrale / pane: fette con peso atteso (50g per fetta)
  if (foodName.includes('pane') && !foodName.includes('senza glutine')) {
    const count = Math.round(portion.grams / 50);
    return count > 0 ? (count === 1 ? '1 fetta' : `${count} fette`) : null;
  }

  return null;
};

/** Get unit display for copy operation (special handling for specific foods) */
export const getUnitDisplay = (portion: MealPortion): string => {
  const specialDisplay = getSpecialUnitDisplay(portion);
  if (specialDisplay) {
    return specialDisplay;
  }

  if (portion.unit && portion.unitValue !== undefined) {
    const label = unitLabels[portion.unit] || portion.unit;
    return `${portion.unitValue} ${label}`;
  }
  return `${portion.grams}g`;
};

/**
 * Formattazione nome + quantità di una porzione per la visualizzazione nel diario.
 * Gestisce i casi speciali richiesti dall'utente:
 * - Patate/arance/melanzane/peperoni: numero intero + peso atteso reale (da ~Xg)
 * - Cioccolato: quadretti invece di grammi
 * - Petto di pollo: arrotondato a multipli di 10g (no precisione al grammo)
 * - Tempeh/tofu/banane/pasta/olive/sesamo: etichette specifiche
 *
 * @param p - La porzione da formattare
 * @param fmtAmount - Funzione per formattare la quantità base (formatAmount o getUnitDisplay)
 */
export const formatPortionDisplay = (
  p: MealPortion,
  fmtAmount: (portion: MealPortion) => string
): { displayName: string; amountStr: string } => {
  const cleanName = cleanFoodName(p.foodName);
  const lower = p.foodName.toLowerCase();
  let displayName = cleanName;
  let amountStr = fmtAmount(p);

  // Patata: numero intero + peso atteso reale (da ~Xg)
  // NB: 'patat' (senza vocale finale) per matchare sia "patata" che "patate"
  if (lower.includes('patat')) {
    const count = Math.max(1, Math.round(p.grams / 180));
    const unitLabel = count === 1 ? '1 patata' : `${count} patate`;
    amountStr = `${unitLabel} (da ~${p.grams}g)`;
  }
  // Melanzane: numero intero + peso atteso reale
  else if (lower.includes('melanzan')) {
    const count = Math.max(1, Math.round(p.grams / 200));
    const unitLabel = count === 1 ? '1 melanzana' : `${count} melanzane`;
    amountStr = `${unitLabel} (da ~${p.grams}g)`;
  }
  // Arance: numero intero + peso atteso reale
  else if (lower.includes('aranc')) {
    const count = Math.max(1, Math.round(p.grams / 150));
    const totalWeight = Math.round(count * 150);
    amountStr = count === 1 ? `1 arancia (da ~${totalWeight}g)` : `${count} arance (da ~${totalWeight}g ciascuna)`;
  }
  // Peperoni: numero intero + peso atteso reale
  // NB: 'peperon' (senza vocale finale) per matchare sia "peperone" che "peperoni"
  else if (lower.includes('peperon')) {
    const count = Math.max(1, Math.round(p.grams / 150));
    amountStr = `${count === 1 ? '1 peperone' : `${count} peperoni`} (da ~${p.grams}g)`;
  }
  // Cioccolato: quadretti invece di grammi (10g per quadretto)
  else if (lower.includes('cioccolat')) {
    const count = Math.max(1, Math.round(p.grams / 10));
    amountStr = `${count === 1 ? '1 quadretto' : `${count} quadretti`} (da ~${p.grams}g)`;
  }
  // Petto di pollo / carne bianca: arrotonda a multipli di 10g (no precisione al grammo)
  else if (lower.includes('pollo') || lower.includes('petto')) {
    const rounded = Math.round(p.grams / 10) * 10;
    amountStr = `~${rounded}g`;
  }
  // Tempeh/Tofu: (da ~Xg) alla fine della quantità
  else if (lower.includes('tempeh') || lower.includes('tofu')) {
    const weight = lower.includes('tempeh') ? 100 : 150; // Allineato a FOODS_DATABASE ID 35 unitWeight
    amountStr = `${amountStr} (da ~${weight}g)`;
  }
  // Tonno in scatola: 80g per lattina, mostra peso reale della lattina
  // Forma ipofonica italiana: 1 lattina, 2 lattite, 3 lattini
  else if (lower.includes('tonno') && !lower.includes('salmone')) {
    const count = Math.max(1, Math.round(p.grams / 80));
    const totalWeight = Math.round(count * 80);
    const tonnoLabel = count === 1 ? '1 lattina' : count <= 9 ? `${count} lattite` : `${count} lattine`;
    amountStr = `${tonnoLabel} (~${totalWeight}g)`;
  }
  // Banane: "banana verde" con peso atteso
  else if (lower.includes('banan')) {
    const bananaCount = Math.max(1, Math.round(p.grams / 120));
    amountStr = `${bananaCount === 1 ? '1 banana' : `${bananaCount} banane`} (da ~120g)`;
  }
  // Pasta: aggiungi peso atteso crudo
  else if (lower.includes('pasta')) {
    amountStr = `${amountStr} (da ~75g crudo)`;
  }
  // Pane: aggiungi peso atteso fetta (50g)
  else if (lower.includes('pane') && !lower.includes('senza glutine')) {
    amountStr = `${amountStr} (da ~50g)`;
  }
  // Zucchine: numero intero + peso atteso reale (150g each)
  else if (lower.includes('zucchin')) {
    const count = Math.max(1, Math.round(p.grams / 150));
    const unitLabel = count === 1 ? '1 zucchina' : `${count} zucchine`;
    const totalWeight = Math.round(count * 150);
    amountStr = `${unitLabel} (da ~${totalWeight}g)`;
  }
  // Gallette di riso: ~10g l'una singola gallette
  else if (lower.includes('gallette') && lower.includes('riso')) {
    const singleGalletteWeight = 10;
    const count = Math.max(1, Math.round(p.grams / singleGalletteWeight));
    const unitLabel = count === 1 ? '1 gallette' : `${count} gallette`;
    const totalWeight = Math.round(count * singleGalletteWeight);
    amountStr = `${unitLabel} (da ~${totalWeight}g)`;
  }
  // Avena (fiocchi, frollo o plain): arrotonda a multipli di 5g
  else if (lower.includes('avena')) {
    const rounded = Math.round(p.grams / 5) * 5;
    amountStr = `${rounded}g`;
  }
  // Olive: separa verdi/nere
  else if (lower.includes('oliva')) {
    const hasVerde = lower.includes('verde');
    const hasNera = lower.includes('nera');
    if (hasVerde && hasNera) {
      displayName = `${cleanName} (verdi e nere)`;
    } else if (hasVerde) {
      displayName = `${cleanName} (verdi)`;
    } else if (hasNera) {
      displayName = `${cleanName} (nera)`;
    }
  }
  // Olio di sesamo / Tahina: separa
  else if (lower.includes('sesamo') || lower.includes('tahina')) {
    if (lower.includes('olio')) {
      displayName = `${cleanName} (olio di sesamo)`;
    } else if (lower.includes('tahina')) {
      displayName = `${cleanName} (tahina)`;
    }
  }

  return { displayName, amountStr };
};

/** Mapping fasi dieta in italiano */
const PHASE_LABELS_IT: Record<DietPhase, string> = {
  phase0: 'Fase 0 - Preparazione',
  'phase0-pre-start': 'Nessuna fase in atto',
  phase1: 'Fase 1 - Eliminazione',
  phase2: 'Fase 2 - Reintroduzione',
  phase3: 'Fase 3 - Personalizzazione',
};

/** Formattazione tutti i pasti di una giornata per copia */
export const formatAllMealsForCopy = (
  currentDay: DayPlan,
  dayNameMap: Record<string, string>,
  options?: { useReadableUnits?: boolean }
): string => {
  const fmtAmount = options?.useReadableUnits ? getUnitDisplay : formatAmount;

  // Ottieni la fase del giorno
  const phaseLabel = PHASE_LABELS_IT[currentDay.phase] || 'Fase 0 - Preparazione';

  let fullText = `📋 PASTI GIORNALIERI - ${currentDay.date}\n`;
  fullText += `📅 ${phaseLabel}\n\n`;

  // Aggiungi informazioni sui pasti al giorno
  const mealCount = currentDay.meals?.length ?? 0;
  const mealCountText = mealCount > 0 ? ` (${mealCount} pasti)` : '';
  fullText += `📊 Pasti al giorno${mealCountText}\n`;

  currentDay.meals.forEach(meal => {
    const mealDisplayName = dayNameMap[meal.key] || meal.key;
    fullText += `${mealDisplayName}:\n`;

    // Filtra porzioni con quantità zero (nessun "0 cucchiai", "0 fette", ecc.)
    meal.portions
      .filter(p => !isZeroPortion(p))
      .forEach(p => {
        const { displayName, amountStr } = formatPortionDisplay(p, fmtAmount);
        // Integra kcal per ingrediente (non arrotondato, valore preciso)
        const portionKcal = Math.round(p.nutrition.calories);
        fullText += `  - ${displayName}: ${amountStr} · ${portionKcal} kcal\n`;
      });

    const nutritionStr = [
      `${formatNum(meal.totalNutrition.calories)} kcal`,
      `${formatNum(meal.totalNutrition.protein, 1)}g proteine`,
      `${formatNum(meal.totalNutrition.carbs, 1)}g carboidrati`,
      `${formatNum(meal.totalNutrition.fat, 1)}g grassi`,
      `${formatNum(meal.totalNutrition.fiber, 1)}g fibre`,
      `${formatNum(meal.totalNutrition.sodium, 1)}mg sodio`,
    ].join(', ');

    fullText += `  Totale: ${nutritionStr}\n\n`;
  });

  // Add daily totals
  fullText += `========================================\n`;
  fullText += `TOTALE GIORNO:\n`;

  const dailyTotalsStr = [
    `${formatNum(currentDay.dailyTotals.calories)} kcal`,
    `${formatNum(currentDay.dailyTotals.protein, 1)}g proteine`,
    `${formatNum(currentDay.dailyTotals.carbs, 1)}g carboidrati`,
    `${formatNum(currentDay.dailyTotals.fat, 1)}g grassi`,
    `${formatNum(currentDay.dailyTotals.fiber, 1)}g fibre`,
    `${formatNum(currentDay.dailyTotals.sodium, 1)}mg sodio`,
  ].join(', ');

  fullText += `  ${dailyTotalsStr}`;

  return fullText;
};

/** Formattazione pasto singolo per copia */
export const formatMealForCopy = (
  meal: GeneratedMeal,
  mealDisplayName: string,
  phase?: DietPhase
): string => {
  const phaseLine = phase ? `📅 ${PHASE_LABELS_IT[phase] || PHASE_LABELS_IT['phase0-pre-start']}\n` : '';
  
  const ingredientsList = meal.portions
    .filter(p => !isZeroPortion(p))
    .map(p => {
      const { displayName, amountStr } = formatPortionDisplay(p, getUnitDisplay);
      // Integra kcal per ingrediente (non arrotondato, valore preciso)
      const portionKcal = Math.round(p.nutrition.calories);
      return `  - ${displayName}: ${amountStr} · ${portionKcal} kcal`;
    }).join('\n');

  const nutritionStr = [
    `${formatNum(meal.totalNutrition.calories)} kcal`,
    `${formatNum(meal.totalNutrition.protein, 1)}g proteine`,
    `${formatNum(meal.totalNutrition.carbs, 1)}g carboidrati`,
    `${formatNum(meal.totalNutrition.fat, 1)}g grassi`,
    `${formatNum(meal.totalNutrition.fiber, 1)}g fibre`,
    `${formatNum(meal.totalNutrition.sodium, 1)}mg sodio`,
  ].join(', ');

  return `${phaseLine}${mealDisplayName}\n${ingredientsList}\n  Totale: ${nutritionStr}`;
};