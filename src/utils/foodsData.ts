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

export type Micro =
  | 'potassium'
  | 'magnesium'
  | 'calcium'
  | 'iron'
  | 'zinc'
  | 'folate'
  | 'vitamin_a'
  | 'vitamin_c'
  | 'vitamin_d'
  | 'vitamin_e'
  | 'b12'
  | 'omega3'
  | 'selenium'
  | 'iodine'
  | 'sodium'
  | 'vitamin_k'
  | 'vitamin_b6'
  | 'manganese'
  | 'copper'
  | 'phosphorus';

export type MicroDetailKey = Micro;

/** Amminoacidi essenziali (g per 100g) */
export type AminoAcidKey =
  | 'histidine'
  | 'isoleucine'
  | 'leucine'
  | 'lysine'
  | 'methionine'
  | 'phenylalanine'
  | 'threonine'
  | 'tryptophan'
  | 'valine';

export interface FoodNutrition {
  calories: number;
  protein: number; // g
  carbs: number;   // g
  fat: number;    // g
  fiber: number;   // g
  sugar?: number;   // g - zuccheri totali (opzionale)
  sodium?: number;   // mg - sodio (opzionale perché non tutti gli alimenti lo hanno)
  // Micronutrients per 100g (estimated values)
  micronutrients?: {
    potassium?: number;       // mg
    magnesium?: number;       // mg
    calcium?: number;         // mg
    iron?: number;            // mg
    zinc?: number;            // mg
    folate?: number;          // µg
    vitamin_a?: number;       // µg RAE
    vitamin_c?: number;       // mg
    vitamin_d?: number;       // µg
    vitamin_e?: number;       // mg
    b12?: number;             // µg
    omega3?: number;          // mg
    selenium?: number;        // µg
    iodine?: number;          // µg
    sodium?: number;          // mg (in micronutrients, not nutrition.sodium)
    vitamin_k?: number;       // µg
    vitamin_b6?: number;      // mg
    manganese?: number;       // mg
    copper?: number;          // mg
    phosphorus?: number;      // mg
  };
  // Micronutrients totali per 100g (densità)
  potassium?: number;       // mg
  magnesium?: number;       // mg
  calcium?: number;         // mg
  iron?: number;            // mg
  zinc?: number;            // mg
  folate?: number;          // µg
  vitamin_a?: number;       // µg RAE
  vitamin_c?: number;       // mg
  vitamin_d?: number;       // µg
  vitamin_e?: number;       // mg
  b12?: number;             // µg
  omega3?: number;          // mg
  selenium?: number;        // µg
  iodine?: number;          // µg
  vitamin_k?: number;       // µg
  vitamin_b6?: number;      // mg
  manganese?: number;       // mg
  copper?: number;          // mg
  phosphorus?: number;      // mg
}

export interface FodmapGroupDetail {
  level: 'low' | 'medium' | 'high';
  amountGrams?: number;
  thresholdGrams?: number;
  portionDependent: boolean;
  sourceOrNote: string;
}

export type CostCategory = 'low' | 'medium' | 'high';

export interface FoodItem {
  id: string;
  name: string;
  category: 'Carboidrati/Cereali' | 'Proteine/Formaggi' | 'Verdura' | 'Frutta' | 'Condimenti/Altro';
  fodmapLevel: 'low' | 'medium' | 'high';
  triggerGroup?: 'Fruttani' | 'Lattosio' | 'Fruttosio' | 'Galattani' | 'Polioli';
  alternative?: string;
  /** Allergeni presenti nell'alimento (chiavi normalizzate) */
  allergens?: AllergenKey[];
  /** Mesi (1-12) di disponibilità tipica del prodotto fresco in ambito mediterraneo. Omesso = disponibile tutto l'anno (conserve, essiccati, allevamento, importazione continua). */
  months?: number[];
  /** Valori nutrizionali indicativi per 100g di parte edibile */
  nutrition: FoodNutrition;
  /** Oligoelementi/micronutrients di cui l'alimento è fonte rilevante */
  micros?: Micro[];
  /** Dettaglio quantitativo dei micronutrients per 100g */
  microDetails?: Partial<Record<MicroDetailKey, number>>;
  /** Dettagli FODMAP completi per gruppo */
  fodmapDetails?: Partial<Record<'fructans' | 'galactans' | 'lactose' | 'fructose' | 'sorbitol' | 'mannitol', FodmapGroupDetail>>;
  /** Tipi di pasto adatti per questo alimento (determina da quale slot può essere usato) */
  mealSuitability?: 'breakfast' | 'snack' | 'lunch_dinner' | 'any' | ('breakfast' | 'snack' | 'lunch_dinner' | 'any')[];
  /** Profilo di sapore: dolce, salato o neutro */
  flavor?: 'sweet' | 'savory' | 'neutral';
  /** Sottocategoria per matching culinario (es. 'grain', 'protein', 'fat', 'dairy', 'vegetable', 'fruit', 'spice', 'condiment') */
  subCategory?: string;
  /** Categoria di costo per sostenibilità economica */
  costCategory?: CostCategory;
  /** Prezzo stimato in € per 100g (valore realistico basato su prezzi medioitaliani) */
  pricePer100g?: number;
  /** Peso unitario in grammi per alimenti con unità specifiche (es. 50g per uovo, 125g per tofu panetto, 5g per noce) */
  unitWeight?: number;
  /** URL immagine rappresentativa dell'alimento */
  imageUrl?: string;
  /** Contenuto dei 9 amminoacidi essenziali in grammi per 100g di parte edibile */
  aminoacids?: Partial<Record<AminoAcidKey, number>>;
}

