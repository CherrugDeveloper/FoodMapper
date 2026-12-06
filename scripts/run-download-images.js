#!/usr/bin/env node

/**
 * Script wrapper per generare URL immagini da Unsplash
 * 
 * Uso:
 *   node scripts/run-download-images.js
 */

import fs from 'fs';
import path from 'path';

const IMAGES_DIR = path.join(process.cwd(), 'public', 'food-images');
const FOODS_DATA_PATH = path.join(process.cwd(), 'scripts', 'foods-data.json');
const OUTPUT_JSON_PATH = path.join(process.cwd(), 'src', 'utils', 'foodImagesOutput.json');
const OUTPUT_TS_PATH = path.join(process.cwd(), 'src', 'utils', 'foodImagesData.ts');
const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Food';

// Carica i dati dal file foods-data.json
function loadFoodsData() {
  try {
    const rawData = fs.readFileSync(FOODS_DATA_PATH, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Errore nel caricamento di foods-data.json:', error);
    return [];
  }
}

// Genera URL immagine placeholder
function getPlaceholderUrl(foodName) {
  const encodedName = encodeURIComponent(foodName.split(' ')[0]);
  return `https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=${encodedName}`;
}

// Genera URL Unsplash per il cibo
function getUnsplashUrl(query) {
  return `https://source.unsplash.com/300x200/?${encodeURIComponent(query)}`;
}

async function main() {
  console.log('=== Generazione URL Immagini Alimenti da Unsplash ===\n');
  
  // Assicurati che Playwright sia installato
  try {
    const { execSync } = await import('child_process');
    console.log('Verifico installazione Playwright...');
    execSync('npx playwright --version', { stdio: 'pipe' });
    console.log('Playwright già installato.\n');
  } catch (error) {
    console.log('Installing Playwright...');
    const { execSync } = await import('child_process');
    execSync('npx playwright install chromium', { stdio: 'inherit' });
    console.log();
  }
  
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
  }
  
  const results = [];
  
  for (let i = 0; i < foods.length; i++) {
    const food = foods[i];
    const progress = Math.floor((i / foods.length) * 100);
    
    process.stdout.write(`\rProcesso ${i + 1}/${foods.length} [${progress}%] - ${food.name}`);
    
    // Genera l'URL Unsplash per questo alimento
    // source.unsplash.com reindirizza a un'immagine casuale relativa alla query
    const imageUrl = getUnsplashUrl(food.name);
    
    results.push({
      id: food.id,
      name: food.name,
      url: imageUrl
    });
    
    // Piccola pausa
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.log('\n\nGenerazione completata!');
  
  // Genera il nuovo oggetto FOOD_IMAGES
  const newFoodImages = {};
  results.forEach(r => {
    if (r.url) {
      newFoodImages[r.id] = r.url;
    }
  });
  
  // Scrivi il file JSON
  fs.writeFileSync(OUTPUT_JSON_PATH, JSON.stringify(newFoodImages, null, 2));
  console.log(`\nURL immagini salvati in: ${OUTPUT_JSON_PATH}`);
  
  // Scrivi il file TypeScript con l'oggetto FOOD_IMAGES aggiornato
  const tsContent = `// Auto-generated file - Aggiornato il ${new Date().toISOString()}
export const FOOD_IMAGES: Record<string, string> = ${JSON.stringify(newFoodImages, null, 2)};
`;
  fs.writeFileSync(OUTPUT_TS_PATH, tsContent);
  console.log(`\nFile TypeScript salvato in: ${OUTPUT_TS_PATH}`);
}

main().catch(console.error);