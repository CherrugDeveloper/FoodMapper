import type { Micro } from './foodsData';
import type { MedicationKey } from './medicationWarnings';

export type HealthCondition =
  | 'celiac'
  | 'diabetes_type1'
  | 'diabetes_type2'
  | 'hypertension'
  | 'pregnancy'
  | 'hypothyroidism'
  | 'hyperthyroidism'
  | 'menopause'
  | 'pcos'
  | 'lactose_intolerant';

export type AllergenKey =
  | 'gluten'
  | 'crustaceans'
  | 'eggs'
  | 'fish'
  | 'peanuts'
  | 'soy'
  | 'milk'
  | 'tree_nuts'
  | 'celery'
  | 'mustard'
  | 'sesame'
  | 'lupins'
  | 'sulphites';

export type DietGoal = 'maintenance' | 'deficit' | 'surplus';

// Tipo per l'approccio di generazione del piano di allenamento
export type PlanGenerationApproach = 'linear' | 'periodized' | 'autoregulated';

export interface UserData {
  weightKg: number;
  heightCm: number;
  ageYears: number;
  biologicalSex: 'male' | 'female';
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
  ibsType: 'IBS-D' | 'IBS-C' | 'IBS-M' | 'unknown' | 'none';
  conditions: HealthCondition[];
  allergens?: AllergenKey[];
  medications?: string; // Legacy free-text field for backward compatibility
  structuredMedications?: StructuredMedication[]; // New structured medication data
  bioHacking?: boolean;
  dietGoal?: DietGoal;
  mealCount?: number;
  // Workout settings
  workoutGoal?: 'weight_loss' | 'muscle_gain' | 'maintenance' | 'health' | 'endurance';
  workoutPreferences?: ('cardio' | 'strength' | 'yoga' | 'mixed')[];
  workoutEquipment?: import('./workoutData').EquipmentType[];
  workoutDaysPerWeek?: number;
  workoutSessionDurationMin?: number;
  workoutIntensity?: 'low' | 'moderate' | 'high';
  workoutFocusAreas?: string[];
  workoutCompensateCalories?: boolean;
  workoutWeeks?: number;  // Numero settimane piano (default 4, max 20)
  planGenerationApproach?: PlanGenerationApproach;
  selectedCategories?: string[]; // Filtri per categoria esercizi (back, chest, cardio, ecc.)
  selectedMuscles?: string[]; // Filtri per muscoli target (abs, biceps, ecc.)
}

export interface StructuredMedication {
  key: MedicationKey;
  brand: string;
  dose: number;
  unit: 'mg' | 'mcg' | 'UI';
  frequency: 'once_daily' | 'twice_daily' | 'three_times_daily' | 'four_times_daily' | 'as_needed';
  time: string; // HH:MM format
}

export interface NutritionalResults {
  proteins: number;
  fats: number;
  carbs: number;
  fiber: number;
  waterLiters: number;
  estimatedTotalEnergyKcal: number;
  /** Calorie target after diet-goal adjustment (may differ from estimated TDEE) */
  targetCaloriesKcal: number;
  recommendations: string; // chiave i18n (ibs_rec_*), non testo localizzato
  conditionNotes: HealthCondition[];
  // Fabbisogni giornalieri per microelementi (valori medi adulti)
  micronutrients: Record<Micro, number>;
}

const GOAL_ADJUSTMENTS: Record<DietGoal, number> = {
  maintenance: 0,
  deficit: -500,
  surplus: +300
};