export const FOODS_DATABASE: FoodItem[] = [
  // ==================== CEREALI E CARBOIDRATI ====================
  // Cereali principali
  { id: '1', name: 'Pane di Frumento / Pasta comune', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Riso, avena, quinoa o prodotti certificati Gluten-Free', allergens: ['gluten'], nutrition: { calories: 290, protein: 9, carbs: 55, fat: 2, fiber: 3, sugar: 2, micronutrients: { iron: 2.5, folate: 35, sodium: 400, phosphorus: 120 } }, micros: ['iron', 'folate'], microDetails: { iron: 2.5, folate: 35, sodium: 400, phosphorus: 120 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'bread', costCategory: 'high', pricePer100g: 0.40 },
  { id: '2', name: 'Riso Bianco', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 360, protein: 6.7, carbs: 80, fat: 0.4, fiber: 1.3, sugar: 0.1, micronutrients: { magnesium: 25, sodium: 5, phosphorus: 95 } }, micros: ['magnesium'], microDetails: { magnesium: 25, sodium: 5, phosphorus: 95 }, mealSuitability: ['lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.30 },
  { id: '94', name: 'Riso Integrale', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 360, protein: 6.7, carbs: 80, fat: 0.4, fiber: 1.3, sugar: 0.1, micronutrients: { magnesium: 25, sodium: 5, phosphorus: 95 } }, micros: ['magnesium'], microDetails: { magnesium: 25, sodium: 5, phosphorus: 95 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '3', name: 'Avena in fiocchi', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 389, protein: 16.9, carbs: 66, fat: 6.9, fiber: 10.6, sugar: 1, micronutrients: { magnesium: 177, iron: 4.7, zinc: 4, sodium: 2, phosphorus: 523, copper: 0.6, manganese: 4 } }, micros: ['magnesium', 'iron', 'zinc'], microDetails: { magnesium: 177, iron: 4.7, zinc: 4, sodium: 2, phosphorus: 523, copper: 0.6, manganese: 4 }, mealSuitability: 'breakfast', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.30 },
  { id: '15', name: 'Quinoa', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 368, protein: 14.1, carbs: 64, fat: 6.1, fiber: 7, sugar: 3, micronutrients: { magnesium: 197, iron: 2.8, folate: 184, sodium: 5, phosphorus: 457, zinc: 3.1, manganese: 2 } }, micros: ['magnesium', 'iron', 'folate'], microDetails: { magnesium: 197, iron: 2.8, folate: 184, sodium: 5, phosphorus: 457, zinc: 3.1, manganese: 2 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.50 },
  { id: '17', name: 'Grano Saraceno', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 343, protein: 13.3, carbs: 71.5, fat: 3.4, fiber: 10, sugar: 2, micronutrients: { magnesium: 231, iron: 2.2, sodium: 1, phosphorus: 347, copper: 1.1, manganese: 1.3 } }, micros: ['magnesium', 'iron'], microDetails: { magnesium: 231, iron: 2.2, sodium: 1, phosphorus: 347, copper: 1.1, manganese: 1.3 }, mealSuitability: 'any', flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.20 },
  { id: '95', name: 'Pane senza glutine', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 260, protein: 5, carbs: 48, fat: 5, fiber: 4, sugar: 3, micronutrients: { iron: 1.5, sodium: 300, phosphorus: 90, folate: 15 } }, micros: ['iron'], microDetails: { iron: 1.5, sodium: 300, phosphorus: 90, folate: 15 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'bread', costCategory: 'high', pricePer100g: 2.50 },
  { id: '96', name: 'Mais fresco', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 96, protein: 3.3, carbs: 21, fat: 1.7, fiber: 5.4, sugar: 2, micronutrients: { magnesium: 20, sodium: 2, phosphorus: 98, folate: 49 } }, micros: ['magnesium', 'folate'], microDetails: { magnesium: 20, sodium: 2, phosphorus: 98, folate: 49 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.50 },
  { id: '97', name: 'Polenta di mais', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 365, protein: 9.4, carbs: 74, fat: 4.7, fiber: 7.3, sugar: 1, micronutrients: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 } }, micros: ['magnesium'], microDetails: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', unitWeight: 100, pricePer100g: 0.40 },
  { id: '98', name: 'Pasta senza glutine', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 260, protein: 5, carbs: 48, fat: 5, fiber: 4, sugar: 2, micronutrients: { iron: 1.5, sodium: 300, phosphorus: 90, folate: 15 } }, micros: ['iron'], microDetails: { iron: 1.5, sodium: 300, phosphorus: 90, folate: 15 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'pasta', costCategory: 'high', pricePer100g: 2.00 },
  { id: '45', name: 'Tagliatelle di Shirataki (konjac)', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 10, protein: 0.2, carbs: 0.2, fat: 0, fiber: 2.7, sugar: 0, micronutrients: { calcium: 20, sodium: 10 } }, micros: ['calcium'], microDetails: { calcium: 20, sodium: 10 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'pasta', costCategory: 'medium', pricePer100g: 3.00 },
  { id: '46', name: 'Farro perlato', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Orzo decorticato, avena o riso integrale', allergens: ['gluten'], nutrition: { calories: 340, protein: 14, carbs: 70, fat: 2, fiber: 8, sugar: 2, micronutrients: { magnesium: 115, iron: 3.6, zinc: 3.2, phosphorus: 380, sodium: 5 } }, micros: ['magnesium', 'iron', 'zinc'], microDetails: { magnesium: 115, iron: 3.6, zinc: 3.2, phosphorus: 380, sodium: 5 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '107', name: 'Mais giallo (ricerba)', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 96, protein: 3.3, carbs: 21, fat: 1.7, fiber: 5.4, sugar: 2, micronutrients: { magnesium: 20, sodium: 2, phosphorus: 98, folate: 49 } }, micros: ['magnesium', 'folate'], microDetails: { magnesium: 20, sodium: 2, phosphorus: 98, folate: 49 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '108', name: 'Amaranto', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 371, protein: 14, carbs: 65, fat: 6.4, fiber: 7, sugar: 1, micronutrients: { magnesium: 181, iron: 3.7, folate: 161 } }, micros: ['magnesium', 'iron', 'folate'], microDetails: { magnesium: 181, iron: 3.7, folate: 161 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '109', name: 'Sorgo', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 328, protein: 11.5, carbs: 68, fat: 3.8, fiber: 8.7, sugar: 1, micronutrients: { magnesium: 144, phosphorus: 303, iron: 3.7 } }, micros: ['magnesium', 'phosphorus'], microDetails: { magnesium: 144, phosphorus: 303, iron: 3.7 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '110', name: 'Mais affogato', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 96, protein: 3.3, carbs: 21, fat: 1.7, fiber: 5.4, sugar: 2, micronutrients: { magnesium: 20, sodium: 2, phosphorus: 98, folate: 49 } }, micros: ['magnesium', 'folate'], microDetails: { magnesium: 20, sodium: 2, phosphorus: 98, folate: 49 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '111', name: 'Mais in polvere', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 365, protein: 9.4, carbs: 74, fat: 4.7, fiber: 7.3, sugar: 1, micronutrients: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 } }, micros: ['magnesium'], microDetails: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', unitWeight: 100, pricePer100g: 0.40 },
  { id: '112', name: 'Riso basmati', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 350, protein: 6.5, carbs: 77, fat: 1.2, fiber: 1.4, sugar: 0.1, micronutrients: { magnesium: 31, sodium: 5, phosphorus: 107, selenium: 10 } }, micros: ['magnesium', 'selenium'], microDetails: { magnesium: 31, sodium: 5, phosphorus: 107, selenium: 10 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '113', name: 'Riso arborio', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 360, protein: 6.5, carbs: 78, fat: 1.3, fiber: 1.3, sugar: 0.1, micronutrients: { magnesium: 31, sodium: 5, phosphorus: 110 } }, micros: ['magnesium'], microDetails: { magnesium: 31, sodium: 5, phosphorus: 110 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '114', name: 'Riso carnaroli', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 360, protein: 6.5, carbs: 78, fat: 1.3, fiber: 1.3, sugar: 0.1, micronutrients: { magnesium: 31, sodium: 5, phosphorus: 110 } }, micros: ['magnesium'], microDetails: { magnesium: 31, sodium: 5, phosphorus: 110 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '115', name: 'Farina di mais (giallo)', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 365, protein: 9.4, carbs: 74, fat: 4.7, fiber: 7.3, sugar: 1, micronutrients: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 } }, micros: ['magnesium'], microDetails: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '116', name: 'Farina di mais bianco', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 365, protein: 9.4, carbs: 74, fat: 4.7, fiber: 7.3, sugar: 1, micronutrients: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 } }, micros: ['magnesium'], microDetails: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '117', name: 'Farina di mais giallo (giallo)', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 365, protein: 9.4, carbs: 74, fat: 4.7, fiber: 7.3, sugar: 1, micronutrients: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 } }, micros: ['magnesium'], microDetails: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '118', name: 'Farina di mais integrale', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 365, protein: 10, carbs: 78, fat: 5, fiber: 11, sugar: 1, micronutrients: { magnesium: 130, iron: 2.1, phosphorus: 280 } }, micros: ['magnesium', 'iron'], microDetails: { magnesium: 130, iron: 2.1, phosphorus: 280 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '119', name: 'Semola di mais', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 365, protein: 9.4, carbs: 74, fat: 4.7, fiber: 7.3, sugar: 1, micronutrients: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 } }, micros: ['magnesium'], microDetails: { magnesium: 37, sodium: 1, phosphorus: 272, vitamin_b6: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  { id: '120', name: 'Miglio', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 340, protein: 11, carbs: 72, fat: 4, fiber: 10, sugar: 1, micronutrients: { magnesium: 145, iron: 4.9, zinc: 3, phosphorus: 310 } }, micros: ['magnesium', 'iron', 'zinc'], microDetails: { magnesium: 145, iron: 4.9, zinc: 3, phosphorus: 310 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.40 },
  
  // VERDURA
  { id: '4', name: 'Aglio e Cipolla', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Erba cipollina o olio infuso all\'aglio (i FODMAP non sono solubili nei grassi)', months: [6, 7, 8, 9, 10], nutrition: { calories: 45, protein: 1.4, carbs: 10, fat: 0.1, fiber: 1.7, micronutrients: { vitamin_c: 31, sodium: 12, vitamin_b6: 0.3, manganese: 0.2 } }, micros: ['vitamin_c'], microDetails: { vitamin_c: 31, sodium: 12, vitamin_b6: 0.3, manganese: 0.2 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'seasoning', costCategory: 'low', pricePer100g: 0.4 },
  { id: '5', name: 'Zucchine', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nutrition: { calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3, fiber: 1, micronutrients: { potassium: 261, folate: 24, sodium: 8, vitamin_c: 18 } }, micros: ['potassium', 'folate'], microDetails: { potassium: 261, folate: 24, sodium: 8, vitamin_c: 18 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '6', name: 'Carote', category: 'Verdura', fodmapLevel: 'low', nutrition: { calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2, fiber: 2.8, micronutrients: { vitamin_a: 835, potassium: 320, sodium: 69, vitamin_k: 13, vitamin_b6: 0.2 } }, micros: ['vitamin_a', 'potassium'], microDetails: { potassium: 320, vitamin_a: 835, sodium: 69, vitamin_k: 13, vitamin_b6: 0.2 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '7', name: 'Carciofi e Scalogno', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Finocchi (porzione moderata) o ravanelli', months: [1, 2, 3, 4, 5, 10, 11, 12], nutrition: { calories: 47, protein: 3.3, carbs: 10.5, fat: 0.2, fiber: 5.4, micronutrients: { folate: 89, magnesium: 60, potassium: 370, sodium: 94, vitamin_c: 12, vitamin_k: 14 } }, micros: ['folate', 'magnesium', 'potassium'], microDetails: { folate: 89, magnesium: 60, potassium: 370, sodium: 94, vitamin_c: 12, vitamin_k: 14 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '19', name: 'Spinaci freschi', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 5, 9, 10, 11, 12], nutrition: { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, micronutrients: { iron: 2.7, folate: 194, magnesium: 79, vitamin_a: 469, sodium: 79, vitamin_k: 483, calcium: 99, vitamin_c: 28 } }, micros: ['iron', 'folate', 'magnesium', 'vitamin_a'], microDetails: { iron: 2.7, folate: 194, magnesium: 79, vitamin_a: 469, sodium: 79, vitamin_k: 483, calcium: 99, vitamin_c: 28 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '20', name: 'Finocchio', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 9, 10, 11, 12], nutrition: { calories: 31, protein: 1.2, carbs: 7.3, fat: 0.2, fiber: 3.1, micronutrients: { potassium: 414, vitamin_c: 12, sodium: 45, folate: 27, calcium: 49 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 414, vitamin_c: 12, sodium: 45, folate: 27, calcium: 49 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '21', name: 'Peperoni', category: 'Verdura', fodmapLevel: 'low', months: [6, 7, 8, 9, 10], nutrition: { calories: 26, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1, micronutrients: { vitamin_c: 128, vitamin_a: 313, sodium: 4, vitamin_b6: 0.3, folate: 46 } }, micros: ['vitamin_c', 'vitamin_a'], microDetails: { vitamin_c: 128, vitamin_a: 313, sodium: 4, vitamin_b6: 0.3, folate: 46 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '22', name: 'Pomodori', category: 'Verdura', fodmapLevel: 'low', months: [5, 6, 7, 8, 9, 10], nutrition: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, micronutrients: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '23', name: 'Cavolfiore', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Polioli', alternative: 'Broccoli (cimette) o verza in porzioni controllate', months: [1, 2, 3, 4, 10, 11, 12], nutrition: { calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2, micronutrients: { vitamin_c: 48, folate: 57, sodium: 15, vitamin_k: 15, vitamin_b6: 0.2 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 48, folate: 57, sodium: 15, vitamin_k: 15, vitamin_b6: 0.2 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '24', name: 'Patate', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nutrition: { calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2, micronutrients: { potassium: 425, vitamin_c: 20, sodium: 6, vitamin_b6: 0.3, magnesium: 23 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 425, vitamin_c: 20, sodium: 6, vitamin_b6: 0.3, magnesium: 23 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '25', name: 'Zucca (butternut)', category: 'Verdura', fodmapLevel: 'low', months: [1, 9, 10, 11, 12], nutrition: { calories: 45, protein: 1, carbs: 11.7, fat: 0.1, fiber: 2, micronutrients: { vitamin_a: 532, potassium: 352, sodium: 4, folate: 27, vitamin_c: 21 } }, micros: ['vitamin_a', 'potassium'], microDetails: { vitamin_a: 532, potassium: 352, sodium: 4, folate: 27, vitamin_c: 21 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '26', name: 'Melanzane', category: 'Verdura', fodmapLevel: 'low', months: [6, 7, 8, 9], nutrition: { calories: 25, protein: 1, carbs: 5.9, fat: 0.2, fiber: 3, micronutrients: { potassium: 229, folate: 22, sodium: 2, manganese: 0.2, copper: 0.1 } }, micros: ['potassium', 'folate'], microDetails: { potassium: 229, folate: 22, sodium: 2, manganese: 0.2, copper: 0.1 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '47', name: 'Broccoli (cimette)', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 10, 11, 12], nutrition: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6, micronutrients: { vitamin_c: 89, vitamin_k: 102, folate: 63, potassium: 316, sodium: 33, vitamin_a: 31 } }, micros: ['vitamin_c', 'vitamin_k', 'folate', 'potassium'], microDetails: { vitamin_c: 89, vitamin_k: 102, folate: 63, potassium: 316, sodium: 33, vitamin_a: 31 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '48', name: 'Asparagi', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Zucchine, fiori di zucca o verza', months: [3, 4, 5], nutrition: { calories: 20, protein: 2.2, carbs: 3.9, fat: 0.1, fiber: 2.1, micronutrients: { folate: 52, vitamin_k: 42, vitamin_a: 38, potassium: 202, sodium: 2 } }, micros: ['folate', 'vitamin_k', 'vitamin_a'], microDetails: { folate: 52, vitamin_k: 42, vitamin_a: 38, potassium: 202, sodium: 2 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '49', name: 'Cetriolo', category: 'Verdura', fodmapLevel: 'low', months: [5, 6, 7, 8, 9], nutrition: { calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5, micronutrients: { vitamin_k: 16, potassium: 147, sodium: 2, vitamin_c: 3 } }, micros: ['vitamin_k', 'potassium'], microDetails: { vitamin_k: 16, potassium: 147, sodium: 2, vitamin_c: 3 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '50', name: 'Rucola', category: 'Verdura', fodmapLevel: 'low', months: [3, 4, 5, 9, 10], nutrition: { calories: 25, protein: 2.6, carbs: 3.7, fat: 0.7, fiber: 1.6, micronutrients: { vitamin_k: 109, vitamin_a: 237, folate: 97, calcium: 160, potassium: 369, sodium: 27 } }, micros: ['vitamin_k', 'vitamin_a', 'folate', 'calcium'], microDetails: { vitamin_k: 109, vitamin_a: 237, folate: 97, calcium: 160, potassium: 369, sodium: 27 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '51', name: 'Barbabietola rossa cotta', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 10, 11, 12], nutrition: { calories: 44, protein: 1.7, carbs: 10, fat: 0.2, fiber: 2, micronutrients: { folate: 80, manganese: 0.3, potassium: 305, sodium: 77, iron: 0.8 } }, micros: ['folate', 'manganese', 'potassium'], microDetails: { folate: 80, manganese: 0.3, potassium: 305, sodium: 77, iron: 0.8 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '121', name: 'Cavolo cinese (Napa)', category: 'Verdura', fodmapLevel: 'low', months: [11, 12], nutrition: { calories: 23, protein: 1.6, carbs: 4.3, fat: 0.1, fiber: 2.2, micronutrients: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '122', name: 'Cavolo roso', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 23, protein: 1.4, carbs: 4.8, fat: 0.2, fiber: 2.7, micronutrients: { vitamin_c: 42, vitamin_k: 178, folate: 30, calcium: 48 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 42, vitamin_k: 178, folate: 30, calcium: 48 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '123', name: 'Cavolo verzo', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 18, protein: 1.2, carbs: 3.5, fat: 0.2, fiber: 2.1, micronutrients: { vitamin_c: 35, folate: 37, calcium: 32 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 35, folate: 37, calcium: 32 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '124', name: 'Cavolo rosso', category: 'Verdura', fodmapLevel: 'low', months: [9, 10, 11, 12], nutrition: { calories: 23, protein: 1.4, carbs: 4.8, fat: 0.2, fiber: 2.4, micronutrients: { vitamin_c: 28, vitamin_k: 89, folate: 25 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 28, vitamin_k: 89, folate: 25 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '125', name: 'Pomodori ciliegini', category: 'Verdura', fodmapLevel: 'low', months: [5, 6, 7, 8, 9, 10, 11], nutrition: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, micronutrients: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '126', name: 'Pomodori datterini', category: 'Verdura', fodmapLevel: 'low', months: [5, 6, 7, 8, 9, 10, 11], nutrition: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, micronutrients: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '127', name: 'Pomodori gialli', category: 'Verdura', fodmapLevel: 'low', months: [6, 7, 8, 9, 10, 11], nutrition: { calories: 20, protein: 1, carbs: 4, fat: 0.3, fiber: 1.5, micronutrients: { potassium: 250, vitamin_c: 12, vitamin_a: 501 } }, micros: ['potassium', 'vitamin_a'], microDetails: { potassium: 250, vitamin_c: 12, vitamin_a: 501 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '128', name: 'Bietole', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 20, protein: 1.5, carbs: 3.5, fat: 0.3, fiber: 2.3, micronutrients: { vitamin_k: 446, folate: 65, calcium: 89 } }, micros: ['vitamin_k', 'folate'], microDetails: { vitamin_k: 446, folate: 65, calcium: 89 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '129', name: 'Cavolo fresco', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 20, protein: 1.5, carbs: 4.5, fat: 0.3, fiber: 2.5, micronutrients: { vitamin_c: 33, vitamin_k: 350, folate: 40 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 33, vitamin_k: 350, folate: 40 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '130', name: 'Cavolo riccio (Tall Corn)', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 18, protein: 1.2, carbs: 3.2, fat: 0.2, fiber: 2, micronutrients: { vitamin_c: 35, folate: 35, calcium: 45 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 35, folate: 35, calcium: 45 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '131', name: 'Cavolo rosso cinese', category: 'Verdura', fodmapLevel: 'low', months: [11, 12], nutrition: { calories: 20, protein: 1.4, carbs: 4, fat: 0.2, fiber: 2.2, micronutrients: { vitamin_c: 35, vitamin_k: 150, folate: 30 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 35, vitamin_k: 150, folate: 30 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  
  // VERDURA AGGIUNTIVE (IDs 170-250)
  { id: '170', name: 'Cavolo cinese (Napa)', category: 'Verdura', fodmapLevel: 'low', months: [11, 12], nutrition: { calories: 23, protein: 1.6, carbs: 4.3, fat: 0.1, fiber: 2.2, micronutrients: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '171', name: 'Cavolo roso', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 23, protein: 1.4, carbs: 4.8, fat: 0.2, fiber: 2.7, micronutrients: { vitamin_c: 42, vitamin_k: 178, folate: 30, calcium: 48 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 42, vitamin_k: 178, folate: 30, calcium: 48 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '172', name: 'Cavolo verzo', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 18, protein: 1.2, carbs: 3.5, fat: 0.2, fiber: 2.1, micronutrients: { vitamin_c: 35, folate: 37, calcium: 32 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 35, folate: 37, calcium: 32 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '173', name: 'Cavolo rosso', category: 'Verdura', fodmapLevel: 'low', months: [9, 10, 11, 12], nutrition: { calories: 23, protein: 1.4, carbs: 4.8, fat: 0.2, fiber: 2.4, micronutrients: { vitamin_c: 28, vitamin_k: 89, folate: 25 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 28, vitamin_k: 89, folate: 25 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '174', name: 'Cavolo cinese (Napa)', category: 'Verdura', fodmapLevel: 'low', months: [11, 12], nutrition: { calories: 23, protein: 1.6, carbs: 4.3, fat: 0.1, fiber: 2.2, micronutrients: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '175', name: 'Pomodori ciliegini', category: 'Verdura', fodmapLevel: 'low', months: [5, 6, 7, 8, 9, 10, 11], nutrition: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, micronutrients: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '176', name: 'Cavolo fresco', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 20, protein: 1.5, carbs: 4.5, fat: 0.3, fiber: 2.5, micronutrients: { vitamin_c: 33, vitamin_k: 350, folate: 40 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 33, vitamin_k: 350, folate: 40 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '177', name: 'Radicchio', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 23, protein: 1.4, carbs: 4.8, fat: 0.3, fiber: 2.3, micronutrients: { vitamin_c: 30, vitamin_k: 180, folate: 32, calcium: 50 } }, micros: ['vitamin_c', 'vitamin_k', 'folate'], microDetails: { vitamin_c: 30, vitamin_k: 180, folate: 32, calcium: 50 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '178', name: 'Cavolo nero', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 22, protein: 1.5, carbs: 4.5, fat: 0.4, fiber: 2.8, micronutrients: { vitamin_c: 28, vitamin_k: 320, folate: 35, calcium: 60 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 28, vitamin_k: 320, folate: 35, calcium: 60 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '179', name: 'Pomodori verdi', category: 'Verdura', fodmapLevel: 'low', nutrition: { calories: 15, protein: 0.8, carbs: 3.2, fat: 0.1, fiber: 1.2, micronutrients: { vitamin_c: 15, potassium: 180, sodium: 4 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 15, potassium: 180, sodium: 4 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '180', name: 'Pomodori bianco', category: 'Verdura', fodmapLevel: 'low', nutrition: { calories: 16, protein: 0.9, carbs: 3.5, fat: 0.1, fiber: 1.1, micronutrients: { vitamin_c: 12, potassium: 170, sodium: 3 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 12, potassium: 170, sodium: 3 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '181', name: 'Senape', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Radicchio o lattuga', months: [3, 4, 5], nutrition: { calories: 22, protein: 1.5, carbs: 4.2, fat: 0.2, fiber: 2.1, micronutrients: { potassium: 200, sodium: 15, vitamin_c: 14 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 200, sodium: 15, vitamin_c: 14 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '182', name: 'Ravanelli', category: 'Verdura', fodmapLevel: 'medium', nutrition: { calories: 32, protein: 1.1, carbs: 7.4, fat: 0.4, fiber: 1.6, sugar: 1.7, micronutrients: { folate: 58, vitamin_c: 12, potassium: 160 } }, micros: ['folate', 'vitamin_c'], microDetails: { folate: 58, vitamin_c: 12, potassium: 160 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '183', name: 'Patate dolci', category: 'Verdura', fodmapLevel: 'low', nutrition: { calories: 86, protein: 1.6, carbs: 17.7, fat: 0.1, fiber: 3, sugar: 4.2, micronutrients: { vitamin_a: 850, potassium: 337, vitamin_c: 19 } }, micros: ['vitamin_a', 'potassium', 'vitamin_c'], microDetails: { vitamin_a: 850, potassium: 337, vitamin_c: 19 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'sweet', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '184', name: 'Cavolo cinese (Napa)', category: 'Verdura', fodmapLevel: 'low', months: [11, 12], nutrition: { calories: 23, protein: 1.6, carbs: 4.3, fat: 0.1, fiber: 2.2, micronutrients: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 37, vitamin_k: 103, folate: 39, calcium: 46 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '185', name: 'Cavolo rosso cinese', category: 'Verdura', fodmapLevel: 'low', months: [11, 12], nutrition: { calories: 20, protein: 1.4, carbs: 4, fat: 0.2, fiber: 2.2, micronutrients: { vitamin_c: 35, vitamin_k: 150, folate: 30 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 35, vitamin_k: 150, folate: 30 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },

  // ==================== FRUTTA ====================
  // FRUTTA
  { id: '8', name: 'Mele e Pere', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Fruttosio', alternative: 'Fragole, mirtilli, arance o kiwi', months: [1, 2, 8, 9, 10, 11, 12], nutrition: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, micronutrients: { vitamin_c: 4.6, potassium: 107, sodium: 1, vitamin_k: 2 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 4.6, potassium: 107, sodium: 1, vitamin_k: 2 }, mealSuitability: 'breakfast', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '9', name: 'Fragole e Mirtilli', category: 'Frutta', fodmapLevel: 'low', months: [4, 5, 6, 7, 8, 9], nutrition: { calories: 40, protein: 0.7, carbs: 9, fat: 0.3, fiber: 2, micronutrients: { vitamin_c: 59, folate: 24, sodium: 1, manganese: 0.4, vitamin_k: 2 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 59, folate: 24, sodium: 1, manganese: 0.4, vitamin_k: 2 }, mealSuitability: 'breakfast', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '10', name: 'Anguria', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Polioli', alternative: 'Melone cantalupo (in porzioni controllate)', months: [6, 7, 8, 9], nutrition: { calories: 30, protein: 0.6, carbs: 7.6, fat: 0.2, fiber: 0.4, micronutrients: { vitamin_a: 28, vitamin_c: 8.1, sodium: 1, potassium: 112 } }, micros: ['vitamin_a', 'vitamin_c'], microDetails: { vitamin_a: 28, vitamin_c: 8.1, sodium: 1, potassium: 112 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '27', name: 'Arance', category: 'Frutta', fodmapLevel: 'low', months: [1, 2, 3, 4, 11, 12], nutrition: { calories: 47, protein: 0.9, carbs: 11.8, fat: 0.1, fiber: 2.4, micronutrients: { vitamin_c: 53, folate: 40, sodium: 0, potassium: 181, calcium: 40 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 53, folate: 40, sodium: 0, potassium: 181, calcium: 40 }, mealSuitability: 'breakfast', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '103', name: 'Mandarino', category: 'Frutta', fodmapLevel: 'low', months: [1, 2, 3, 4, 11, 12], nutrition: { calories: 53, protein: 0.8, carbs: 13.3, fat: 0.3, fiber: 1.8, micronutrients: { vitamin_c: 27, folate: 16, sodium: 2, potassium: 166, calcium: 37 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 27, folate: 16, sodium: 2, potassium: 166, calcium: 37 }, mealSuitability: 'breakfast', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '28', name: 'Kiwi', category: 'Frutta', fodmapLevel: 'low', months: [1, 2, 3, 11, 12], nutrition: { calories: 61, protein: 1.1, carbs: 14.7, fat: 0.5, fiber: 3, micronutrients: { vitamin_c: 93, sodium: 3, potassium: 312, vitamin_k: 40, vitamin_e: 1.5, folate: 25 } }, micros: ['vitamin_c'], microDetails: { vitamin_c: 93, sodium: 3, potassium: 312, vitamin_k: 40, vitamin_e: 1.5, folate: 25 }, mealSuitability: 'breakfast', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '29', name: 'Banana (soda, non matura)', category: 'Frutta', fodmapLevel: 'low', nutrition: { calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6, micronutrients: { potassium: 358, magnesium: 27, sodium: 1, vitamin_b6: 0.4, manganese: 0.3, vitamin_c: 9 } }, micros: ['potassium', 'magnesium'], microDetails: { potassium: 358, magnesium: 27, sodium: 1, vitamin_b6: 0.4, manganese: 0.3, vitamin_c: 9 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '30', name: 'Melone cantalupo', category: 'Frutta', fodmapLevel: 'low', months: [6, 7, 8, 9], nutrition: { calories: 34, protein: 0.8, carbs: 8.2, fat: 0.2, fiber: 0.9, micronutrients: { vitamin_a: 169, potassium: 267, sodium: 16, folate: 21, vitamin_c: 37 } }, micros: ['vitamin_a', 'potassium'], microDetails: { vitamin_a: 169, potassium: 267, sodium: 16, folate: 21, vitamin_c: 37 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '31', name: 'Ananas', category: 'Frutta', fodmapLevel: 'low', nutrition: { calories: 50, protein: 0.5, carbs: 13.1, fat: 0.1, fiber: 1.4, micronutrients: { vitamin_c: 48, sodium: 1, manganese: 0.9, vitamin_b6: 0.1, folate: 18 } }, micros: ['vitamin_c'], microDetails: { vitamin_c: 48, sodium: 1, manganese: 0.9, vitamin_b6: 0.1, folate: 18 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '32', name: 'Ciliegie', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Polioli', alternative: 'Uva (porzione controllata) o fragole', months: [5, 6, 7], nutrition: { calories: 63, protein: 1.1, carbs: 16, fat: 0.2, fiber: 2.1, micronutrients: { potassium: 222, vitamin_c: 7, sodium: 0, vitamin_a: 3, copper: 0.1 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 222, vitamin_c: 7, sodium: 0, vitamin_a: 3, copper: 0.1 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '52', name: 'Papaia', category: 'Frutta', fodmapLevel: 'low', nutrition: { calories: 43, protein: 0.5, carbs: 11, fat: 0.3, fiber: 1.7, micronutrients: { vitamin_c: 61, vitamin_a: 47, folate: 38, potassium: 182, vitamin_e: 0.3 } }, micros: ['vitamin_c', 'vitamin_a', 'folate', 'potassium'], microDetails: { vitamin_c: 61, vitamin_a: 47, folate: 38, potassium: 182, vitamin_e: 0.3 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '53', name: 'Lamponi', category: 'Frutta', fodmapLevel: 'low', months: [4, 5, 6, 7, 8, 9], nutrition: { calories: 52, protein: 1.2, carbs: 12, fat: 0.7, fiber: 6.5, micronutrients: { vitamin_c: 26, manganese: 0.7, vitamin_k: 8, folate: 21, potassium: 151 } }, micros: ['vitamin_c', 'manganese', 'vitamin_k', 'folate'], microDetails: { vitamin_c: 26, manganese: 0.7, vitamin_k: 8, folate: 21, potassium: 151 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '54', name: 'Prugne secche (senza nocciolo)', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Fruttosio', alternative: 'Fichi secchi piccola porzione o fragole', nutrition: { calories: 240, protein: 2.2, carbs: 64, fat: 0.4, fiber: 7.1, micronutrients: { vitamin_k: 60, potassium: 732, vitamin_a: 39, iron: 0.9, sodium: 2 } }, micros: ['vitamin_k', 'potassium'], microDetails: { vitamin_k: 60, potassium: 732, vitamin_a: 39, iron: 0.9, sodium: 2 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '55', name: 'Uva (porzione controllata)', category: 'Frutta', fodmapLevel: 'low', months: [8, 9, 10], nutrition: { calories: 69, protein: 0.7, carbs: 18, fat: 0.2, fiber: 0.9, micronutrients: { vitamin_k: 15, vitamin_c: 3, potassium: 191, vitamin_b6: 0.1, copper: 0.1 } }, micros: ['vitamin_k', 'potassium'], microDetails: { vitamin_k: 15, vitamin_c: 3, potassium: 191, vitamin_b6: 0.1, copper: 0.1 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '132', name: 'Uva bianca', category: 'Frutta', fodmapLevel: 'low', months: [9, 10], nutrition: { calories: 69, protein: 0.7, carbs: 18, fat: 0.2, fiber: 0.9, micronutrients: { vitamin_k: 15, vitamin_c: 3, potassium: 191, vitamin_b6: 0.1, copper: 0.1 } }, micros: ['vitamin_k', 'potassium'], microDetails: { vitamin_k: 15, vitamin_c: 3, potassium: 191, vitamin_b6: 0.1, copper: 0.1 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '133', name: 'Uva rossa', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Polioli', alternative: 'Uva bianca (porzione controllata)', months: [9, 10], nutrition: { calories: 69, protein: 0.7, carbs: 18, fat: 0.2, fiber: 0.9, micronutrients: { vitamin_k: 15, vitamin_c: 3, potassium: 191, vitamin_b6: 0.1, copper: 0.1 } }, micros: ['vitamin_k', 'potassium'], microDetails: { vitamin_k: 15, vitamin_c: 3, potassium: 191, vitamin_b6: 0.1, copper: 0.1 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '134', name: 'Pesca', category: 'Frutta', fodmapLevel: 'low', months: [7, 8, 9, 10, 11], nutrition: { calories: 48, protein: 1.1, carbs: 11.5, fat: 0.3, fiber: 2.3, micronutrients: { vitamin_c: 12, potassium: 266, folate: 12, calcium: 18 } }, micros: ['potassium', 'folate'], microDetails: { vitamin_c: 12, potassium: 266, folate: 12, calcium: 18 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', unitWeight: 150, pricePer100g: 0.4 },
  { id: '135', name: 'Nectarine', category: 'Frutta', fodmapLevel: 'low', months: [8, 9, 10, 11], nutrition: { calories: 48, protein: 1.1, carbs: 11.5, fat: 0.3, fiber: 2.3, micronutrients: { vitamin_c: 12, potassium: 266, folate: 12, calcium: 18 } }, micros: ['potassium', 'folate'], microDetails: { vitamin_c: 12, potassium: 266, folate: 12, calcium: 18 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '136', name: 'Fichi freschi', category: 'Frutta', fodmapLevel: 'low', months: [9, 10, 11], nutrition: { calories: 74, protein: 0.9, carbs: 19.8, fat: 0.3, fiber: 2.9, micronutrients: { potassium: 236, folate: 36, calcium: 32, iron: 0.5 } }, micros: ['potassium', 'folate'], microDetails: { potassium: 236, folate: 36, calcium: 32, iron: 0.5 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '137', name: 'Albicocche', category: 'Frutta', fodmapLevel: 'low', months: [8, 9, 10, 11], nutrition: { calories: 48, protein: 0.9, carbs: 11.3, fat: 0.2, fiber: 2.2, micronutrients: { vitamin_c: 6, potassium: 195, folate: 12, calcium: 20 } }, micros: ['potassium', 'folate'], microDetails: { vitamin_c: 6, potassium: 195, folate: 12, calcium: 20 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '138', name: 'Abete (pompelmo)', category: 'Frutta', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 44, protein: 1, carbs: 11, fat: 0.3, fiber: 2.5, micronutrients: { vitamin_c: 31, potassium: 156, calcium: 50 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 31, potassium: 156, calcium: 50 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '139', name: 'Limone', category: 'Frutta', fodmapLevel: 'low', months: [11, 12], nutrition: { calories: 29, protein: 1.1, carbs: 9.3, fat: 0.3, fiber: 2.8, micronutrients: { vitamin_c: 53, potassium: 138, calcium: 26, folate: 11 } }, micros: ['vitamin_c'], microDetails: { vitamin_c: 53, potassium: 138, calcium: 26, folate: 11 }, mealSuitability: 'breakfast', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '140', name: 'Pompelmo grande', category: 'Frutta', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 44, protein: 1, carbs: 11, fat: 0.3, fiber: 2.5, micronutrients: { vitamin_c: 31, potassium: 156, calcium: 50 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 31, potassium: 156, calcium: 50 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  
  // LATTIOSI E PROTEINE
  { id: '11', name: 'Latte vaccino e Formaggi freschi', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Lattosio', alternative: 'Latte senza lattosio o formaggi stagionati (Parmigiano Reggiano)', allergens: ['milk'], nutrition: { calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0, micronutrients: { calcium: 120, vitamin_d: 1.2, b12: 0.4, sodium: 50, phosphorus: 95, iodine: 30 } }, micros: ['calcium', 'vitamin_d', 'b12'], microDetails: { calcium: 120, vitamin_d: 1.2, b12: 0.4, sodium: 50, phosphorus: 95, iodine: 30 }, mealSuitability: 'breakfast', flavor: 'neutral', subCategory: 'dairy', costCategory: 'high', pricePer100g: 2.5 },
  { id: '12', name: 'Parmigiano Reggiano (grattugiato)', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 431, protein: 38, carbs: 4.1, fat: 29, fiber: 0, micronutrients: { calcium: 1184, zinc: 5.2, b12: 1.5, sodium: 1500, phosphorus: 760, vitamin_a: 56 } }, micros: ['calcium', 'zinc', 'b12'], microDetails: { calcium: 1184, zinc: 5.2, b12: 1.5, sodium: 1500, phosphorus: 760, vitamin_a: 56 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'dairy', costCategory: 'high', pricePer100g: 2.5 },
  { id: '13', name: 'Uova', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['eggs'], nutrition: { calories: 155, protein: 22, carbs: 0.5, fat: 7, fiber: 0, micronutrients: { b12: 1.1, zinc: 4.5, iron: 1.2, selenium: 24, sodium: 70, phosphorus: 180, vitamin_d: 1.0 } }, micros: ['b12', 'zinc', 'iron', 'selenium'], microDetails: { b12: 1.1, zinc: 4.5, iron: 1.2, selenium: 24, sodium: 70, phosphorus: 180, vitamin_d: 1.0 }, mealSuitability: 'breakfast', flavor: 'neutral', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '14', name: 'Legumi (Fagioli, Lenticchie comuni)', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Galattani', alternative: 'Tofu o lenticchie in scatola scolate e risciacquate molto bene', allergens: ['lupins'], nutrition: { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9, micronutrients: { iron: 5.5, folate: 379, magnesium: 140, zinc: 2.5, sodium: 5, potassium: 350, phosphorus: 360, copper: 0.5, manganese: 1.0 } }, micros: ['iron', 'folate', 'magnesium', 'zinc'], microDetails: { iron: 5.5, folate: 379, magnesium: 140, zinc: 2.5, sodium: 5, potassium: 350, phosphorus: 360, copper: 0.5, manganese: 1.0 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'legume', costCategory: 'low', pricePer100g: 0.4 },
  { id: '33', name: 'Petto di Pollo', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 135, protein: 27, carbs: 0, fat: 3, fiber: 0, micronutrients: { zinc: 2.5, b12: 0.4, selenium: 22, sodium: 60, phosphorus: 200, vitamin_b6: 0.6 } }, micros: ['zinc', 'b12', 'selenium'], microDetails: { zinc: 2.5, b12: 0.4, selenium: 22, sodium: 60, phosphorus: 200, vitamin_b6: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '100', name: 'Petto di Tacchino', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 135, protein: 27, carbs: 0, fat: 2, fiber: 0, micronutrients: { zinc: 2.3, b12: 0.3, selenium: 22, sodium: 55, phosphorus: 195, vitamin_b6: 0.5 } }, micros: ['zinc', 'b12', 'selenium'], microDetails: { zinc: 2.3, b12: 0.3, selenium: 22, sodium: 55, phosphorus: 195, vitamin_b6: 0.5 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '141', name: 'Petto di Tacchino confit', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 175, protein: 22, carbs: 2, fat: 10, fiber: 0, micronutrients: { zinc: 2.5, b12: 0.3, selenium: 25, sodium: 80, phosphorus: 190 } }, micros: ['zinc', 'b12', 'selenium'], microDetails: { zinc: 2.5, b12: 0.3, selenium: 25, sodium: 80, phosphorus: 190 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  
  // VERDURA
  { id: '142', name: 'Pomodori ciliegie', category: 'Verdura', fodmapLevel: 'low', months: [5, 6, 7, 8, 9, 10, 11], nutrition: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, sugar: 2.6, micronutrients: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 237, vitamin_c: 14, sodium: 5, vitamin_k: 8, vitamin_a: 42 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },

  // ==================== ALIMENTI CRITICI MANCANTI (referenziati nei pool) ====================
  { id: '16', name: 'Pane integrale', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Pane senza glutine o fette di riso', allergens: ['gluten'], nutrition: { calories: 250, protein: 9, carbs: 45, fat: 3.5, fiber: 6, sugar: 3, micronutrients: { iron: 2.5, folate: 40, sodium: 450, phosphorus: 110, magnesium: 82 } }, micros: ['iron', 'folate', 'magnesium'], microDetails: { iron: 2.5, folate: 40, sodium: 450, phosphorus: 110, magnesium: 82 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'bread', costCategory: 'low', pricePer100g: 0.4 },
  { id: '18', name: 'Pane senza glutine (fette)', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 260, protein: 5, carbs: 48, fat: 5, fiber: 4, sugar: 3, micronutrients: { iron: 1.5, sodium: 300, phosphorus: 90, folate: 15 } }, micros: ['iron'], microDetails: { iron: 1.5, sodium: 300, phosphorus: 90, folate: 15 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'bread', costCategory: 'high', pricePer100g: 2.5 },
  { id: '74', name: 'Farina di riso', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 366, protein: 6, carbs: 80, fat: 1, fiber: 2.4, sugar: 0.1, micronutrients: { magnesium: 35, sodium: 2, phosphorus: 110, iron: 0.5 } }, micros: ['magnesium'], microDetails: { magnesium: 35, sodium: 2, phosphorus: 110, iron: 0.5 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '34', name: 'Sardine (in scatola)', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['fish'], nutrition: { calories: 208, protein: 25, carbs: 0, fat: 11, fiber: 0, sugar: 0, micronutrients: { b12: 8.9, selenium: 52, calcium: 382, iron: 2.9, sodium: 505, phosphorus: 490, omega3: 1800 } }, micros: ['b12', 'selenium', 'calcium', 'omega3'], microDetails: { b12: 8.9, selenium: 52, calcium: 382, iron: 2.9, sodium: 505, phosphorus: 490, omega3: 1800 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '35', name: 'Tofu', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['soy'], nutrition: { calories: 144, protein: 17, carbs: 3, fat: 9, fiber: 2, sugar: 0.6, micronutrients: { calcium: 201, iron: 2.7, magnesium: 58, zinc: 1.6, sodium: 14, phosphorus: 194 } }, micros: ['calcium', 'iron', 'magnesium'], microDetails: { calcium: 201, iron: 2.7, magnesium: 58, zinc: 1.6, sodium: 14, phosphorus: 194 }, mealSuitability: ['lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'protein', costCategory: 'medium', unitWeight: 150, pricePer100g: 1.35 },
  { id: '36', name: 'Yogurt greco', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 97, protein: 9, carbs: 3.6, fat: 5, fiber: 0, sugar: 3.2, micronutrients: { calcium: 110, b12: 0.5, sodium: 36, phosphorus: 135, vitamin_b6: 0.1 } }, micros: ['calcium', 'b12'], microDetails: { calcium: 110, b12: 0.5, sodium: 36, phosphorus: 135, vitamin_b6: 0.1 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'dairy', costCategory: 'medium', unitWeight: 125, pricePer100g: 1.35 },
  { id: '57', name: 'Tempeh', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['soy'], nutrition: { calories: 192, protein: 20, carbs: 8, fat: 11, fiber: 6, sugar: 1, micronutrients: { manganese: 1.4, phosphorus: 266, magnesium: 81, iron: 2.7, calcium: 111, zinc: 1.1 } }, micros: ['manganese', 'phosphorus', 'magnesium'], microDetails: { manganese: 1.4, phosphorus: 266, magnesium: 81, iron: 2.7, calcium: 111, zinc: 1.1 }, mealSuitability: ['lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'protein', costCategory: 'medium', unitWeight: 100, pricePer100g: 1.35 },
  { id: '92', name: 'Ricotta', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 146, protein: 11, carbs: 3, fat: 10, fiber: 0, sugar: 2.5, micronutrients: { calcium: 207, sodium: 60, phosphorus: 158, b12: 0.4, vitamin_a: 47 } }, micros: ['calcium', 'phosphorus'], microDetails: { calcium: 207, sodium: 60, phosphorus: 158, b12: 0.4, vitamin_a: 47 }, mealSuitability: ['breakfast', 'snack', 'lunch_dinner'], flavor: 'neutral', subCategory: 'dairy', costCategory: 'medium', unitWeight: 125, pricePer100g: 1.35 },
  { id: '37', name: 'Olio EVO (extra vergine)', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, sugar: 0, micronutrients: { vitamin_e: 14, vitamin_k: 60 } }, micros: ['vitamin_e', 'vitamin_k'], microDetails: { vitamin_e: 14, vitamin_k: 60 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'fat', costCategory: 'low', pricePer100g: 0.4 },
  { id: '38', name: 'Mandorle', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['tree_nuts'], nutrition: { calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12.5, sugar: 4.4, micronutrients: { magnesium: 270, vitamin_e: 25, calcium: 269, iron: 3.7, potassium: 733, phosphorus: 481 } }, micros: ['magnesium', 'vitamin_e', 'calcium'], microDetails: { magnesium: 270, vitamin_e: 25, calcium: 269, iron: 3.7, potassium: 733, phosphorus: 481 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '39', name: 'Semi di Chia', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 486, protein: 17, carbs: 42, fat: 31, fiber: 34, sugar: 0, micronutrients: { calcium: 631, magnesium: 335, phosphorus: 860, omega3: 17000, iron: 7.7, zinc: 4.6 } }, micros: ['calcium', 'magnesium', 'omega3'], microDetails: { calcium: 631, magnesium: 335, phosphorus: 860, omega3: 17000, iron: 7.7, zinc: 4.6 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '40', name: 'Semi di Zucca', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 559, protein: 30, carbs: 11, fat: 49, fiber: 6, sugar: 1.4, micronutrients: { magnesium: 592, zinc: 7.8, iron: 8.8, phosphorus: 1233, potassium: 809, omega3: 120 } }, micros: ['magnesium', 'zinc', 'iron'], microDetails: { magnesium: 592, zinc: 7.8, iron: 8.8, phosphorus: 1233, potassium: 809, omega3: 120 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '41', name: 'Cioccolato fondente', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 598, protein: 7.8, carbs: 46, fat: 43, fiber: 11, sugar: 24, micronutrients: { iron: 11.9, magnesium: 228, copper: 1.8, manganese: 1.7, zinc: 3.3, phosphorus: 308 } }, micros: ['iron', 'magnesium', 'copper'], microDetails: { iron: 11.9, magnesium: 228, copper: 1.8, manganese: 1.7, zinc: 3.3, phosphorus: 308 }, mealSuitability: ['snack'], flavor: 'sweet', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '67', name: 'Ghee (burro chiarificato)', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 900, protein: 0, carbs: 0, fat: 100, fiber: 0, sugar: 0, micronutrients: { vitamin_a: 300, vitamin_e: 2, vitamin_k: 8 } }, micros: ['vitamin_a', 'vitamin_e'], microDetails: { vitamin_a: 300, vitamin_e: 2, vitamin_k: 8 }, mealSuitability: 'any', flavor: 'neutral', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '68', name: 'Noci', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['tree_nuts'], nutrition: { calories: 654, protein: 15, carbs: 14, fat: 65, fiber: 6.7, sugar: 2.6, micronutrients: { omega3: 9080, magnesium: 158, phosphorus: 346, copper: 1.6, manganese: 3.4, zinc: 3.1 } }, micros: ['omega3', 'magnesium', 'copper'], microDetails: { omega3: 9080, magnesium: 158, phosphorus: 346, copper: 1.6, manganese: 3.4, zinc: 3.1 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '72', name: 'Olive', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 145, protein: 1, carbs: 3.8, fat: 15, fiber: 3.2, sugar: 0, micronutrients: { iron: 3.3, copper: 0.3, vitamin_e: 1.7, calcium: 88, sodium: 735 } }, micros: ['iron', 'vitamin_e', 'calcium'], microDetails: { iron: 3.3, copper: 0.3, vitamin_e: 1.7, calcium: 88, sodium: 735 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'savory', subCategory: 'fat', costCategory: 'low', pricePer100g: 0.4 },
  { id: '73', name: 'Pinoli', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 673, protein: 14, carbs: 13, fat: 68, fiber: 3.7, sugar: 3.6, micronutrients: { magnesium: 251, phosphorus: 575, zinc: 6.5, iron: 5.5, vitamin_k: 54, omega3: 160 } }, micros: ['magnesium', 'phosphorus', 'zinc'], microDetails: { magnesium: 251, phosphorus: 575, zinc: 6.5, iron: 5.5, vitamin_k: 54, omega3: 160 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'sweet', subCategory: 'fat', costCategory: 'high', pricePer100g: 2.5 },
  { id: '83', name: 'Olio di Sesamo', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['sesame'], nutrition: { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, sugar: 0, micronutrients: { vitamin_e: 1.4, vitamin_k: 1.8 } }, micros: ['vitamin_e'], microDetails: { vitamin_e: 1.4, vitamin_k: 1.8 }, mealSuitability: 'any', flavor: 'neutral', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '42', name: 'Miele', category: 'Condimenti/Altro', fodmapLevel: 'high', triggerGroup: 'Fruttosio', alternative: 'Sciroppo d\'acero (porzione controllata) o marmellata senza zuccheri aggiunti', nutrition: { calories: 304, protein: 0.3, carbs: 82, fat: 0, fiber: 0.2, sugar: 82, micronutrients: { vitamin_c: 0.5, calcium: 6, iron: 0.4, magnesium: 2 } }, micros: ['vitamin_c'], microDetails: { vitamin_c: 0.5, calcium: 6, iron: 0.4, magnesium: 2 }, mealSuitability: 'breakfast', flavor: 'sweet', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },

  // ==================== NUOVA ESPANSIONE DATABASE ====================
  // --- Cereali e carboidrati aggiuntivi ---
  { id: '143', name: 'Orzo perlato', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Riso o quinoa', allergens: ['gluten'], nutrition: { calories: 352, protein: 9.9, carbs: 77, fat: 1.2, fiber: 15.6, sugar: 0.8, micronutrients: { magnesium: 96, iron: 2.5, zinc: 2.1, selenium: 37, phosphorus: 221 } }, micros: ['magnesium', 'selenium'], microDetails: { magnesium: 96, iron: 2.5, zinc: 2.1, selenium: 37, phosphorus: 221 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '144', name: 'Farro decorticato', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Riso integrale o miglio', allergens: ['gluten'], nutrition: { calories: 340, protein: 14, carbs: 70, fat: 2, fiber: 8, sugar: 2, micronutrients: { magnesium: 115, iron: 3.6, zinc: 3.2, phosphorus: 380, sodium: 5 } }, micros: ['magnesium', 'iron'], microDetails: { magnesium: 115, iron: 3.6, zinc: 3.2, phosphorus: 380, sodium: 5 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '145', name: 'Riso rosso', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 360, protein: 7.5, carbs: 76, fat: 2.7, fiber: 4, sugar: 0.5, micronutrients: { magnesium: 110, iron: 1.8, zinc: 2.2, phosphorus: 240 } }, micros: ['magnesium', 'zinc'], microDetails: { magnesium: 110, iron: 1.8, zinc: 2.2, phosphorus: 240 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '146', name: 'Riso nero', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 356, protein: 9, carbs: 75, fat: 3, fiber: 4.9, sugar: 0.5, micronutrients: { magnesium: 112, iron: 1.8, zinc: 2, phosphorus: 250, vitamin_e: 1.2 } }, micros: ['magnesium', 'iron'], microDetails: { magnesium: 112, iron: 1.8, zinc: 2, phosphorus: 250, vitamin_e: 1.2 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '147', name: 'Riso soffiato', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 387, protein: 7.5, carbs: 85, fat: 1, fiber: 1, sugar: 0.8, micronutrients: { magnesium: 30, iron: 1.5, sodium: 5, phosphorus: 100 } }, micros: ['magnesium'], microDetails: { magnesium: 30, iron: 1.5, sodium: 5, phosphorus: 100 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '148', name: 'Cornflakes', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 357, protein: 7.5, carbs: 84, fat: 0.4, fiber: 3.3, sugar: 8, micronutrients: { iron: 8, folate: 200, sodium: 300, zinc: 1.5, vitamin_b6: 1.2 } }, micros: ['iron', 'folate'], microDetails: { iron: 8, folate: 200, sodium: 300, zinc: 1.5, vitamin_b6: 1.2 }, mealSuitability: ['breakfast'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '149', name: 'Muesli senza frutta secca', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 370, protein: 10, carbs: 64, fat: 6, fiber: 8, sugar: 12, micronutrients: { magnesium: 90, iron: 3.5, zinc: 2.5, phosphorus: 280 } }, micros: ['magnesium', 'iron'], microDetails: { magnesium: 90, iron: 3.5, zinc: 2.5, phosphorus: 280 }, mealSuitability: ['breakfast'], flavor: 'neutral', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '150', name: 'Gallette di riso', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 387, protein: 8, carbs: 82, fat: 3, fiber: 4, sugar: 0.7, micronutrients: { magnesium: 35, sodium: 300, iron: 1, phosphorus: 110 } }, micros: ['magnesium'], microDetails: { magnesium: 35, sodium: 300, iron: 1, phosphorus: 110 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '151', name: 'Crackers di riso', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 390, protein: 8, carbs: 82, fat: 4, fiber: 3, sugar: 1, micronutrients: { magnesium: 35, sodium: 400, iron: 1 } }, micros: ['magnesium'], microDetails: { magnesium: 35, sodium: 400, iron: 1 }, mealSuitability: ['snack'], flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '152', name: 'Grissini', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Grissini senza glutine o gallette di riso', allergens: ['gluten'], nutrition: { calories: 410, protein: 11, carbs: 78, fat: 4, fiber: 3, sugar: 3, micronutrients: { iron: 2.5, sodium: 600, folate: 30, phosphorus: 100 } }, micros: ['iron'], microDetails: { iron: 2.5, sodium: 600, folate: 30, phosphorus: 100 }, mealSuitability: ['snack'], flavor: 'neutral', subCategory: 'bread', costCategory: 'low', pricePer100g: 0.4 },
  { id: '153', name: 'Couscous', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Quinoa o riso', allergens: ['gluten'], nutrition: { calories: 376, protein: 12.8, carbs: 77, fat: 0.6, fiber: 5, sugar: 0.4, micronutrients: { selenium: 113, magnesium: 44, iron: 1.2, sodium: 15, phosphorus: 190 } }, micros: ['selenium', 'magnesium'], microDetails: { selenium: 113, magnesium: 44, iron: 1.2, sodium: 15, phosphorus: 190 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '154', name: 'Bulgur', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Quinoa o miglio', allergens: ['gluten'], nutrition: { calories: 342, protein: 12.3, carbs: 75.9, fat: 1.3, fiber: 18.3, sugar: 0.4, micronutrients: { magnesium: 164, iron: 2.5, zinc: 2.3, phosphorus: 300, manganese: 3.4 } }, micros: ['magnesium', 'manganese'], microDetails: { magnesium: 164, iron: 2.5, zinc: 2.3, phosphorus: 300, manganese: 3.4 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '155', name: 'Pasta di riso', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 350, protein: 6, carbs: 78, fat: 0.5, fiber: 2, sugar: 0.1, micronutrients: { magnesium: 30, iron: 0.5, sodium: 20, phosphorus: 90 } }, micros: ['magnesium'], microDetails: { magnesium: 30, iron: 0.5, sodium: 20, phosphorus: 90 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'pasta', costCategory: 'low', pricePer100g: 0.4 },
  { id: '156', name: 'Pasta di mais', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 360, protein: 7, carbs: 80, fat: 1.5, fiber: 3, sugar: 1, micronutrients: { magnesium: 40, iron: 1.5, phosphorus: 120, folate: 30 } }, micros: ['magnesium', 'folate'], microDetails: { magnesium: 40, iron: 1.5, phosphorus: 120, folate: 30 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'pasta', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '157', name: 'Gnocchi di patate', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 130, protein: 3, carbs: 28, fat: 0.5, fiber: 1.5, sugar: 0.5, micronutrients: { potassium: 200, sodium: 300, phosphorus: 50, vitamin_c: 8 } }, micros: ['potassium'], microDetails: { potassium: 200, sodium: 300, phosphorus: 50, vitamin_c: 8 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'pasta', costCategory: 'low', pricePer100g: 0.4 },
  { id: '158', name: 'Polenta istantanea', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 370, protein: 8, carbs: 80, fat: 2, fiber: 4, sugar: 1, micronutrients: { magnesium: 40, phosphorus: 250, iron: 1.5, vitamin_b6: 0.5 } }, micros: ['magnesium', 'phosphorus'], microDetails: { magnesium: 40, phosphorus: 250, iron: 1.5, vitamin_b6: 0.5 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'grain', costCategory: 'low', pricePer100g: 0.4 },
  { id: '159', name: 'Castagne', category: 'Carboidrati/Cereali', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 196, protein: 2.4, carbs: 42, fat: 2.2, fiber: 5.1, sugar: 11, micronutrients: { potassium: 518, vitamin_c: 43, magnesium: 32, phosphorus: 79, folate: 62 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 518, vitamin_c: 43, magnesium: 32, phosphorus: 79, folate: 62 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'sweet', subCategory: 'grain', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '160', name: 'Farina di castagne', category: 'Carboidrati/Cereali', fodmapLevel: 'low', nutrition: { calories: 340, protein: 6, carbs: 76, fat: 3, fiber: 8, sugar: 20, micronutrients: { potassium: 800, magnesium: 50, phosphorus: 100, iron: 3 } }, micros: ['potassium', 'magnesium'], microDetails: { potassium: 800, magnesium: 50, phosphorus: 100, iron: 3 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'sweet', subCategory: 'grain', costCategory: 'high', pricePer100g: 2.5 },

  // --- Proteine aggiuntive ---
  { id: '161', name: 'Petto di Pollo (cotto)', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, micronutrients: { zinc: 1.3, b12: 0.3, selenium: 27, sodium: 74, phosphorus: 228, vitamin_b6: 0.6 } }, micros: ['selenium', 'vitamin_b6'], microDetails: { zinc: 1.3, b12: 0.3, selenium: 27, sodium: 74, phosphorus: 228, vitamin_b6: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '162', name: 'Coscia di pollo (senza pelle)', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 119, protein: 20, carbs: 0, fat: 4, fiber: 0, sugar: 0, micronutrients: { zinc: 2, b12: 0.4, selenium: 25, sodium: 80, phosphorus: 190, iron: 1.3 } }, micros: ['zinc', 'selenium'], microDetails: { zinc: 2, b12: 0.4, selenium: 25, sodium: 80, phosphorus: 190, iron: 1.3 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '163', name: 'Filetto di manzo', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 200, protein: 27, carbs: 0, fat: 10, fiber: 0, sugar: 0, micronutrients: { iron: 2.6, zinc: 4.5, b12: 2.5, selenium: 28, sodium: 55, phosphorus: 210 } }, micros: ['iron', 'zinc', 'b12'], microDetails: { iron: 2.6, zinc: 4.5, b12: 2.5, selenium: 28, sodium: 55, phosphorus: 210 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'high', pricePer100g: 2.5 },
  { id: '164', name: 'Macinato di manzo magro', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 176, protein: 20, carbs: 0, fat: 10, fiber: 0, sugar: 0, micronutrients: { iron: 2.4, zinc: 4, b12: 2, selenium: 25, sodium: 60, phosphorus: 200 } }, micros: ['iron', 'zinc', 'b12'], microDetails: { iron: 2.4, zinc: 4, b12: 2, selenium: 25, sodium: 60, phosphorus: 200 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '165', name: 'Filetto di maiale', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 143, protein: 26, carbs: 0, fat: 3.5, fiber: 0, sugar: 0, micronutrients: { b12: 0.7, zinc: 2.4, selenium: 33, sodium: 55, phosphorus: 230, vitamin_b6: 0.6 } }, micros: ['b12', 'selenium'], microDetails: { b12: 0.7, zinc: 2.4, selenium: 33, sodium: 55, phosphorus: 230, vitamin_b6: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '166', name: 'Prosciutto crudo', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 160, protein: 26, carbs: 0, fat: 6, fiber: 0, sugar: 0, micronutrients: { sodium: 1200, zinc: 2, b12: 0.7, phosphorus: 220, iron: 1 } }, micros: ['sodium', 'zinc'], microDetails: { sodium: 1200, zinc: 2, b12: 0.7, phosphorus: 220, iron: 1 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '167', name: 'Bresaola', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 151, protein: 33, carbs: 0, fat: 2, fiber: 0, sugar: 0, micronutrients: { sodium: 1100, iron: 2.4, zinc: 4, b12: 1.5, phosphorus: 250 } }, micros: ['sodium', 'iron'], microDetails: { sodium: 1100, iron: 2.4, zinc: 4, b12: 1.5, phosphorus: 250 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'protein', costCategory: 'high', pricePer100g: 2.5 },
  { id: '168', name: 'Tonno in scatola (al naturale)', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['fish'], nutrition: { calories: 116, protein: 26, carbs: 0, fat: 1, fiber: 0, sugar: 0, micronutrients: { b12: 2.2, selenium: 80, sodium: 300, phosphorus: 220, magnesium: 30 } }, micros: ['b12', 'selenium'], microDetails: { b12: 2.2, selenium: 80, sodium: 300, phosphorus: 220, magnesium: 30 }, mealSuitability: ['lunch_dinner', 'snack'], flavor: 'savory', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '169', name: 'Salmone fresco', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['fish'], nutrition: { calories: 208, protein: 20, carbs: 0, fat: 13, fiber: 0, sugar: 0, micronutrients: { b12: 3.2, selenium: 36, omega3: 2300, vitamin_d: 11, phosphorus: 250, potassium: 363 } }, micros: ['b12', 'omega3', 'vitamin_d'], microDetails: { b12: 3.2, selenium: 36, omega3: 2300, vitamin_d: 11, phosphorus: 250, potassium: 363 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'high', pricePer100g: 2.5 },
  { id: '170b', name: 'Sgombro', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['fish'], nutrition: { calories: 205, protein: 19, carbs: 0, fat: 14, fiber: 0, sugar: 0, micronutrients: { b12: 8.9, selenium: 44, omega3: 2600, vitamin_d: 4.4, phosphorus: 210 } }, micros: ['b12', 'omega3', 'selenium'], microDetails: { b12: 8.9, selenium: 44, omega3: 2600, vitamin_d: 4.4, phosphorus: 210 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '171b', name: 'Orata', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['fish'], nutrition: { calories: 116, protein: 20, carbs: 0, fat: 4, fiber: 0, sugar: 0, micronutrients: { selenium: 30, b12: 1.5, phosphorus: 220, potassium: 350, sodium: 90 } }, micros: ['selenium', 'b12'], microDetails: { selenium: 30, b12: 1.5, phosphorus: 220, potassium: 350, sodium: 90 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '172b', name: 'Branzino', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['fish'], nutrition: { calories: 97, protein: 20, carbs: 0, fat: 2, fiber: 0, sugar: 0, micronutrients: { selenium: 25, b12: 1.2, phosphorus: 210, potassium: 340, sodium: 80 } }, micros: ['selenium', 'b12'], microDetails: { selenium: 25, b12: 1.2, phosphorus: 210, potassium: 340, sodium: 80 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'high', pricePer100g: 2.5 },
  { id: '173b', name: 'Merluzzo', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['fish'], nutrition: { calories: 82, protein: 18, carbs: 0, fat: 0.7, fiber: 0, sugar: 0, micronutrients: { b12: 1, selenium: 33, phosphorus: 240, potassium: 410, sodium: 100 } }, micros: ['b12', 'selenium'], microDetails: { b12: 1, selenium: 33, phosphorus: 240, potassium: 410, sodium: 100 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '174b', name: 'Gamberetti', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['crustaceans'], nutrition: { calories: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0, sugar: 0, micronutrients: { selenium: 38, b12: 1.4, phosphorus: 230, sodium: 200, iodine: 35, zinc: 1.7 } }, micros: ['selenium', 'iodine'], microDetails: { selenium: 38, b12: 1.4, phosphorus: 230, sodium: 200, iodine: 35, zinc: 1.7 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '175b', name: 'Lenticchie cotte', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Galattani', alternative: 'Lenticchie in scatola scolate e risciacquate, o tofu', nutrition: { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9, sugar: 1.8, micronutrients: { iron: 3.3, folate: 180, magnesium: 36, zinc: 1.3, phosphorus: 180, potassium: 370 } }, micros: ['iron', 'folate'], microDetails: { iron: 3.3, folate: 180, magnesium: 36, zinc: 1.3, phosphorus: 180, potassium: 370 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'legume', costCategory: 'low', pricePer100g: 0.4 },
  { id: '176b', name: 'Ceci cotti', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Galattani', alternative: 'Ceci in scatola sciacquati o tofu', nutrition: { calories: 164, protein: 8.9, carbs: 27, fat: 2.6, fiber: 7.6, sugar: 4.8, micronutrients: { iron: 2.9, folate: 172, magnesium: 79, zinc: 1.5, phosphorus: 168, potassium: 291 } }, micros: ['iron', 'folate'], microDetails: { iron: 2.9, folate: 172, magnesium: 79, zinc: 1.5, phosphorus: 168, potassium: 291 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'legume', costCategory: 'low', pricePer100g: 0.4 },
  { id: '177b', name: 'Fagioli cannellini cotti', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Galattani', alternative: 'Fagioli in scatola sciacquati o tofu', nutrition: { calories: 127, protein: 8.7, carbs: 23, fat: 0.5, fiber: 6.3, sugar: 0.3, micronutrients: { iron: 2.1, folate: 140, magnesium: 60, zinc: 1.7, phosphorus: 170, potassium: 350 } }, micros: ['iron', 'folate'], microDetails: { iron: 2.1, folate: 140, magnesium: 60, zinc: 1.7, phosphorus: 170, potassium: 350 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'legume', costCategory: 'low', pricePer100g: 0.4 },
  { id: '178b', name: 'Edamame', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['soy'], nutrition: { calories: 121, protein: 12, carbs: 9, fat: 5, fiber: 5, sugar: 2.2, micronutrients: { folate: 311, vitamin_k: 26, iron: 2.3, magnesium: 64, phosphorus: 169, calcium: 63 } }, micros: ['folate', 'vitamin_k'], microDetails: { folate: 311, vitamin_k: 26, iron: 2.3, magnesium: 64, phosphorus: 169, calcium: 63 }, mealSuitability: ['lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'legume', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '179b', name: 'Mozzarella', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 250, protein: 18, carbs: 3, fat: 19, fiber: 0, sugar: 2, micronutrients: { calcium: 510, sodium: 400, phosphorus: 350, b12: 0.8, vitamin_a: 90 } }, micros: ['calcium', 'phosphorus'], microDetails: { calcium: 510, sodium: 400, phosphorus: 350, b12: 0.8, vitamin_a: 90 }, mealSuitability: ['lunch_dinner'], flavor: 'savory', subCategory: 'dairy', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '180b', name: 'Formaggio fresco spalmabile', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Lattosio', alternative: 'Formaggio stagionato o senza lattosio', allergens: ['milk'], nutrition: { calories: 250, protein: 7, carbs: 4, fat: 24, fiber: 0, sugar: 3.5, micronutrients: { calcium: 100, sodium: 350, vitamin_a: 150, phosphorus: 120 } }, micros: ['calcium'], microDetails: { calcium: 100, sodium: 350, vitamin_a: 150, phosphorus: 120 }, mealSuitability: ['breakfast', 'snack'], flavor: 'savory', subCategory: 'dairy', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '181b', name: 'Feta', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Lattosio', alternative: 'Formaggio stagionato senza lattosio', allergens: ['milk'], nutrition: { calories: 264, protein: 14, carbs: 4, fat: 21, fiber: 0, sugar: 4, micronutrients: { calcium: 493, sodium: 917, phosphorus: 337, b12: 1.5, zinc: 2.1 } }, micros: ['calcium', 'sodium'], microDetails: { calcium: 493, sodium: 917, phosphorus: 337, b12: 1.5, zinc: 2.1 }, mealSuitability: ['lunch_dinner'], flavor: 'savory', subCategory: 'dairy', costCategory: 'medium', pricePer100g: 1.35 },

  // --- Verdura aggiuntiva ---
  { id: '182b', name: 'Lattuga', category: 'Verdura', fodmapLevel: 'low', months: [4, 5, 6, 7, 8, 9], nutrition: { calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2, fiber: 1.3, sugar: 0.8, micronutrients: { vitamin_a: 370, vitamin_k: 102, folate: 38, potassium: 194, calcium: 36 } }, micros: ['vitamin_a', 'vitamin_k'], microDetails: { vitamin_a: 370, vitamin_k: 102, folate: 38, potassium: 194, calcium: 36 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '183b', name: 'Sedano', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Polioli', alternative: 'Finocchio o cetriolo', months: [5, 6, 7, 8, 9, 10], nutrition: { calories: 16, protein: 0.7, carbs: 3.6, fat: 0.2, fiber: 1.6, sugar: 1.3, micronutrients: { vitamin_k: 29, potassium: 260, folate: 37, sodium: 80, vitamin_c: 3 } }, micros: ['vitamin_k', 'potassium'], microDetails: { vitamin_k: 29, potassium: 260, folate: 37, sodium: 80, vitamin_c: 3 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '184b', name: 'Fagiolini', category: 'Verdura', fodmapLevel: 'low', months: [6, 7, 8, 9], nutrition: { calories: 31, protein: 1.8, carbs: 7, fat: 0.2, fiber: 2.7, sugar: 3.6, micronutrients: { vitamin_k: 43, folate: 33, vitamin_c: 16, potassium: 211, manganese: 0.2 } }, micros: ['vitamin_k', 'folate'], microDetails: { vitamin_k: 43, folate: 33, vitamin_c: 16, potassium: 211, manganese: 0.2 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '185b', name: 'Piselli', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Fagiolini o zucchine', months: [4, 5, 6], nutrition: { calories: 81, protein: 5.4, carbs: 14, fat: 0.4, fiber: 5.1, sugar: 5.7, micronutrients: { vitamin_k: 25, folate: 65, vitamin_c: 40, manganese: 0.4, phosphorus: 108 } }, micros: ['vitamin_k', 'folate'], microDetails: { vitamin_k: 25, folate: 65, vitamin_c: 40, manganese: 0.4, phosphorus: 108 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '186b', name: 'Carciofo (cuori)', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Zucchine o finocchio', months: [1, 2, 3, 4, 10, 11, 12], nutrition: { calories: 47, protein: 3.3, carbs: 10.5, fat: 0.2, fiber: 5.4, sugar: 1.3, micronutrients: { folate: 89, magnesium: 60, potassium: 370, vitamin_c: 12, vitamin_k: 14 } }, micros: ['folate', 'magnesium'], microDetails: { folate: 89, magnesium: 60, potassium: 370, vitamin_c: 12, vitamin_k: 14 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '187b', name: 'Indivia', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 17, protein: 1.2, carbs: 3.4, fat: 0.3, fiber: 3.1, sugar: 0.8, micronutrients: { vitamin_k: 231, folate: 142, vitamin_a: 146, potassium: 314, calcium: 52 } }, micros: ['vitamin_k', 'folate'], microDetails: { vitamin_k: 231, folate: 142, vitamin_a: 146, potassium: 314, calcium: 52 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '188b', name: 'Scarola', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 15, protein: 1.1, carbs: 3.1, fat: 0.2, fiber: 2.9, sugar: 0.5, micronutrients: { vitamin_k: 250, folate: 80, vitamin_a: 130, potassium: 300, calcium: 50 } }, micros: ['vitamin_k', 'folate'], microDetails: { vitamin_k: 250, folate: 80, vitamin_a: 130, potassium: 300, calcium: 50 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '189b', name: 'Porri', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Erba cipollina o parte verde del porro in piccola quantità', months: [10, 11, 12], nutrition: { calories: 61, protein: 1.5, carbs: 14, fat: 0.3, fiber: 2.2, sugar: 3.9, micronutrients: { vitamin_k: 83, folate: 64, vitamin_a: 83, manganese: 0.5, iron: 2.1 } }, micros: ['vitamin_k', 'folate'], microDetails: { vitamin_k: 83, folate: 64, vitamin_a: 83, manganese: 0.5, iron: 2.1 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '190b', name: 'Ravanello', category: 'Verdura', fodmapLevel: 'medium', months: [3, 4, 5, 9, 10], nutrition: { calories: 16, protein: 0.7, carbs: 3.4, fat: 0.1, fiber: 1.6, sugar: 1.9, micronutrients: { vitamin_c: 15, folate: 25, potassium: 270, calcium: 25 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 15, folate: 25, potassium: 270, calcium: 25 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '191b', name: 'Topinambur', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Patate o carote', months: [10, 11, 12], nutrition: { calories: 73, protein: 2, carbs: 17, fat: 0.2, fiber: 1.8, sugar: 9, micronutrients: { iron: 3.4, potassium: 429, phosphorus: 117, magnesium: 78, vitamin_c: 4 } }, micros: ['iron', 'potassium'], microDetails: { iron: 3.4, potassium: 429, phosphorus: 117, magnesium: 78, vitamin_c: 4 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '192b', name: 'Zucca mantovana', category: 'Verdura', fodmapLevel: 'low', months: [9, 10, 11, 12], nutrition: { calories: 26, protein: 1, carbs: 6, fat: 0.1, fiber: 0.5, sugar: 2.8, micronutrients: { vitamin_a: 426, potassium: 340, vitamin_c: 9, folate: 16, magnesium: 12 } }, micros: ['vitamin_a', 'potassium'], microDetails: { vitamin_a: 426, potassium: 340, vitamin_c: 9, folate: 16, magnesium: 12 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '193b', name: 'Bok choy', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 13, protein: 1.5, carbs: 2.2, fat: 0.2, fiber: 1, sugar: 1.2, micronutrients: { vitamin_c: 45, vitamin_k: 45, vitamin_a: 223, folate: 66, calcium: 105 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 45, vitamin_k: 45, vitamin_a: 223, folate: 66, calcium: 105 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '194b', name: 'Daikon', category: 'Verdura', fodmapLevel: 'low', months: [10, 11, 12], nutrition: { calories: 18, protein: 0.7, carbs: 4, fat: 0.1, fiber: 1.6, sugar: 2.5, micronutrients: { vitamin_c: 22, folate: 37, potassium: 227, calcium: 27 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 22, folate: 37, potassium: 227, calcium: 27 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '195b', name: 'Cuori di palma', category: 'Verdura', fodmapLevel: 'low', nutrition: { calories: 28, protein: 2.5, carbs: 5, fat: 0.7, fiber: 2.4, sugar: 1.5, micronutrients: { vitamin_c: 7, potassium: 170, phosphorus: 70, iron: 1.6, zinc: 0.4 } }, micros: ['potassium'], microDetails: { vitamin_c: 7, potassium: 170, phosphorus: 70, iron: 1.6, zinc: 0.4 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'high', pricePer100g: 2.5 },
  { id: '196b', name: 'Germogli di soia', category: 'Verdura', fodmapLevel: 'low', allergens: ['soy'], nutrition: { calories: 30, protein: 3, carbs: 6, fat: 0.5, fiber: 1, sugar: 4, micronutrients: { vitamin_c: 6, folate: 37, vitamin_k: 19, manganese: 0.2, iron: 0.9 } }, micros: ['folate', 'vitamin_k'], microDetails: { vitamin_c: 6, folate: 37, vitamin_k: 19, manganese: 0.2, iron: 0.9 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },

  // --- Frutta aggiuntiva ---
  { id: '197b', name: 'Mela verde', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Fruttosio', alternative: 'Fragole o kiwi', months: [8, 9, 10, 11], nutrition: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, sugar: 10, micronutrients: { vitamin_c: 4.6, potassium: 107, vitamin_k: 2 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 4.6, potassium: 107, vitamin_k: 2 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '198b', name: 'Pera', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Fruttosio', alternative: 'Kiwi o arancia', months: [8, 9, 10, 11, 12], nutrition: { calories: 57, protein: 0.4, carbs: 15, fat: 0.1, fiber: 3.1, sugar: 10, micronutrients: { vitamin_c: 4.3, potassium: 116, vitamin_k: 4.4, copper: 0.1 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 4.3, potassium: 116, vitamin_k: 4.4, copper: 0.1 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '199b', name: 'Mirtilli', category: 'Frutta', fodmapLevel: 'low', months: [6, 7, 8, 9], nutrition: { calories: 57, protein: 0.7, carbs: 14, fat: 0.3, fiber: 2.4, sugar: 10, micronutrients: { vitamin_c: 9.7, vitamin_k: 19, manganese: 0.3, potassium: 77, vitamin_e: 0.6 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 9.7, vitamin_k: 19, manganese: 0.3, potassium: 77, vitamin_e: 0.6 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '200b', name: 'Lampone', category: 'Frutta', fodmapLevel: 'low', months: [6, 7, 8, 9], nutrition: { calories: 52, protein: 1.2, carbs: 12, fat: 0.7, fiber: 6.5, sugar: 4.4, micronutrients: { vitamin_c: 26, manganese: 0.7, vitamin_k: 8, folate: 21, potassium: 151 } }, micros: ['vitamin_c', 'manganese'], microDetails: { vitamin_c: 26, manganese: 0.7, vitamin_k: 8, folate: 21, potassium: 151 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '201b', name: 'More', category: 'Frutta', fodmapLevel: 'low', months: [6, 7, 8], nutrition: { calories: 43, protein: 1.4, carbs: 10, fat: 0.5, fiber: 5.3, sugar: 4.9, micronutrients: { vitamin_c: 21, vitamin_k: 20, manganese: 0.6, folate: 25, potassium: 162 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 21, vitamin_k: 20, manganese: 0.6, folate: 25, potassium: 162 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '202b', name: 'Mango', category: 'Frutta', fodmapLevel: 'low', nutrition: { calories: 60, protein: 0.8, carbs: 15, fat: 0.4, fiber: 1.6, sugar: 14, micronutrients: { vitamin_c: 36, vitamin_a: 54, folate: 43, potassium: 168, vitamin_e: 1.5 } }, micros: ['vitamin_c', 'vitamin_a'], microDetails: { vitamin_c: 36, vitamin_a: 54, folate: 43, potassium: 168, vitamin_e: 1.5 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '203b', name: 'Papaya', category: 'Frutta', fodmapLevel: 'low', nutrition: { calories: 43, protein: 0.5, carbs: 11, fat: 0.3, fiber: 1.7, sugar: 8, micronutrients: { vitamin_c: 61, vitamin_a: 47, folate: 38, potassium: 182, vitamin_e: 0.3 } }, micros: ['vitamin_c', 'vitamin_a'], microDetails: { vitamin_c: 61, vitamin_a: 47, folate: 38, potassium: 182, vitamin_e: 0.3 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '204b', name: 'Cachi', category: 'Frutta', fodmapLevel: 'low', months: [10, 11], nutrition: { calories: 70, protein: 0.6, carbs: 18, fat: 0.2, fiber: 3.6, sugar: 13, micronutrients: { vitamin_a: 81, vitamin_c: 7.5, potassium: 161, manganese: 0.2, copper: 0.1 } }, micros: ['vitamin_a', 'potassium'], microDetails: { vitamin_a: 81, vitamin_c: 7.5, potassium: 161, manganese: 0.2, copper: 0.1 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '205b', name: 'Melograno', category: 'Frutta', fodmapLevel: 'low', months: [9, 10, 11], nutrition: { calories: 83, protein: 1.7, carbs: 19, fat: 1.2, fiber: 4, sugar: 14, micronutrients: { vitamin_c: 10, vitamin_k: 16, folate: 59, potassium: 236, phosphorus: 36 } }, micros: ['vitamin_c', 'vitamin_k'], microDetails: { vitamin_c: 10, vitamin_k: 16, folate: 59, potassium: 236, phosphorus: 36 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '206b', name: 'Cocco fresco', category: 'Frutta', fodmapLevel: 'low', nutrition: { calories: 354, protein: 3.3, carbs: 15, fat: 33, fiber: 9, sugar: 6, micronutrients: { manganese: 1.5, potassium: 356, magnesium: 32, phosphorus: 113, iron: 2.3 } }, micros: ['manganese', 'potassium'], microDetails: { manganese: 1.5, potassium: 356, magnesium: 32, phosphorus: 113, iron: 2.3 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '207b', name: 'Avocado', category: 'Frutta', fodmapLevel: 'low', nutrition: { calories: 160, protein: 2, carbs: 9, fat: 15, fiber: 7, sugar: 0.7, micronutrients: { potassium: 485, folate: 81, vitamin_k: 21, vitamin_e: 2, magnesium: 29, vitamin_c: 10 } }, micros: ['potassium', 'folate'], microDetails: { potassium: 485, folate: 81, vitamin_k: 21, vitamin_e: 2, magnesium: 29, vitamin_c: 10 }, mealSuitability: ['breakfast', 'lunch_dinner', 'snack'], flavor: 'neutral', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '208b', name: 'Datteri', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Fruttosio', alternative: 'Fichi freschi o uva (porzione controllata)', nutrition: { calories: 282, protein: 2.5, carbs: 75, fat: 0.4, fiber: 8, sugar: 63, micronutrients: { potassium: 656, magnesium: 43, copper: 0.2, manganese: 0.3, iron: 1 } }, micros: ['potassium', 'magnesium'], microDetails: { potassium: 656, magnesium: 43, copper: 0.2, manganese: 0.3, iron: 1 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '209b', name: 'Fichi secchi', category: 'Frutta', fodmapLevel: 'high', triggerGroup: 'Fruttosio', alternative: 'Datteri (piccola porzione) o frutta fresca low-FODMAP', nutrition: { calories: 249, protein: 3.3, carbs: 64, fat: 0.9, fiber: 9.8, sugar: 48, micronutrients: { potassium: 680, calcium: 162, magnesium: 68, iron: 2, phosphorus: 67 } }, micros: ['potassium', 'calcium'], microDetails: { potassium: 680, calcium: 162, magnesium: 68, iron: 2, phosphorus: 67 }, mealSuitability: 'snack', flavor: 'sweet', subCategory: 'fruit', costCategory: 'low', pricePer100g: 0.4 },
  { id: '210b', name: 'Albume (chiara d\'uovo)', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['eggs'], nutrition: { calories: 52, protein: 11, carbs: 0.7, fat: 0.2, fiber: 0, sugar: 0.7, micronutrients: { sodium: 166, potassium: 163, magnesium: 11, phosphorus: 15, selenium: 20 } }, micros: ['selenium'], microDetails: { sodium: 166, potassium: 163, magnesium: 11, phosphorus: 15, selenium: 20 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '211b', name: 'Tuorlo d\'uovo', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['eggs'], nutrition: { calories: 322, protein: 16, carbs: 3.6, fat: 27, fiber: 0, sugar: 0.6, micronutrients: { vitamin_a: 381, vitamin_d: 2, b12: 1.3, iron: 2.7, phosphorus: 542, selenium: 15 } }, micros: ['vitamin_a', 'vitamin_d', 'b12'], microDetails: { vitamin_a: 381, vitamin_d: 2, b12: 1.3, iron: 2.7, phosphorus: 542, selenium: 15 }, mealSuitability: ['breakfast'], flavor: 'neutral', subCategory: 'protein', costCategory: 'low', pricePer100g: 0.4 },
  { id: '212b', name: 'Petto d\'anatra', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 201, protein: 24, carbs: 0, fat: 11, fiber: 0, sugar: 0, micronutrients: { iron: 2.7, zinc: 2.4, b12: 0.4, selenium: 25, phosphorus: 200, sodium: 70 } }, micros: ['iron', 'zinc'], microDetails: { iron: 2.7, zinc: 2.4, b12: 0.4, selenium: 25, phosphorus: 200, sodium: 70 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'high', pricePer100g: 2.5 },
  { id: '213b', name: 'Coniglio', category: 'Proteine/Formaggi', fodmapLevel: 'low', nutrition: { calories: 173, protein: 29, carbs: 0, fat: 6.5, fiber: 0, sugar: 0, micronutrients: { phosphorus: 230, potassium: 350, sodium: 55, magnesium: 25, zinc: 2, b12: 1.5 } }, micros: ['phosphorus', 'potassium'], microDetails: { phosphorus: 230, potassium: 350, sodium: 55, magnesium: 25, zinc: 2, b12: 1.5 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '214b', name: 'Seitan', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Tofu o tempeh', allergens: ['gluten', 'soy'], nutrition: { calories: 370, protein: 75, carbs: 14, fat: 1.9, fiber: 0.6, sugar: 0.6, micronutrients: { iron: 5.2, sodium: 29, phosphorus: 100, magnesium: 25 } }, micros: ['iron'], microDetails: { iron: 5.2, sodium: 29, phosphorus: 100, magnesium: 25 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '215b', name: 'Lenticchie rosse decorticate cotte', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Galattani', alternative: 'Tofu o lenticchie in scatola sciacquate', nutrition: { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9, sugar: 1.8, micronutrients: { iron: 3.3, folate: 180, magnesium: 36, phosphorus: 180, potassium: 370, zinc: 1.3 } }, micros: ['iron', 'folate'], microDetails: { iron: 3.3, folate: 180, magnesium: 36, phosphorus: 180, potassium: 370, zinc: 1.3 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'legume', costCategory: 'low', pricePer100g: 0.4 },
  { id: '216b', name: 'Yogurt bianco naturale', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3, fiber: 0, sugar: 4.7, micronutrients: { calcium: 121, b12: 0.5, phosphorus: 95, sodium: 46, potassium: 155 } }, micros: ['calcium', 'b12'], microDetails: { calcium: 121, b12: 0.5, phosphorus: 95, sodium: 46, potassium: 155 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'dairy', costCategory: 'low', unitWeight: 125, pricePer100g: 0.4 },
  { id: '217b', name: 'Kefir', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 55, protein: 3.3, carbs: 4.5, fat: 2.2, fiber: 0, sugar: 4.5, micronutrients: { calcium: 120, b12: 0.4, phosphorus: 90, sodium: 40, potassium: 150 } }, micros: ['calcium', 'b12'], microDetails: { calcium: 120, b12: 0.4, phosphorus: 90, sodium: 40, potassium: 150 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'dairy', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '218b', name: 'Burro', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 717, protein: 0.9, carbs: 0.1, fat: 81, fiber: 0, sugar: 0.1, micronutrients: { vitamin_a: 684, vitamin_e: 2.3, vitamin_d: 1.5, calcium: 24 } }, micros: ['vitamin_a', 'vitamin_e'], microDetails: { vitamin_a: 684, vitamin_e: 2.3, vitamin_d: 1.5, calcium: 24 }, mealSuitability: 'any', flavor: 'neutral', subCategory: 'fat', costCategory: 'low', pricePer100g: 0.4 },
  { id: '219b', name: 'Pesto (senza aglio)', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['milk', 'tree_nuts'], nutrition: { calories: 450, protein: 5, carbs: 6, fat: 45, fiber: 2, sugar: 1, micronutrients: { vitamin_a: 100, calcium: 80, iron: 1.5, phosphorus: 80 } }, micros: ['vitamin_a', 'calcium'], microDetails: { vitamin_a: 100, calcium: 80, iron: 1.5, phosphorus: 80 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'condiment', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '220b', name: 'Passata di pomodoro', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 32, protein: 1.6, carbs: 7, fat: 0.3, fiber: 1.5, sugar: 4.5, micronutrients: { potassium: 300, vitamin_c: 12, vitamin_a: 35, folate: 9, sodium: 20 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 300, vitamin_c: 12, vitamin_a: 35, folate: 9, sodium: 20 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '221b', name: 'Aceto di mele', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 22, protein: 0, carbs: 0.9, fat: 0, fiber: 0, sugar: 0.4, micronutrients: { sodium: 5, potassium: 73, calcium: 7 } }, micros: ['potassium'], microDetails: { sodium: 5, potassium: 73, calcium: 7 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '222b', name: 'Salsa di soia', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['soy', 'gluten'], nutrition: { calories: 53, protein: 8, carbs: 5, fat: 0.1, fiber: 0.8, sugar: 0.4, micronutrients: { sodium: 5493, iron: 1.5, magnesium: 74, phosphorus: 166, potassium: 435 } }, micros: ['sodium'], microDetails: { sodium: 5493, iron: 1.5, magnesium: 74, phosphorus: 166, potassium: 435 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '223b', name: 'Limone (succo)', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 22, protein: 0.4, carbs: 7, fat: 0.2, fiber: 0.3, sugar: 2.5, micronutrients: { vitamin_c: 39, potassium: 103, calcium: 6, folate: 10 } }, micros: ['vitamin_c'], microDetails: { vitamin_c: 39, potassium: 103, calcium: 6, folate: 10 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '224b', name: 'Tahina (crema di sesamo)', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['sesame'], nutrition: { calories: 595, protein: 17, carbs: 21, fat: 54, fiber: 9, sugar: 0.5, micronutrients: { calcium: 426, magnesium: 95, iron: 8.9, phosphorus: 732, zinc: 4.6, copper: 1.6 } }, micros: ['calcium', 'magnesium', 'iron'], microDetails: { calcium: 426, magnesium: 95, iron: 8.9, phosphorus: 732, zinc: 4.6, copper: 1.6 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'fat', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '225b', name: 'Hummus (senza aglio)', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['sesame'], nutrition: { calories: 166, protein: 8, carbs: 14, fat: 10, fiber: 6, sugar: 0.3, micronutrients: { folate: 83, iron: 2.4, magnesium: 71, phosphorus: 176, zinc: 1.8, manganese: 0.9 } }, micros: ['folate', 'iron'], microDetails: { folate: 83, iron: 2.4, magnesium: 71, phosphorus: 176, zinc: 1.8, manganese: 0.9 }, mealSuitability: ['snack', 'lunch_dinner'], flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '226b', name: 'Maionese', category: 'Condimenti/Altro', fodmapLevel: 'low', allergens: ['eggs'], nutrition: { calories: 680, protein: 1, carbs: 0.6, fat: 75, fiber: 0, sugar: 0.6, micronutrients: { sodium: 635, vitamin_e: 3.3, vitamin_k: 60 } }, micros: ['vitamin_e', 'vitamin_k'], microDetails: { sodium: 635, vitamin_e: 3.3, vitamin_k: 60 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '227b', name: 'Senape (salsa)', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 66, protein: 4, carbs: 5, fat: 4, fiber: 3, sugar: 2, micronutrients: { sodium: 1135, manganese: 0.4, phosphorus: 106, selenium: 21 } }, micros: ['sodium'], microDetails: { sodium: 1135, manganese: 0.4, phosphorus: 106, selenium: 21 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '228b', name: 'Brodo vegetale', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 6, protein: 0.3, carbs: 1, fat: 0.1, fiber: 0.1, sugar: 0.5, micronutrients: { sodium: 400, potassium: 50 } }, micros: ['sodium'], microDetails: { sodium: 400, potassium: 50 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '229b', name: 'Acqua', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, micronutrients: { sodium: 5, calcium: 10, magnesium: 3 } }, micros: ['calcium'], microDetails: { sodium: 5, calcium: 10, magnesium: 3 }, mealSuitability: 'any', flavor: 'neutral', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },

  // --- Condimenti e dolcificanti aggiuntivi (referenziati da recipesData.ts) ---
  { id: '43', name: 'Sciroppo d\'acero', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 260, protein: 0, carbs: 67, fat: 0, fiber: 0, sugar: 60, micronutrients: { manganese: 2.9, zinc: 3.6, calcium: 102, potassium: 212, magnesium: 21 } }, micros: ['manganese', 'zinc'], microDetails: { manganese: 2.9, zinc: 3.6, calcium: 102, potassium: 212, magnesium: 21 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'condiment', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '44', name: 'Zenzero fresco', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 80, protein: 1.8, carbs: 18, fat: 0.2, fiber: 2, sugar: 1.7, micronutrients: { potassium: 415, magnesium: 43, vitamin_c: 5, phosphorus: 34 } }, micros: ['potassium', 'magnesium'], microDetails: { potassium: 415, magnesium: 43, vitamin_c: 5, phosphorus: 34 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'spice', costCategory: 'low', pricePer100g: 0.4 },
  { id: '60', name: 'Curcuma in polvere', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 312, protein: 10, carbs: 67, fat: 3.2, fiber: 23, sugar: 3.2, micronutrients: { iron: 55, manganese: 7.8, potassium: 2080, calcium: 168, magnesium: 171 } }, micros: ['iron', 'manganese'], microDetails: { iron: 55, manganese: 7.8, potassium: 2080, calcium: 168, magnesium: 171 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'spice', costCategory: 'low', pricePer100g: 0.4 },
  { id: '65', name: 'Acqua minerale', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, micronutrients: { calcium: 50, magnesium: 20, sodium: 10, potassium: 5 } }, micros: ['calcium', 'magnesium'], microDetails: { calcium: 50, magnesium: 20, sodium: 10, potassium: 5 }, mealSuitability: 'any', flavor: 'neutral', subCategory: 'condiment', costCategory: 'low', pricePer100g: 0.4 },
  { id: '66', name: 'Latte di avena', category: 'Condimenti/Altro', fodmapLevel: 'low', nutrition: { calories: 45, protein: 1, carbs: 6.7, fat: 1.5, fiber: 0.8, sugar: 4, micronutrients: { calcium: 120, vitamin_d: 1.2, iron: 0.3, potassium: 150 } }, micros: ['calcium', 'vitamin_d'], microDetails: { calcium: 120, vitamin_d: 1.2, iron: 0.3, potassium: 150 }, mealSuitability: ['breakfast', 'snack'], flavor: 'neutral', subCategory: 'dairy', costCategory: 'medium', pricePer100g: 1.35 },

  // --- Alimenti FODMAP Medio (aggiunti per sistema a 3 livelli) ---
  { id: '230b', name: 'Broccoli', category: 'Verdura', fodmapLevel: 'medium', triggerGroup: 'Fruttani', alternative: 'Spinaci o zucchine', months: [10, 11, 12, 1, 2, 3], nutrition: { calories: 34, protein: 2.8, carbs: 6.6, fat: 0.4, fiber: 2.6, sugar: 1.7, micronutrients: { vitamin_c: 89, vitamin_k: 102, folate: 63, potassium: 316, calcium: 47 } }, micros: ['vitamin_c', 'vitamin_k', 'folate'], microDetails: { vitamin_c: 89, vitamin_k: 102, folate: 63, potassium: 316, calcium: 47 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', fodmapDetails: { fructans: { level: 'medium', amountGrams: 0.3, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 75g (1/2 tazza), moderata 150g' } } },
  { id: '231b', name: 'Cavolfiore', category: 'Verdura', fodmapLevel: 'medium', triggerGroup: 'Fruttani', alternative: 'Cavolo cinese o peperoni', months: [10, 11, 12, 1, 2, 3], nutrition: { calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2, sugar: 1.9, micronutrients: { vitamin_c: 48, vitamin_k: 16, folate: 57, potassium: 299, phosphorus: 44 } }, micros: ['vitamin_c', 'vitamin_k', 'folate'], microDetails: { vitamin_c: 48, vitamin_k: 16, folate: 57, potassium: 299, phosphorus: 44 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', fodmapDetails: { fructans: { level: 'medium', amountGrams: 0.2, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 75g (1/2 tazza), moderata 150g' } } },
  { id: '232b', name: 'Cavolini di Bruxelles', category: 'Verdura', fodmapLevel: 'medium', triggerGroup: 'Fruttani', alternative: 'Spinaci o fagiolini', months: [10, 11, 12, 1, 2], nutrition: { calories: 43, protein: 3.4, carbs: 9, fat: 0.3, fiber: 3.8, sugar: 2.2, micronutrients: { vitamin_c: 85, vitamin_k: 177, folate: 61, potassium: 389, manganese: 0.3 } }, micros: ['vitamin_c', 'vitamin_k', 'folate'], microDetails: { vitamin_c: 85, vitamin_k: 177, folate: 61, potassium: 389, manganese: 0.3 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', fodmapDetails: { fructans: { level: 'medium', amountGrams: 0.4, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 75g (4-5 cavolini), moderata 150g' } } },
  { id: '233b', name: 'Piselli freschi', category: 'Verdura', fodmapLevel: 'medium', triggerGroup: 'Galattani', alternative: 'Fagiolini o zucchine', months: [4, 5, 6], nutrition: { calories: 81, protein: 5.4, carbs: 14, fat: 0.4, fiber: 5.1, sugar: 5.7, micronutrients: { vitamin_c: 40, vitamin_k: 25, folate: 65, manganese: 0.4 } }, micros: ['vitamin_c', 'vitamin_k', 'folate'], microDetails: { vitamin_c: 40, vitamin_k: 25, folate: 65, manganese: 0.4 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'low', fodmapDetails: { galactans: { level: 'medium', amountGrams: 0.5, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 75g (1/2 tazza), moderata 150g' } } },
  { id: '234b', name: 'Mais dolce', category: 'Verdura', fodmapLevel: 'medium', triggerGroup: 'Fruttani', alternative: 'Riso o patate', months: [7, 8, 9], nutrition: { calories: 86, protein: 3.3, carbs: 19, fat: 1.4, fiber: 2.7, sugar: 3.2, micronutrients: { folate: 42, vitamin_c: 7, magnesium: 37, phosphorus: 89 } }, micros: ['folate', 'magnesium'], microDetails: { folate: 42, vitamin_c: 7, magnesium: 37, phosphorus: 89 }, mealSuitability: 'lunch_dinner', flavor: 'sweet', subCategory: 'vegetable', costCategory: 'low', fodmapDetails: { fructans: { level: 'medium', amountGrams: 0.3, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 75g (1/2 pannocchia), moderata 150g' } } },
  { id: '235b', name: 'Pesche', category: 'Frutta', fodmapLevel: 'medium', triggerGroup: 'Polioli', alternative: 'Fragole o mirtilli', months: [6, 7, 8], nutrition: { calories: 39, protein: 0.9, carbs: 9.5, fat: 0.3, fiber: 1.5, sugar: 8.4, micronutrients: { vitamin_c: 6.6, vitamin_a: 16, potassium: 190 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 6.6, vitamin_a: 16, potassium: 190 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', fodmapDetails: { sorbitol: { level: 'medium', amountGrams: 0.8, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 65g (1/2 pesca media), moderata 130g' } } },
  { id: '236b', name: 'Prugne', category: 'Frutta', fodmapLevel: 'medium', triggerGroup: 'Polioli', alternative: 'Uva o kiwi', months: [8, 9], nutrition: { calories: 46, protein: 0.7, carbs: 11, fat: 0.3, fiber: 1.4, sugar: 9.9, micronutrients: { vitamin_c: 9.5, vitamin_k: 6.4, potassium: 157, copper: 0.1 } }, micros: ['vitamin_c', 'vitamin_k', 'potassium'], microDetails: { vitamin_c: 9.5, vitamin_k: 6.4, potassium: 157, copper: 0.1 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'medium', fodmapDetails: { sorbitol: { level: 'medium', amountGrams: 1.2, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 65g (1 prugna media), moderata 130g' } } },
  { id: '237b', name: 'Ciliegie', category: 'Frutta', fodmapLevel: 'medium', triggerGroup: 'Polioli', alternative: 'Fragole o lamponi', months: [5, 6, 7], nutrition: { calories: 63, protein: 1.1, carbs: 16, fat: 0.2, fiber: 2.1, sugar: 12.8, micronutrients: { vitamin_c: 7, potassium: 222, copper: 0.1, manganese: 0.1 } }, micros: ['vitamin_c', 'potassium'], microDetails: { vitamin_c: 7, potassium: 222, copper: 0.1, manganese: 0.1 }, mealSuitability: ['breakfast', 'snack'], flavor: 'sweet', subCategory: 'fruit', costCategory: 'high', fodmapDetails: { sorbitol: { level: 'medium', amountGrams: 0.6, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: porzione sicura 60g (6-7 ciliegie), moderata 120g' } } },
  { id: '238b', name: 'Aglio', category: 'Condimenti/Altro', fodmapLevel: 'medium', triggerGroup: 'Fruttani', alternative: 'Olio aromatizzato all\'aglio o erba cipollina', nutrition: { calories: 149, protein: 6.4, carbs: 33, fat: 0.5, fiber: 2.1, sugar: 1, micronutrients: { manganese: 1.7, vitamin_c: 31, vitamin_b6: 1.2, selenium: 14, calcium: 181 } }, micros: ['manganese', 'vitamin_c', 'vitamin_b6'], microDetails: { manganese: 1.7, vitamin_c: 31, vitamin_b6: 1.2, selenium: 14, calcium: 181 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'spice', costCategory: 'low', fodmapDetails: { fructans: { level: 'high', amountGrams: 1.5, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: aglio intero alto FODMAP; olio aromatizzato all\'aglio è low FODMAP (fruttani non solubili in olio)' } } },
  { id: '239b', name: 'Cipolla', category: 'Condimenti/Altro', fodmapLevel: 'medium', triggerGroup: 'Fruttani', alternative: 'Parte verde del porro o erba cipollina', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nutrition: { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7, sugar: 4.2, micronutrients: { vitamin_c: 7.4, folate: 19, potassium: 146, manganese: 0.1 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 7.4, folate: 19, potassium: 146, manganese: 0.1 }, mealSuitability: 'any', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', fodmapDetails: { fructans: { level: 'high', amountGrams: 1.8, thresholdGrams: 0.5, portionDependent: true, sourceOrNote: 'Monash University: cipolla intera alto FODMAP; parte verde del porro è low FODMAP' } } },
  // ==================== ALIMENTI MEDITERRANEI AGGIUNTIVI ====================
  { id: '230c', name: 'Focaccia', category: 'Carboidrati/Cereali', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Pane senza glutine o riso', allergens: ['gluten'], nutrition: { calories: 290, protein: 9, carbs: 55, fat: 2, fiber: 3, sugar: 2, micronutrients: { iron: 2.5, folate: 35, sodium: 400, phosphorus: 120 } }, micros: ['iron', 'folate'], microDetails: { iron: 2.5, folate: 35, sodium: 400, phosphorus: 120 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'bread', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '230d', name: 'Ricotta salata', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 140, protein: 14, carbs: 2, fat: 8, fiber: 0, sugar: 0, micronutrients: { calcium: 500, sodium: 400, phosphorus: 150, b12: 0.6 } }, micros: ['calcium', 'b12'], microDetails: { calcium: 500, sodium: 400, phosphorus: 150, b12: 0.6 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'dairy', costCategory: 'medium', unitWeight: 100, pricePer100g: 1.35 },
  { id: '230e', name: 'Salsiccia', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 250, protein: 12, carbs: 0, fat: 26, fiber: 0, sugar: 0, micronutrients: { sodium: 900, zinc: 1.5, b12: 0.4, phosphorus: 150 } }, micros: ['sodium', 'zinc'], microDetails: { sodium: 900, zinc: 1.5, b12: 0.4, phosphorus: 150 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
  { id: '230f', name: 'Fagioli borlotti', category: 'Proteine/Formaggi', fodmapLevel: 'high', triggerGroup: 'Galattani', alternative: 'Tofu o lenticchie in scatola scolate e risciacquate', allergens: ['lupins'], nutrition: { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9, sugar: 1.8, micronutrients: { iron: 5.5, folate: 379, magnesium: 140, zinc: 2.5, sodium: 5, potassium: 350, phosphorus: 360, copper: 0.5, manganese: 1.0 } }, micros: ['iron', 'folate', 'magnesium', 'zinc'], microDetails: { iron: 5.5, folate: 379, magnesium: 140, zinc: 2.5, sodium: 5, potassium: 350, phosphorus: 360, copper: 0.5, manganese: 1.0 }, mealSuitability: 'lunch_dinner', flavor: 'neutral', subCategory: 'legume', costCategory: 'low', pricePer100g: 0.4 },
  { id: '230g', name: 'Broccolini', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nutrition: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6, sugar: 1.7, micronutrients: { vitamin_c: 89, vitamin_k: 102, folate: 63, potassium: 316, calcium: 47 } }, micros: ['vitamin_c', 'vitamin_k', 'folate'], microDetails: { vitamin_c: 89, vitamin_k: 102, folate: 63, potassium: 316, calcium: 47 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '230h', name: 'Carciofi', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Finocchi (porzione moderata) o ravanelli', months: [1, 2, 3, 4, 5, 10, 11, 12], nutrition: { calories: 47, protein: 3.3, carbs: 10.5, fat: 0.2, fiber: 5.4, sugar: 1.3, micronutrients: { folate: 89, magnesium: 60, potassium: 370, sodium: 94, vitamin_c: 12, vitamin_k: 14 } }, micros: ['folate', 'magnesium', 'potassium'], microDetails: { folate: 89, magnesium: 60, potassium: 370, sodium: 94, vitamin_c: 12, vitamin_k: 14 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '230i', name: 'Porro', category: 'Verdura', fodmapLevel: 'high', triggerGroup: 'Fruttani', alternative: 'Erba cipollina o parte verde del porro in piccola quantità', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nutrition: { calories: 61, protein: 1.5, carbs: 14, fat: 0.3, fiber: 2.2, sugar: 3.9, micronutrients: { vitamin_k: 83, folate: 64, vitamin_a: 83, manganese: 0.5, iron: 2.1 } }, micros: ['vitamin_k', 'folate'], microDetails: { vitamin_k: 83, folate: 64, vitamin_a: 83, manganese: 0.5, iron: 2.1 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '230j', name: 'Fiori di zucca', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nutrition: { calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2, sugar: 1.9, micronutrients: { vitamin_c: 48, folate: 57, sodium: 15, vitamin_k: 15, vitamin_b6: 0.2 } }, micros: ['vitamin_c', 'folate'], microDetails: { vitamin_c: 48, folate: 57, sodium: 15, vitamin_k: 15, vitamin_b6: 0.2 }, mealSuitability: 'lunch_dinner', flavor: 'savory', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '230k', name: 'Patate lesse', category: 'Verdura', fodmapLevel: 'low', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], nutrition: { calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2, sugar: 0.5, micronutrients: { potassium: 425, vitamin_c: 20, sodium: 6, vitamin_b6: 0.3, magnesium: 23 } }, micros: ['potassium', 'vitamin_c'], microDetails: { potassium: 425, vitamin_c: 20, sodium: 6, vitamin_b6: 0.3, magnesium: 23 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'neutral', subCategory: 'vegetable', costCategory: 'low', pricePer100g: 0.4 },
  { id: '230l', name: 'Prosciutto cotto', category: 'Proteine/Formaggi', fodmapLevel: 'low', allergens: ['milk'], nutrition: { calories: 160, protein: 26, carbs: 0, fat: 6, fiber: 0, sugar: 0, micronutrients: { sodium: 1200, zinc: 2, b12: 0.7, phosphorus: 220, iron: 1 } }, micros: ['sodium', 'zinc'], microDetails: { sodium: 1200, zinc: 2, b12: 0.7, phosphorus: 220, iron: 1 }, mealSuitability: ['breakfast', 'lunch_dinner'], flavor: 'savory', subCategory: 'protein', costCategory: 'medium', pricePer100g: 1.35 },
];

// ==================== AMINOACIDI ESSENZIALI (g per 100g, valori USDA/INRAN) ====================
// Profili riutilizzabili per categoria di alimento; ogni ID del database è mappato a un profilo.
const AA_PROFILES: Record<string, Partial<Record<AminoAcidKey, number>>> = {
  // Cereali integrali / pane di frumento (proteina ~9-14%)
  wheat: { histidine: 0.26, isoleucine: 0.42, leucine: 0.78, lysine: 0.28, methionine: 0.21, phenylalanine: 0.55, threonine: 0.32, tryptophan: 0.13, valine: 0.48 },
  // Riso (bianco/integrale/basmati/arborio/carnaroli) (proteina ~6.5-7%)
  rice: { histidine: 0.15, isoleucine: 0.25, leucine: 0.50, lysine: 0.22, methionine: 0.13, phenylalanine: 0.35, threonine: 0.22, tryptophan: 0.07, valine: 0.35 },
  // Avena (proteina ~17%)
  oats: { histidine: 0.42, isoleucine: 0.65, leucine: 1.20, lysine: 0.75, methionine: 0.30, phenylalanine: 0.85, threonine: 0.55, tryptophan: 0.18, valine: 0.82 },
  // Quinoa (proteina ~14%)
  quinoa: { histidine: 0.41, isoleucine: 0.50, leucine: 0.84, lysine: 0.77, methionine: 0.30, phenylalanine: 0.59, threonine: 0.42, tryptophan: 0.12, valine: 0.59 },
  // Grano saraceno (proteina ~13%)
  buckwheat: { histidine: 0.36, isoleucine: 0.46, leucine: 0.78, lysine: 0.66, methionine: 0.25, phenylalanine: 0.54, threonine: 0.44, tryptophan: 0.16, valine: 0.58 },
  // Mais / polenta (proteina ~9%)
  corn: { histidine: 0.26, isoleucine: 0.33, leucine: 1.10, lysine: 0.24, methionine: 0.20, phenylalanine: 0.49, threonine: 0.37, tryptophan: 0.06, valine: 0.43 },
  // Amaranto (proteina ~14%)
  amaranth: { histidine: 0.40, isoleucine: 0.46, leucine: 0.88, lysine: 0.75, methionine: 0.28, phenylalanine: 0.58, threonine: 0.49, tryptophan: 0.18, valine: 0.68 },
  // Miglio / sorgo (proteina ~11%)
  millet: { histidine: 0.27, isoleucine: 0.42, leucine: 1.30, lysine: 0.26, methionine: 0.32, phenylalanine: 0.58, threonine: 0.36, tryptophan: 0.14, valine: 0.53 },
  // Pane/pasta senza glutine (proteina ~5%)
  glutenFree: { histidine: 0.14, isoleucine: 0.25, leucine: 0.45, lysine: 0.20, methionine: 0.12, phenylalanine: 0.31, threonine: 0.20, tryptophan: 0.07, valine: 0.31 },
  // Shirataki/konjac (proteina ~0.2%)
  shirataki: { histidine: 0.01, isoleucine: 0.01, leucine: 0.02, lysine: 0.01, methionine: 0.01, phenylalanine: 0.01, threonine: 0.01, tryptophan: 0.005, valine: 0.02 },
  // Castagne (proteina ~2.4%)
  chestnut: { histidine: 0.06, isoleucine: 0.09, leucine: 0.15, lysine: 0.13, methionine: 0.04, phenylalanine: 0.10, threonine: 0.08, tryptophan: 0.03, valine: 0.12 },
  // Verdure a foglia (spinaci, bietole, lattuga, rucola, cavolo nero)
  leafy: { histidine: 0.13, isoleucine: 0.24, leucine: 0.43, lysine: 0.20, methionine: 0.09, phenylalanine: 0.27, threonine: 0.19, tryptophan: 0.07, valine: 0.28 },
  // Crucifere (broccoli, cavolfiore, cavoli, cavolini Bruxelles, bok choy)
  cruciferous: { histidine: 0.12, isoleucine: 0.19, leucine: 0.29, lysine: 0.21, methionine: 0.08, phenylalanine: 0.20, threonine: 0.16, tryptophan: 0.05, valine: 0.24 },
  // Verdure varie (zucchine, carote, peperoni, pomodori, melanzane, cetrioli, finocchi, ravanelli, fagiolini, zucca, patate dolci)
  vegetable: { histidine: 0.09, isoleucine: 0.14, leucine: 0.20, lysine: 0.14, methionine: 0.05, phenylalanine: 0.14, threonine: 0.12, tryptophan: 0.04, valine: 0.16 },
  // Patate (proteina ~2%)
  potato: { histidine: 0.06, isoleucine: 0.10, leucine: 0.15, lysine: 0.12, methionine: 0.05, phenylalanine: 0.12, threonine: 0.08, tryptophan: 0.03, valine: 0.12 },
  // Frutta generica (mele, pere, arance, kiwi, uva, melone, ananas, frutti di bosco)
  fruit: { histidine: 0.03, isoleucine: 0.05, leucine: 0.08, lysine: 0.06, methionine: 0.02, phenylalanine: 0.05, threonine: 0.05, tryptophan: 0.02, valine: 0.06 },
  // Frutta secca essiccata (prugne, datteri, fichi, uva passa)
  driedFruit: { histidine: 0.09, isoleucine: 0.14, leucine: 0.20, lysine: 0.16, methionine: 0.05, phenylalanine: 0.13, threonine: 0.12, tryptophan: 0.03, valine: 0.16 },
  // Latte vaccino (proteina ~3.2%)
  milk: { histidine: 0.08, isoleucine: 0.15, leucine: 0.27, lysine: 0.21, methionine: 0.07, phenylalanine: 0.14, threonine: 0.13, tryptophan: 0.04, valine: 0.17 },
  // Formaggio stagionato (Parmigiano, proteina ~38%)
  hardCheese: { histidine: 0.95, isoleucine: 1.60, leucine: 2.90, lysine: 2.30, methionine: 0.90, phenylalanine: 1.50, threonine: 1.40, tryptophan: 0.40, valine: 1.90 },
  // Formaggio fresco (mozzarella, ricotta, feta, spalmabile, proteina ~14-18%)
  freshCheese: { histidine: 0.50, isoleucine: 0.70, leucine: 1.10, lysine: 0.90, methionine: 0.35, phenylalanine: 0.60, threonine: 0.55, tryptophan: 0.15, valine: 0.75 },
  // Yogurt (proteina ~3.5-9%)
  yogurt: { histidine: 0.08, isoleucine: 0.16, leucine: 0.29, lysine: 0.23, methionine: 0.08, phenylalanine: 0.16, threonine: 0.14, tryptophan: 0.05, valine: 0.18 },
  // Uova intere (proteina ~22% in ~155kcal; valori per 100g)
  egg: { histidine: 0.31, isoleucine: 0.54, leucine: 0.86, lysine: 0.70, methionine: 0.38, phenylalanine: 0.68, threonine: 0.55, tryptophan: 0.17, valine: 0.68 },
  // Albume (proteina ~11%)
  eggWhite: { histidine: 0.30, isoleucine: 0.65, leucine: 0.98, lysine: 0.76, methionine: 0.40, phenylalanine: 0.71, threonine: 0.52, tryptophan: 0.13, valine: 0.88 },
  // Tuorlo (proteina ~16%)
  eggYolk: { histidine: 0.42, isoleucine: 0.82, leucine: 1.22, lysine: 0.98, methionine: 0.38, phenylalanine: 0.94, threonine: 0.78, tryptophan: 0.19, valine: 0.96 },
  // Pollo/Tacchino (proteina ~27-31%)
  poultry: { histidine: 0.42, isoleucine: 0.65, leucine: 0.98, lysine: 1.10, methionine: 0.35, phenylalanine: 0.52, threonine: 0.60, tryptophan: 0.15, valine: 0.68 },
  // Manzo/Maiale/Anatra/Coniglio (proteina ~20-27%)
  redMeat: { histidine: 0.45, isoleucine: 0.60, leucine: 1.05, lysine: 1.15, methionine: 0.33, phenylalanine: 0.50, threonine: 0.58, tryptophan: 0.14, valine: 0.65 },
  // Pesce bianco (merluzzo, orata, branzino; proteina ~18-20%)
  whiteFish: { histidine: 0.36, isoleucine: 0.55, leucine: 0.92, lysine: 1.05, methionine: 0.35, phenylalanine: 0.48, threonine: 0.52, tryptophan: 0.14, valine: 0.62 },
  // Pesce azzurro (salmone, sgombro, sardine, tonno; proteina ~20-25%)
  oilyFish: { histidine: 0.38, isoleucine: 0.58, leucine: 0.98, lysine: 1.12, methionine: 0.36, phenylalanine: 0.50, threonine: 0.56, tryptophan: 0.15, valine: 0.66 },
  // Crostacei (gamberetti; proteina ~24%)
  shellfish: { histidine: 0.27, isoleucine: 0.58, leucine: 1.00, lysine: 1.10, methionine: 0.34, phenylalanine: 0.50, threonine: 0.56, tryptophan: 0.14, valine: 0.62 },
  // Legumi (fagioli, lenticchie, ceci, piselli; proteina ~9-20%)
  legume: { histidine: 0.30, isoleucine: 0.46, leucine: 0.80, lysine: 0.75, methionine: 0.15, phenylalanine: 0.55, threonine: 0.40, tryptophan: 0.12, valine: 0.50 },
  // Tofu (proteina ~17%)
  tofu: { histidine: 0.42, isoleucine: 0.46, leucine: 0.78, lysine: 0.62, methionine: 0.13, phenylalanine: 0.52, threonine: 0.38, tryptophan: 0.14, valine: 0.50 },
  // Tempeh (proteina ~20%)
  tempeh: { histidine: 0.50, isoleucine: 0.55, leucine: 0.90, lysine: 0.75, methionine: 0.16, phenylalanine: 0.60, threonine: 0.45, tryptophan: 0.15, valine: 0.60 },
  // Seitan (proteina ~75%)
  seitan: { histidine: 1.90, isoleucine: 2.80, leucine: 5.20, lysine: 1.80, methionine: 1.40, phenylalanine: 3.70, threonine: 2.10, tryptophan: 0.90, valine: 3.20 },
  // Frutta secca oleosa (mandorle, noci, pinoli; proteina ~14-21%)
  nuts: { histidine: 0.46, isoleucine: 0.71, leucine: 1.50, lysine: 0.58, methionine: 0.22, phenylalanine: 1.10, threonine: 0.60, tryptophan: 0.18, valine: 0.95 },
  // Semi (chia, zucca, sesamo; proteina ~17-30%)
  seeds: { histidine: 0.55, isoleucine: 0.75, leucine: 1.30, lysine: 0.85, methionine: 0.50, phenylalanine: 1.00, threonine: 0.65, tryptophan: 0.20, valine: 0.90 },
  // Olio / grassi puri (nessun amminoacido)
  oil: { histidine: 0, isoleucine: 0, leucine: 0, lysine: 0, methionine: 0, phenylalanine: 0, threonine: 0, tryptophan: 0, valine: 0 },
  // Condimenti / spezie in piccola porzione (valori trascurabili)
  condiment: { histidine: 0.02, isoleucine: 0.04, leucine: 0.06, lysine: 0.05, methionine: 0.02, phenylalanine: 0.04, threonine: 0.04, tryptophan: 0.01, valine: 0.05 },
  // Cioccolato fondente (proteina ~8%)
  chocolate: { histidine: 0.16, isoleucine: 0.30, leucine: 0.55, lysine: 0.35, methionine: 0.18, phenylalanine: 0.34, threonine: 0.28, tryptophan: 0.10, valine: 0.38 },
  // Dolcificanti (miele, sciroppo; nessun amminoacido rilevante)
  sweetener: { histidine: 0, isoleucine: 0, leucine: 0, lysine: 0, methionine: 0, phenylalanine: 0, threonine: 0, tryptophan: 0, valine: 0 },
  // Olive (proteina ~1%)
  olive: { histidine: 0.01, isoleucine: 0.02, leucine: 0.03, lysine: 0.02, methionine: 0.01, phenylalanine: 0.02, threonine: 0.02, tryptophan: 0.005, valine: 0.03 },
};

const AMINO_ACIDS_BY_FOOD: Record<string, Partial<Record<AminoAcidKey, number>>> = {
  // Cereali e carboidrati
  '1': AA_PROFILES.wheat, '16': AA_PROFILES.wheat, '152': AA_PROFILES.wheat, '153': AA_PROFILES.wheat,
  '143': AA_PROFILES.wheat, '144': AA_PROFILES.wheat, '46': AA_PROFILES.wheat, '154': AA_PROFILES.wheat,
  '2': AA_PROFILES.rice, '94': AA_PROFILES.rice, '112': AA_PROFILES.rice, '113': AA_PROFILES.rice,
  '114': AA_PROFILES.rice, '145': AA_PROFILES.rice, '146': AA_PROFILES.rice, '147': AA_PROFILES.rice,
  '150': AA_PROFILES.rice, '151': AA_PROFILES.rice, '155': AA_PROFILES.rice, '74': AA_PROFILES.rice,
  '3': AA_PROFILES.oats, '149': AA_PROFILES.oats,
  '15': AA_PROFILES.quinoa,
  '17': AA_PROFILES.buckwheat,
  '96': AA_PROFILES.corn, '97': AA_PROFILES.corn, '107': AA_PROFILES.corn, '110': AA_PROFILES.corn,
  '111': AA_PROFILES.corn, '115': AA_PROFILES.corn, '116': AA_PROFILES.corn, '117': AA_PROFILES.corn,
  '118': AA_PROFILES.corn, '119': AA_PROFILES.corn, '156': AA_PROFILES.corn, '158': AA_PROFILES.corn,
  '108': AA_PROFILES.amaranth, '109': AA_PROFILES.millet, '120': AA_PROFILES.millet,
  '95': AA_PROFILES.glutenFree, '98': AA_PROFILES.glutenFree, '18': AA_PROFILES.glutenFree, '148': AA_PROFILES.glutenFree,
  '45': AA_PROFILES.shirataki,
  '159': AA_PROFILES.chestnut, '160': AA_PROFILES.chestnut,
  '157': AA_PROFILES.potato,
  // Verdura
  '19': AA_PROFILES.leafy, '50': AA_PROFILES.leafy, '128': AA_PROFILES.leafy, '177': AA_PROFILES.leafy,
  '178': AA_PROFILES.leafy, '182b': AA_PROFILES.leafy, '187b': AA_PROFILES.leafy, '188b': AA_PROFILES.leafy,
  '47': AA_PROFILES.cruciferous, '23': AA_PROFILES.cruciferous, '121': AA_PROFILES.cruciferous,
  '122': AA_PROFILES.cruciferous, '123': AA_PROFILES.cruciferous, '124': AA_PROFILES.cruciferous,
  '129': AA_PROFILES.cruciferous, '130': AA_PROFILES.cruciferous, '131': AA_PROFILES.cruciferous,
  '170': AA_PROFILES.cruciferous, '171': AA_PROFILES.cruciferous, '172': AA_PROFILES.cruciferous,
  '173': AA_PROFILES.cruciferous, '174': AA_PROFILES.cruciferous, '176': AA_PROFILES.cruciferous,
  '184': AA_PROFILES.cruciferous, '185': AA_PROFILES.cruciferous, '193b': AA_PROFILES.cruciferous,
  '230b': AA_PROFILES.cruciferous, '231b': AA_PROFILES.cruciferous, '232b': AA_PROFILES.cruciferous,
  '5': AA_PROFILES.vegetable, '6': AA_PROFILES.vegetable, '20': AA_PROFILES.vegetable, '21': AA_PROFILES.vegetable,
  '22': AA_PROFILES.vegetable, '25': AA_PROFILES.vegetable, '26': AA_PROFILES.vegetable, '49': AA_PROFILES.vegetable,
  '51': AA_PROFILES.vegetable, '125': AA_PROFILES.vegetable, '126': AA_PROFILES.vegetable, '127': AA_PROFILES.vegetable,
  '142': AA_PROFILES.vegetable, '175': AA_PROFILES.vegetable, '179': AA_PROFILES.vegetable, '180': AA_PROFILES.vegetable,
  '182': AA_PROFILES.vegetable, '183': AA_PROFILES.vegetable, '184b': AA_PROFILES.vegetable, '190b': AA_PROFILES.vegetable,
  '192b': AA_PROFILES.vegetable, '194b': AA_PROFILES.vegetable, '195b': AA_PROFILES.vegetable, '196b': AA_PROFILES.vegetable,
  '234b': AA_PROFILES.vegetable, '7': AA_PROFILES.vegetable, '186b': AA_PROFILES.vegetable, '48': AA_PROFILES.vegetable,
  '181': AA_PROFILES.vegetable, '183b': AA_PROFILES.vegetable, '185b': AA_PROFILES.legume, '233b': AA_PROFILES.legume,
  '189b': AA_PROFILES.vegetable, '191b': AA_PROFILES.vegetable,
  '24': AA_PROFILES.potato,
  // Frutta
  '8': AA_PROFILES.fruit, '9': AA_PROFILES.fruit, '10': AA_PROFILES.fruit, '27': AA_PROFILES.fruit,
  '103': AA_PROFILES.fruit, '28': AA_PROFILES.fruit, '29': AA_PROFILES.fruit, '30': AA_PROFILES.fruit,
  '31': AA_PROFILES.fruit, '32': AA_PROFILES.fruit, '52': AA_PROFILES.fruit, '53': AA_PROFILES.fruit,
  '55': AA_PROFILES.fruit, '132': AA_PROFILES.fruit, '133': AA_PROFILES.fruit, '134': AA_PROFILES.fruit,
  '135': AA_PROFILES.fruit, '136': AA_PROFILES.fruit, '137': AA_PROFILES.fruit, '138': AA_PROFILES.fruit,
  '139': AA_PROFILES.fruit, '140': AA_PROFILES.fruit, '197b': AA_PROFILES.fruit, '198b': AA_PROFILES.fruit,
  '199b': AA_PROFILES.fruit, '200b': AA_PROFILES.fruit, '201b': AA_PROFILES.fruit, '202b': AA_PROFILES.fruit,
  '203b': AA_PROFILES.fruit, '204b': AA_PROFILES.fruit, '205b': AA_PROFILES.fruit, '206b': AA_PROFILES.fruit,
  '207b': AA_PROFILES.fruit, '235b': AA_PROFILES.fruit, '236b': AA_PROFILES.fruit, '237b': AA_PROFILES.fruit,
  '54': AA_PROFILES.driedFruit, '208b': AA_PROFILES.driedFruit, '209b': AA_PROFILES.driedFruit,
  // Latticini e proteine
  '11': AA_PROFILES.milk, '216b': AA_PROFILES.milk, '217b': AA_PROFILES.milk,
  '12': AA_PROFILES.hardCheese,
  '36': AA_PROFILES.yogurt,
  '13': AA_PROFILES.egg, '210b': AA_PROFILES.eggWhite, '211b': AA_PROFILES.eggYolk,
  '33': AA_PROFILES.poultry, '100': AA_PROFILES.poultry, '141': AA_PROFILES.poultry, '161': AA_PROFILES.poultry,
  '162': AA_PROFILES.poultry, '212b': AA_PROFILES.poultry,
  '163': AA_PROFILES.redMeat, '164': AA_PROFILES.redMeat, '165': AA_PROFILES.redMeat, '166': AA_PROFILES.redMeat,
  '167': AA_PROFILES.redMeat, '213b': AA_PROFILES.redMeat,
  '173b': AA_PROFILES.whiteFish, '171b': AA_PROFILES.whiteFish, '172b': AA_PROFILES.whiteFish,
  '169': AA_PROFILES.oilyFish, '170b': AA_PROFILES.oilyFish, '34': AA_PROFILES.oilyFish, '168': AA_PROFILES.oilyFish,
  '174b': AA_PROFILES.shellfish,
  '14': AA_PROFILES.legume, '175b': AA_PROFILES.legume, '176b': AA_PROFILES.legume, '177b': AA_PROFILES.legume,
  '215b': AA_PROFILES.legume, '178b': AA_PROFILES.legume,
  '35': AA_PROFILES.tofu, '57': AA_PROFILES.tempeh, '214b': AA_PROFILES.seitan,
  '56': AA_PROFILES.freshCheese, '92': AA_PROFILES.freshCheese, '179b': AA_PROFILES.freshCheese,
  '180b': AA_PROFILES.freshCheese, '181b': AA_PROFILES.freshCheese,
  // Condimenti, grassi, dolcificanti
  '38': AA_PROFILES.nuts, '68': AA_PROFILES.nuts, '73': AA_PROFILES.nuts,
  '39': AA_PROFILES.seeds, '40': AA_PROFILES.seeds, '83': AA_PROFILES.seeds, '224b': AA_PROFILES.seeds,
  '37': AA_PROFILES.oil, '67': AA_PROFILES.oil, '218b': AA_PROFILES.oil,
  '41': AA_PROFILES.chocolate,
  '42': AA_PROFILES.sweetener, '43': AA_PROFILES.sweetener,
  '72': AA_PROFILES.olive,
  '4': AA_PROFILES.condiment, '44': AA_PROFILES.condiment, '60': AA_PROFILES.condiment, '65': AA_PROFILES.condiment,
  '66': AA_PROFILES.condiment, '219b': AA_PROFILES.condiment, '220b': AA_PROFILES.condiment, '221b': AA_PROFILES.condiment,
  '222b': AA_PROFILES.condiment, '223b': AA_PROFILES.condiment, '225b': AA_PROFILES.legume, '226b': AA_PROFILES.condiment,
  '227b': AA_PROFILES.condiment, '228b': AA_PROFILES.condiment, '229b': AA_PROFILES.condiment, '238b': AA_PROFILES.condiment,
  '239b': AA_PROFILES.condiment,
  // Alimenti mediterranei aggiuntivi
  '230c': AA_PROFILES.wheat, '230d': AA_PROFILES.freshCheese, '230e': AA_PROFILES.redMeat,
  '230f': AA_PROFILES.legume, '230g': AA_PROFILES.cruciferous, '230h': AA_PROFILES.vegetable,
  '230i': AA_PROFILES.vegetable, '230j': AA_PROFILES.vegetable, '230k': AA_PROFILES.potato,
  '230l': AA_PROFILES.redMeat,
};

// Popola il campo aminoacids di ogni alimento senza modificare le singole voci del database
FOODS_DATABASE.forEach((food) => {
  const profile = AMINO_ACIDS_BY_FOOD[food.id];
  if (profile) food.aminoacids = profile;
});

export const FOOD_IMAGES: Record<string, string> = {
  '1': 'https://picsum.photos/seed/food-1/320/240',
  '2': 'https://picsum.photos/seed/food-2/320/240',
  '94': 'https://picsum.photos/seed/food-94/320/240',
  '3': 'https://picsum.photos/seed/food-3/320/240',
  '15': 'https://picsum.photos/seed/food-15/320/240',
  '17': 'https://picsum.photos/seed/food-17/320/240',
  '95': 'https://picsum.photos/seed/food-95/320/240',
  '96': 'https://picsum.photos/seed/food-96/320/240',
  '97': 'https://picsum.photos/seed/food-97/320/240',
  '98': 'https://picsum.photos/seed/food-98/320/240',
  '45': 'https://picsum.photos/seed/food-45/320/240',
  '46': 'https://picsum.photos/seed/food-46/320/240',
  '107': 'https://picsum.photos/seed/food-107/320/240',
  '108': 'https://picsum.photos/seed/food-108/320/240',
  '109': 'https://picsum.photos/seed/food-109/320/240',
  '110': 'https://picsum.photos/seed/food-110/320/240',
  '111': 'https://picsum.photos/seed/food-111/320/240',
  '112': 'https://picsum.photos/seed/food-112/320/240',
  '113': 'https://picsum.photos/seed/food-113/320/240',
  '114': 'https://picsum.photos/seed/food-114/320/240',
  '115': 'https://picsum.photos/seed/food-115/320/240',
  '116': 'https://picsum.photos/seed/food-116/320/240',
  '117': 'https://picsum.photos/seed/food-117/320/240',
  '118': 'https://picsum.photos/seed/food-118/320/240',
  '119': 'https://picsum.photos/seed/food-119/320/240',
  '120': 'https://picsum.photos/seed/food-120/320/240',
  '4': 'https://picsum.photos/seed/food-4/320/240',
  '5': 'https://picsum.photos/seed/food-5/320/240',
  '6': 'https://picsum.photos/seed/food-6/320/240',
  '7': 'https://picsum.photos/seed/food-7/320/240',
  '19': 'https://picsum.photos/seed/food-19/320/240',
  '20': 'https://picsum.photos/seed/food-20/320/240',
  '21': 'https://picsum.photos/seed/food-21/320/240',
  '22': 'https://picsum.photos/seed/food-22/320/240',
  '23': 'https://picsum.photos/seed/food-23/320/240',
  '24': 'https://picsum.photos/seed/food-24/320/240',
  '25': 'https://picsum.photos/seed/food-25/320/240',
  '26': 'https://picsum.photos/seed/food-26/320/240',
  '47': 'https://picsum.photos/seed/food-47/320/240',
  '48': 'https://picsum.photos/seed/food-48/320/240',
  '49': 'https://picsum.photos/seed/food-49/320/240',
  '50': 'https://picsum.photos/seed/food-50/320/240',
  '51': 'https://picsum.photos/seed/food-51/320/240',
  '121': 'https://picsum.photos/seed/food-121/320/240',
  '122': 'https://picsum.photos/seed/food-122/320/240',
  '123': 'https://picsum.photos/seed/food-123/320/240',
  '124': 'https://picsum.photos/seed/food-124/320/240',
  '125': 'https://picsum.photos/seed/food-125/320/240',
  '126': 'https://picsum.photos/seed/food-126/320/240',
  '127': 'https://picsum.photos/seed/food-127/320/240',
  '128': 'https://picsum.photos/seed/food-128/320/240',
  '129': 'https://picsum.photos/seed/food-129/320/240',
  '130': 'https://picsum.photos/seed/food-130/320/240',
  '131': 'https://picsum.photos/seed/food-131/320/240',
  '170': 'https://picsum.photos/seed/food-170/320/240',
  '171': 'https://picsum.photos/seed/food-171/320/240',
  '172': 'https://picsum.photos/seed/food-172/320/240',
  '173': 'https://picsum.photos/seed/food-173/320/240',
  '174': 'https://picsum.photos/seed/food-174/320/240',
  '175': 'https://picsum.photos/seed/food-175/320/240',
  '176': 'https://picsum.photos/seed/food-176/320/240',
  '177': 'https://picsum.photos/seed/food-177/320/240',
  '178': 'https://picsum.photos/seed/food-178/320/240',
  '179': 'https://picsum.photos/seed/food-179/320/240',
  '180': 'https://picsum.photos/seed/food-180/320/240',
  '181': 'https://picsum.photos/seed/food-181/320/240',
  '182': 'https://picsum.photos/seed/food-182/320/240',
  '183': 'https://picsum.photos/seed/food-183/320/240',
  '184': 'https://picsum.photos/seed/food-184/320/240',
  '185': 'https://picsum.photos/seed/food-185/320/240',
  '8': 'https://picsum.photos/seed/food-8/320/240',
  '9': 'https://picsum.photos/seed/food-9/320/240',
  '10': 'https://picsum.photos/seed/food-10/320/240',
  '27': 'https://picsum.photos/seed/food-27/320/240',
  '103': 'https://picsum.photos/seed/food-103/320/240',
  '28': 'https://picsum.photos/seed/food-28/320/240',
  '29': 'https://picsum.photos/seed/food-29/320/240',
  '30': 'https://picsum.photos/seed/food-30/320/240',
  '31': 'https://picsum.photos/seed/food-31/320/240',
  '32': 'https://picsum.photos/seed/food-32/320/240',
  '52': 'https://picsum.photos/seed/food-52/320/240',
  '53': 'https://picsum.photos/seed/food-53/320/240',
  '54': 'https://picsum.photos/seed/food-54/320/240',
  '55': 'https://picsum.photos/seed/food-55/320/240',
  '132': 'https://picsum.photos/seed/food-132/320/240',
  '133': 'https://picsum.photos/seed/food-133/320/240',
  '134': 'https://picsum.photos/seed/food-134/320/240',
  '135': 'https://picsum.photos/seed/food-135/320/240',
  '136': 'https://picsum.photos/seed/food-136/320/240',
  '137': 'https://picsum.photos/seed/food-137/320/240',
  '138': 'https://picsum.photos/seed/food-138/320/240',
  '139': 'https://picsum.photos/seed/food-139/320/240',
  '140': 'https://picsum.photos/seed/food-140/320/240',
  '11': 'https://picsum.photos/seed/food-11/320/240',
  '12': 'https://picsum.photos/seed/food-12/320/240',
  '13': 'https://picsum.photos/seed/food-13/320/240',
  '14': 'https://picsum.photos/seed/food-14/320/240',
  '33': 'https://picsum.photos/seed/food-33/320/240',
  '100': 'https://picsum.photos/seed/food-100/320/240',
  '141': 'https://picsum.photos/seed/food-141/320/240',
  '142': 'https://picsum.photos/seed/food-142/320/240',
  '16': 'https://picsum.photos/seed/food-16/320/240',
  '18': 'https://picsum.photos/seed/food-18/320/240',
  '74': 'https://picsum.photos/seed/food-74/320/240',
  '34': 'https://picsum.photos/seed/food-34/320/240',
  '35': 'https://picsum.photos/seed/food-35/320/240',
  '36': 'https://picsum.photos/seed/food-36/320/240',
  '57': 'https://picsum.photos/seed/food-57/320/240',
  '92': 'https://picsum.photos/seed/food-92/320/240',
  '37': 'https://picsum.photos/seed/food-37/320/240',
  '38': 'https://picsum.photos/seed/food-38/320/240',
  '39': 'https://picsum.photos/seed/food-39/320/240',
  '40': 'https://picsum.photos/seed/food-40/320/240',
  '41': 'https://picsum.photos/seed/food-41/320/240',
  '67': 'https://picsum.photos/seed/food-67/320/240',
  '68': 'https://picsum.photos/seed/food-68/320/240',
  '72': 'https://picsum.photos/seed/food-72/320/240',
  '73': 'https://picsum.photos/seed/food-73/320/240',
  '83': 'https://picsum.photos/seed/food-83/320/240',
  '42': 'https://picsum.photos/seed/food-42/320/240',
  '143': 'https://picsum.photos/seed/food-143/320/240',
  '144': 'https://picsum.photos/seed/food-144/320/240',
  '145': 'https://picsum.photos/seed/food-145/320/240',
  '146': 'https://picsum.photos/seed/food-146/320/240',
  '147': 'https://picsum.photos/seed/food-147/320/240',
  '148': 'https://picsum.photos/seed/food-148/320/240',
  '149': 'https://picsum.photos/seed/food-149/320/240',
  '150': 'https://picsum.photos/seed/food-150/320/240',
  '151': 'https://picsum.photos/seed/food-151/320/240',
  '152': 'https://picsum.photos/seed/food-152/320/240',
  '153': 'https://picsum.photos/seed/food-153/320/240',
  '154': 'https://picsum.photos/seed/food-154/320/240',
  '155': 'https://picsum.photos/seed/food-155/320/240',
  '156': 'https://picsum.photos/seed/food-156/320/240',
  '157': 'https://picsum.photos/seed/food-157/320/240',
  '158': 'https://picsum.photos/seed/food-158/320/240',
  '159': 'https://picsum.photos/seed/food-159/320/240',
  '160': 'https://picsum.photos/seed/food-160/320/240',
  '161': 'https://picsum.photos/seed/food-161/320/240',
  '162': 'https://picsum.photos/seed/food-162/320/240',
  '163': 'https://picsum.photos/seed/food-163/320/240',
  '164': 'https://picsum.photos/seed/food-164/320/240',
  '165': 'https://picsum.photos/seed/food-165/320/240',
  '166': 'https://picsum.photos/seed/food-166/320/240',
  '167': 'https://picsum.photos/seed/food-167/320/240',
  '168': 'https://picsum.photos/seed/food-168/320/240',
  '169': 'https://picsum.photos/seed/food-169/320/240',
  '170b': 'https://picsum.photos/seed/food-170b/320/240',
  '171b': 'https://picsum.photos/seed/food-171b/320/240',
  '172b': 'https://picsum.photos/seed/food-172b/320/240',
  '173b': 'https://picsum.photos/seed/food-173b/320/240',
  '174b': 'https://picsum.photos/seed/food-174b/320/240',
  '175b': 'https://picsum.photos/seed/food-175b/320/240',
  '176b': 'https://picsum.photos/seed/food-176b/320/240',
  '177b': 'https://picsum.photos/seed/food-177b/320/240',
  '178b': 'https://picsum.photos/seed/food-178b/320/240',
  '179b': 'https://picsum.photos/seed/food-179b/320/240',
  '180b': 'https://picsum.photos/seed/food-180b/320/240',
  '181b': 'https://picsum.photos/seed/food-181b/320/240',
  '182b': 'https://picsum.photos/seed/food-182b/320/240',
  '183b': 'https://picsum.photos/seed/food-183b/320/240',
  '184b': 'https://picsum.photos/seed/food-184b/320/240',
  '185b': 'https://picsum.photos/seed/food-185b/320/240',
  '186b': 'https://picsum.photos/seed/food-186b/320/240',
  '187b': 'https://picsum.photos/seed/food-187b/320/240',
  '188b': 'https://picsum.photos/seed/food-188b/320/240',
  '189b': 'https://picsum.photos/seed/food-189b/320/240',
  '190b': 'https://picsum.photos/seed/food-190b/320/240',
  '191b': 'https://picsum.photos/seed/food-191b/320/240',
  '192b': 'https://picsum.photos/seed/food-192b/320/240',
  '193b': 'https://picsum.photos/seed/food-193b/320/240',
  '194b': 'https://picsum.photos/seed/food-194b/320/240',
  '195b': 'https://picsum.photos/seed/food-195b/320/240',
  '196b': 'https://picsum.photos/seed/food-196b/320/240',
  '197b': 'https://picsum.photos/seed/food-197b/320/240',
  '198b': 'https://picsum.photos/seed/food-198b/320/240',
  '199b': 'https://picsum.photos/seed/food-199b/320/240',
  '200b': 'https://picsum.photos/seed/food-200b/320/240',
  '201b': 'https://picsum.photos/seed/food-201b/320/240',
  '202b': 'https://picsum.photos/seed/food-202b/320/240',
  '203b': 'https://picsum.photos/seed/food-203b/320/240',
  '204b': 'https://picsum.photos/seed/food-204b/320/240',
  '205b': 'https://picsum.photos/seed/food-205b/320/240',
  '206b': 'https://picsum.photos/seed/food-206b/320/240',
  '207b': 'https://picsum.photos/seed/food-207b/320/240',
  '208b': 'https://picsum.photos/seed/food-208b/320/240',
  '209b': 'https://picsum.photos/seed/food-209b/320/240',
  '210b': 'https://picsum.photos/seed/food-210b/320/240',
  '211b': 'https://picsum.photos/seed/food-211b/320/240',
  '212b': 'https://picsum.photos/seed/food-212b/320/240',
  '213b': 'https://picsum.photos/seed/food-213b/320/240',
  '214b': 'https://picsum.photos/seed/food-214b/320/240',
  '215b': 'https://picsum.photos/seed/food-215b/320/240',
  '216b': 'https://picsum.photos/seed/food-216b/320/240',
  '217b': 'https://picsum.photos/seed/food-217b/320/240',
  '218b': 'https://picsum.photos/seed/food-218b/320/240',
  '219b': 'https://picsum.photos/seed/food-219b/320/240',
  '220b': 'https://picsum.photos/seed/food-220b/320/240',
  '221b': 'https://picsum.photos/seed/food-221b/320/240',
  '222b': 'https://picsum.photos/seed/food-222b/320/240',
  '223b': 'https://picsum.photos/seed/food-223b/320/240',
  '224b': 'https://picsum.photos/seed/food-224b/320/240',
  '225b': 'https://picsum.photos/seed/food-225b/320/240',
  '226b': 'https://picsum.photos/seed/food-226b/320/240',
  '227b': 'https://picsum.photos/seed/food-227b/320/240',
  '228b': 'https://picsum.photos/seed/food-228b/320/240',
  '229b': 'https://picsum.photos/seed/food-229b/320/240',
  '43': 'https://picsum.photos/seed/food-43/320/240',
  '44': 'https://picsum.photos/seed/food-44/320/240',
  '60': 'https://picsum.photos/seed/food-60/320/240',
  '65': 'https://picsum.photos/seed/food-65/320/240',
  '66': 'https://picsum.photos/seed/food-66/320/240',
  '230b': 'https://picsum.photos/seed/food-230b/320/240',
  '231b': 'https://picsum.photos/seed/food-231b/320/240',
  '232b': 'https://picsum.photos/seed/food-232b/320/240',
  '233b': 'https://picsum.photos/seed/food-233b/320/240',
  '234b': 'https://picsum.photos/seed/food-234b/320/240',
  '235b': 'https://picsum.photos/seed/food-235b/320/240',
  '236b': 'https://picsum.photos/seed/food-236b/320/240',
  '237b': 'https://picsum.photos/seed/food-237b/320/240',
  '238b': 'https://picsum.photos/seed/food-238b/320/240',
  '239b': 'https://picsum.photos/seed/food-239b/320/240',
};
