/**
 * Script per scaricare le immagini mancanti per gli alimenti
 * Usa Playwright per il download tramite navigazione e screenshot
 */

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

interface FoodItem {
  id: string;
  name: string;
}

const IMAGES_DIR = path.join(process.cwd(), 'public', 'food-images');
const FOODS_DATA_PATH = path.join(process.cwd(), 'scripts', 'foods-data.json');
const IMAGE_SIZE = '320x240';

function loadFoodsData(): FoodItem[] {
  try {
    const rawData = fs.readFileSync(FOODS_DATA_PATH, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Errore nel caricamento di foods-data.json:', error);
    return [];
  }
}

function getSafeFilename(foodId: string): string {
  return foodId.replace(/[^a-zA-Z0-9_-]/g, '_');
}

async function downloadImageWithBrowser(page: import('playwright').Page, url: string, outputPath: string): Promise<boolean> {
  try {
    // Naviga all'URL
    await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
    
    // Assicurati che l'immagine sia caricata
    await page.waitForSelector('img', { timeout: 5000 }).catch(() => {});
    
    // Prendi screenshot dell'intera pagina
    await page.screenshot({ path: outputPath, fullPage: true });
    
    // Verifica la dimensione del file
    const stats = fs.statSync(outputPath);
    if (stats.size > 1000) {
      return true;
    } else {
      fs.unlinkSync(outputPath);
      return false;
    }
  } catch {
    // Rimuovi file parziale se esiste
    if (fs.existsSync(outputPath)) {
      fs.unlinkSync(outputPath);
    }
    return false;
  }
}

async function main() {
  console.log('=== Download Immagini Alimenti Mancanti ===\n');

  const foods = loadFoodsData();
  if (foods.length === 0) {
    console.error('Nessun alimento trovato. Verifica foods-data.json');
    process.exit(1);
  }

  // Trova gli alimenti con file mancanti o placeholder (< 1000 bytes)
  const foodsNeedingDownload: FoodItem[] = [];
  
  for (const food of foods) {
    const filepath = path.join(IMAGES_DIR, `${getSafeFilename(food.id)}.png`);
    if (!fs.existsSync(filepath)) {
      foodsNeedingDownload.push(food);
    } else {
      const stats = fs.statSync(filepath);
      if (stats.size < 1000) {
        // File troppo piccolo (probabile placeholder), riscaricalo
        foodsNeedingDownload.push(food);
      }
    }
  }
  
  console.log(`Alimenti totali: ${foods.length}`);
  console.log(`Immagini da aggiornare: ${foodsNeedingDownload.length}\n`);

  if (foodsNeedingDownload.length === 0) {
    console.log('Tutte le immagini sono già aggiornate!');
    return;
  }

  console.log('Gli alimenti da aggiornare:', foodsNeedingDownload.map(f => f.id).join(', '));
  console.log('\nNota: picsum.photos fornisce immagini casuali, non specifiche del cibo.');
  console.log('Per immagini di cibo specifiche, serve una chiave API Unsplash/Pixabay.\n');

  // Avvia Playwright
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const context = await browser.newContext({
    viewport: { width: 320, height: 240 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  
  const page = await context.newPage();
  
  // Scarica le immagini mancanti
  let successCount = 0;
  let failCount = 0;

  for (const food of foodsNeedingDownload) {
    const outputPath = path.join(IMAGES_DIR, `${getSafeFilename(food.id)}.png`);
    const seed = `food_${food.id}_${food.name.replace(/\s/g, '_')}`;
    const url = `https://picsum.photos/seed/${seed}/${IMAGE_SIZE}`;
    
    process.stdout.write(`Downloading ${food.id} (${food.name})... `);
    
    // Rimuovi file placeholder se esiste
    if (fs.existsSync(outputPath)) {
      fs.unlinkSync(outputPath);
    }
    
    const success = await downloadImageWithBrowser(page, url, outputPath);
    
    if (success) {
      console.log(`OK (${fs.statSync(outputPath).size} bytes)`);
      successCount++;
    } else {
      console.log(`FALLITO`);
      failCount++;
      // Rimuovi file parziale se esiste
      if (fs.existsSync(outputPath)) {
        fs.unlinkSync(outputPath);
      }
    }
  }

  await context.close();
  await browser.close();

  console.log(`\n=== Download Completato ===`);
  console.log(`Immagini aggiornate: ${successCount}`);
  console.log(`Download falliti: ${failCount}`);
}

main().catch(console.error);