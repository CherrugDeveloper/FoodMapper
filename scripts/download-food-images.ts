/**
 * Script per generare immagini locali per ogni alimento
 * Crea placeholder SVG colorati per uso offline
 * Esegui con: npm run download-images
 */

import fs from 'fs';
import path from 'path';

interface FoodItem {
  id: string;
  name: string;
}

// Directory per le immagini
const IMAGES_DIR = path.join(process.cwd(), 'public', 'food-images');
const FOODS_DATA_PATH = path.join(process.cwd(), 'scripts', 'foods-data.json');
const OUTPUT_TS_PATH = path.join(process.cwd(), 'src', 'utils', 'foodImagesData.ts');
const IMAGE_SIZE = '320x240';

// Colori per le immagini basati sull'ID
const COLORS = [
  '#4CAF50', // Verde (verdure)
  '#FF5722', // Arancione (frutta)
  '#8BC34A', // Verde chiaro (verdure foglioli)
  '#FFC107', // Giallo (frutta)
  '#03A9F4', // Blu (umi)
  '#9C27B0', // Viola (check)
  '#F44336', // Rosso (pomodori)
  '#795548', // Marrone (cereali)
  '#607D8B', // Grigio blu (carne)
  '#FF9800', // Arancione chiaro (spezie)
  '#E91E63', // Rosa (frutta rosse)
  '#00BCD4', // Ciano (pesce)
  '#5C6BC0', // Indaco (formaggi)
  '#FFEB3B', // Giallo chiaro (uova)
  '#8D6E63', // Marrone chiaro (noci)
];

// Carica i dati dal file foods-data.json
function loadFoodsData(): FoodItem[] {
  try {
    const rawData = fs.readFileSync(FOODS_DATA_PATH, 'utf8');
    return JSON.parse(rawData);
  } catch (error_) {
    console.error('Errore nel caricamento di foods-data.json:', error_);
    return [];
  }
}

// Genera un food ID pulito per il nome del file
function getSafeFilename(foodId: string): string {
  return foodId.replace(/[^a-zA-Z0-9_-]/g, '_');
}

// Genera un colore basato sull'ID
function getColorForId(foodId: string): string {
  let hash = 0;
  for (let i = 0; i < foodId.length; i++) {
    hash = foodId.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}

// Genera SVG placeholder
function generateSvgPlaceholder(foodId: string, name: string): string {
  const color = getColorForId(foodId);
  const width = IMAGE_SIZE.split('x')[0];
  const height = IMAGE_SIZE.split('x')[1];
  
  // Estrai la prima lettera del nome per il testo
  const firstLetter = name.charAt(0).toUpperCase();
  
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<rect width="100%" height="100%" fill="${color}"/>
<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" fill="white">${firstLetter}</text>
</svg>`;
}

// Se preferisci PNG, puoi usare Sharp o canvas, ma SVG è più leggero
// Per conversione PNG, aggiungi: npm install sharp

async function main() {
  console.log('=== Generazione Immagini Alimenti in Locale ===\n');
  
  // Carica i dati dagli alimenti
  const foods = loadFoodsData();
  
  if (foods.length === 0) {
    console.error('Nessun alimento trovato. Verifica foods-data.json');
    process.exit(1);
  }
  
  console.log(`Trovati ${foods.length} alimenti da processare\n`);
  
  // Crea directory se non esiste
  if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
    console.log(`Cartella creata: ${IMAGES_DIR}\n`);
  }
  
  const foodImages: Record<string, string> = {};
  let successCount = 0;
  let failCount = 0;
  
  for (let i = 0; i < foods.length; i++) {
    const food = foods[i];
    const progress = Math.floor((i / foods.length) * 100);
    
    process.stdout.write(`\rProcesso ${i + 1}/${foods.length} [${progress}%] - ${food.name}`);
    
    const outputPath = path.join(IMAGES_DIR, `${getSafeFilename(food.id)}.svg`);
    
    // Verifica se l'immagine esiste già
    if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 0) {
      foodImages[food.id] = `/food-images/${getSafeFilename(food.id)}.svg`;
      successCount++;
      continue;
    }
    
    // Genera e salva l'SVG
    const svgContent = generateSvgPlaceholder(food.id, food.name);
    
    try {
      fs.writeFileSync(outputPath, svgContent);
      foodImages[food.id] = `/food-images/${getSafeFilename(food.id)}.svg`;
      successCount++;
    } catch {
      console.error(`\n  Fallito salvataggio per ${food.id}`);
      failCount++;
    }
    
    // Piccola pausa
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  
  console.log(`\n\n=== Generazione Completata ===`);
  console.log(`Immagini salvate: ${successCount}`);
  console.log(`Fallite: ${failCount}`);
  
  // Genera il nuovo file TypeScript con l'oggetto FOOD_IMAGES
  const tsContent = `// Auto-generated file - Aggiornato il ${new Date().toISOString()}
export const FOOD_IMAGES: Record<string, string> = ${JSON.stringify(foodImages, null, 2)};
`;
  
  fs.writeFileSync(OUTPUT_TS_PATH, tsContent);
  console.log(`\nFile TypeScript salvato in: ${OUTPUT_TS_PATH}`);
}

main().catch(console.error);