export function calculateNutritionalNeeds(data: UserData, burnedCalories: number = 0): NutritionalResults {
  console.log('[DEBUG NUTRITION ENGINE] calculateNutritionalNeeds called');
  console.log('[DEBUG NUTRITION ENGINE] data:', JSON.stringify(data, null, 2));
  console.log('[DEBUG NUTRITION ENGINE] burnedCalories:', burnedCalories);
  const { weightKg, heightCm, ageYears, biologicalSex, activityLevel, ibsType } = data;
  console.log('[DEBUG NUTRITION ENGINE] Extracted - weightKg:', weightKg, 'heightCm:', heightCm, 'ageYears:', ageYears, 'biologicalSex:', biologicalSex, 'activityLevel:', activityLevel, 'ibsType:', ibsType);
  const conditions = data.conditions ?? [];
  console.log('[DEBUG NUTRITION ENGINE] conditions:', conditions);
  const dietGoal: DietGoal = data.dietGoal ?? 'maintenance';
  console.log('[DEBUG NUTRITION ENGINE] dietGoal:', dietGoal);

  // Calcolo del Metabolismo Basale (Mifflin-St Jeor)
  const bmr = biologicalSex === 'male'
    ? 10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * ageYears - 161;

  const palMultipliers = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725
  };

  const activityMultiplier = palMultipliers[activityLevel] || 1.2;
  let estimatedTdee = bmr * activityMultiplier;

  // Target proteico ottimizzato (linee guida ISSN)
  let proteinPerKg: number;
  if (conditions.includes('pregnancy')) {
    proteinPerKg = 1.8; // Increased from 1.6 to 1.8 g/kg
  } else if (activityLevel === 'very_active') {
    proteinPerKg = 2.0;
  } else {
    proteinPerKg = 1.6;
  }
  // Bio hacking: leggero aumento proteico per sintesi e sazietà
  if (data.bioHacking) {
    proteinPerKg = Math.min(proteinPerKg + 0.15, 2.2);
  }
  const targetProteinsGrams = Math.round(weightKg * proteinPerKg);

  // Target grassi essenziali: 0.9g/kg come raccomandazione generale
  const fatPerKg = 0.9;
  const targetFatsGrams = Math.round(weightKg * fatPerKg);

  // Calcolo idratazione (35ml per kg)
  let targetWaterLiters = Number(((weightKg * 35) / 1000).toFixed(2));

  // Chiave i18n della raccomandazione per sottotipo IBS
  // Normalizza ibsType per gestire case diversi
  const normalizedIbsType = ibsType?.toUpperCase().trim();
  const isIBSD = normalizedIbsType === 'IBS-D' || normalizedIbsType === 'IBSD';
  
  // Genera la chiave di raccomandazione usando il valore normalizzato
  // per garantire coerenza con il case-insensitive matching
  // - 'none' -> 'ibs_rec_none'
  // - 'unknown' -> 'ibs_rec_unknown'
  // - 'IBS-D'/'IBS-C'/'IBS-M' -> 'ibs_rec_d'/'ibs_rec_c'/'ibs_rec_m'
  // - 'IBS-D'/'IBSD' (compact) -> 'ibs_rec_d'
  const ibsRecommendationKey = ibsType === 'none'
    ? 'ibs_rec_none'
    : `ibs_rec_${normalizedIbsType === 'UNKNOWN' ? 'unknown' : normalizedIbsType.slice(-1).toLowerCase()}`;

  // Fabbisogni giornalieri per microelementi (valori RDA medi per adulti)
  // Adattamenti basati su sesso, età e condizioni
  const isFemale = biologicalSex === 'female';
  const isAdult = ageYears >= 19;

  // Condizioni specifiche
  const isPregnant = conditions.includes('pregnancy');
  const isHypothyroid = conditions.includes('hypothyroidism');
  const isHyperthyroid = conditions.includes('hyperthyroidism');
  const isMenopause = conditions.includes('menopause');

  // Adattamenti calorici per condizioni mediche (applicati al TDEE stimato)
  if (isPregnant) {
    estimatedTdee += 300;
  }

  if (isHypothyroid) {
    estimatedTdee *= 0.93; // Riduce il TDEE del ~7%
  }

  if (isHyperthyroid) {
    estimatedTdee *= 1.07; // Aumenta il TDEE del ~7%
  }

  if (isMenopause) {
    estimatedTdee *= 0.95; // Riduce leggermente il TDEE (~5%)
  }

  // Minimum calorie limits for safety
  const minCalories = biologicalSex === 'female' ? 1200 : 1500;
  if (estimatedTdee < minCalories) {
    estimatedTdee = minCalories;
  }

  // Applica obiettivo dietetico scelto (deficit/isocalorico/surplus)
  let targetCalories = estimatedTdee + GOAL_ADJUSTMENTS[dietGoal];
  
  // Aggiungi calorie bruciate dal workout se specificato (compensazione)
  if (burnedCalories > 0) {
    targetCalories += burnedCalories;
  }
  
  // Arrotondamento per obiettivo: deficit al ribasso, surplus al rialzo, maintenance al più vicino
  if (dietGoal === 'deficit') {
    targetCalories = Math.floor(targetCalories / 50) * 50;
  } else if (dietGoal === 'surplus') {
    targetCalories = Math.ceil(targetCalories / 50) * 50;
  } else {
    targetCalories = Math.round(targetCalories / 50) * 50;
  }
  
  // Minimo calorico DOPO arrotondamento
  if (targetCalories < minCalories) {
    targetCalories = minCalories;
  }

  // Carboidrati per differenza energetica sul target calorico finale
  const proteinCalories = targetProteinsGrams * 4;
  const fatCalories = targetFatsGrams * 9;
  const remainingCalories = targetCalories - (proteinCalories + fatCalories);
  const targetCarbsGrams = Math.round(remainingCalories > 0 ? remainingCalories / 4 : 100);

  // Recalculate fiber con le calorie stimate (TDEE, non obiettivo dietetico)
  let targetFiberGrams = Math.round((estimatedTdee / 1000) * 14);
  if (targetFiberGrams < 25) targetFiberGrams = 25;
  // Nel diabete (entrambi i tipi) il target fibra va verso il limite alto: migliora il controllo glicemico
  if ((conditions.includes('diabetes_type1') || conditions.includes('diabetes_type2')) && targetFiberGrams < 30) targetFiberGrams = 30;
  // PCOS: stesso approccio del diabete per controllo insulina
  if (conditions.includes('pcos') && targetFiberGrams < 30) targetFiberGrams = 30;
  // IBS-D: riduce il target fibra per evitare eccesso fermentazione (fase eliminazione)
  if (isIBSD && targetFiberGrams > 25) targetFiberGrams = 25;
  if (targetFiberGrams > 35) targetFiberGrams = 35;

  // IBS-D: lower sodium target to ~2000mg/day (normal intake ~5g salt)
  // Per IBS-D, la linea guida clinica indica un apporto normale di sodio
  // intorno ai 2000mg/giorno, non una restrizione severa
  const sodiumTarget = isIBSD ? 2000 : 2300;

  // Fabbisogni giornalieri per microelementi (valori RDA medi per adulti)
  // Adattamenti basati su sesso, età e condizioni
  const micronutrients: Record<Micro, number> = {
    potassium: 3500,  // mg (AI Adequate Intake)
    magnesium: isAdult ? (isFemale ? 310 : 400) : (isFemale ? 240 : 410), // mg
    calcium: isAdult ? (isFemale ? 1000 : 1000) : (isFemale ? 1300 : 1300), // mg
    iron: isAdult ? (isFemale ? 18 : 8) : (isFemale ? 15 : 11), // mg
    zinc: isAdult ? (isFemale ? 8 : 11) : (isFemale ? 9 : 11), // mg
    folate: 400,  // µg DFE
    vitamin_a: isAdult ? (isFemale ? 700 : 900) : (isFemale ? 700 : 900), // µg RAE
    vitamin_c: isAdult ? 90 : 75, // mg
    vitamin_d: 15, // µg (AI)
    vitamin_e: 15, // mg
    b12: 2.4, // µg
    omega3: 1000, // mg EPA+DHA (raccomandazione minima)
    selenium: 55, // µg
    iodine: 150, // µg
    sodium: sodiumTarget, // mg (UL / limite prudenziale) - IBS-D = 2000mg
    vitamin_k: isAdult ? (isFemale ? 90 : 120) : 60, // µg
    vitamin_b6: isAdult ? 1.3 : 1.0, // mg
    manganese: isAdult ? (isFemale ? 1.8 : 2.3) : 1.6, // mg
    copper: 0.9, // mg
    phosphorus: 700 // mg
  };

  // Adjust micronutrients for pregnancy
  if (isPregnant) {
    micronutrients.folate = 600; // Increased folate for pregnancy
    micronutrients.iron = 27;    // Increased iron for pregnancy
    micronutrients.calcium = 1300; // Increased calcium for pregnancy
    micronutrients.iodine = 220;   // Increased iodine for pregnancy
  }

  // Adjust micronutrients for thyroid conditions
  if (isHypothyroid || isHyperthyroid) {
    // Hypothyroidism often benefits from increased selenium and zinc
    // But we need to be careful with iodine (too much can be harmful)
    micronutrients.iodine = 150; // Keep standard, but note food recommendations should avoid excess
    micronutrients.selenium = 70; // Slightly increased selenium
    micronutrients.zinc = isAdult ? (isFemale ? 10 : 13) : (isFemale ? 10 : 13); // Slightly increased zinc
  }

  // Menopausa: incremento calcio/vitamina D per salute ossea
  if (isMenopause) {
    micronutrients.calcium = 1200;
    micronutrients.vitamin_d = 20;
  }

  // Adeguamenti basati sui farmaci strutturati (structuredMedications)
  const structuredMeds = data.structuredMedications ?? [];
  structuredMeds.forEach(med => {
    switch (med.key) {
      case 'proton_pump_inhibitors':
        // Aumenta fabbisogno Vitamina B12 (+20%), Magnesio (+15%), Calcio (+10%)
        micronutrients.b12 = Number((micronutrients.b12 * 1.20).toFixed(2));
        micronutrients.magnesium = Math.round(micronutrients.magnesium * 1.15);
        micronutrients.calcium = Math.round(micronutrients.calcium * 1.10);
        break;

      case 'metformin':
        // Aumenta fabbisogno Vitamina B12 (+25%) e Folati (+15%)
        micronutrients.b12 = Number((micronutrients.b12 * 1.25).toFixed(2));
        micronutrients.folate = Math.round(micronutrients.folate * 1.15);
        break;

      case 'diuretics':
        // Aumenta fabbisogno Potassio (+25%), Magnesio (+20%) e Acqua minima consigliata (+0.5L/die)
        micronutrients.potassium = Math.round(micronutrients.potassium * 1.25);
        micronutrients.magnesium = Math.round(micronutrients.magnesium * 1.20);
        targetWaterLiters = Number((targetWaterLiters + 0.5).toFixed(2));
        break;

      case 'levothyroxine':
        // Raccomandazione assunzione a digiuno lontano da pasti ricchi di calcio o soia
        break;

      case 'statins':
        // Suggerisce attenzione al CoQ10 e idratazione
        break;

      default:
        break;
    }
  });

  return {
    proteins: targetProteinsGrams,
    fats: targetFatsGrams,
    carbs: targetCarbsGrams,
    fiber: targetFiberGrams,
    waterLiters: targetWaterLiters,
    estimatedTotalEnergyKcal: estimatedTdee,
    targetCaloriesKcal: targetCalories,
    recommendations: ibsRecommendationKey,
    conditionNotes: conditions,
    micronutrients
  };
}