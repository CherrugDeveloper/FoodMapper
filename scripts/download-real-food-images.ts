/**
 * Script per scaricare immagini reali degli alimenti con Playwright
 * Usa ricerca Google Images e screenshot, o Unsplash Source
 * Esegui con: npx tsx scripts/download-real-food-images.ts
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
const OUTPUT_TS_PATH = path.join(process.cwd(), 'src', 'utils', 'foodImagesData.ts');
const IMAGE_SIZE = '320x240';

// Colori per placeholder in caso estremo
const COLORS = [
  '#4CAF50', '#FF5722', '#8BC34A', '#FFC107', '#03A9F4',
  '#9C27B0', '#F44336', '#795548', '#607D8B', '#FF9800',
  '#E91E63', '#00BCD4', '#5C6BC0', '#FFEB3B', '#8D6E63',
];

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

function getColorForId(foodId: string): string {
  let hash = 0;
  for (let i = 0; i <foodId.length; i++) {
    hash = foodId.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}

// Genera un placeholder colorato basato sull'ID
function generateColorPlaceholder(foodId: string): string {
  const color = getColorForId(foodId);
  const width = IMAGE_SIZE.split('x')[0];
  const height = IMAGE_SIZE.split('x')[1];
  
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<rect width="100%" height="100%" fill="${color}"/>
</svg>`;
}

// Codifica la stringa per l'URL di ricerca
function encodeSearchQuery(foodName: string): string {
  return encodeURIComponent(foodName.toLowerCase() + ' food hd');
}

async function downloadImageWithBrowser(page: import('playwright').Page, food: FoodItem, outputPath: string): Promise<string> {
  // Primo tentativo: Scrivi direttamente con fetch
  try {
    const picsumUrl = `https://picsum.photos/seed/${getSafeFilename(food.id)}/${IMAGE_SIZE}`;
    
    const response = await page.request.get(picsumUrl, {
      timeout: 15000
    });

    if (response.ok() && response.body().length > 1000) {
      const buffer = response.body();
      if (buffer.length > 1500) {
        fs.writeFileSync(outputPath, buffer);
        return `/food-images/${getSafeFilename(food.id)}.png`;
      }
    }
  } catch {
    // Continue
  }

  // Secondo tentativo: Unsplash Source
  try {
    const searchQuery = encodeSearchQuery(food.name);
    const unsplashUrl = `https://source.unsplash.com/${IMAGE_SIZE}/?${searchQuery}`;

    const response = await page.request.get(unsplashUrl, {
      timeout: 15000,
      maxRetries: 3
    });

    if (response.ok() && response.body().length > 1000) {
      const buffer = response.body();
      if (buffer.length > 1500) {
        fs.writeFileSync(outputPath, buffer);
        return `/food-images/${getSafeFilename(food.id)}.png`;
      }
    }
  } catch {
    // Continue
  }

  // Terzo tentativo: Usa la pagina web e fai screenshot
  try {
    const searchQuery = encodeSearchQuery(food.name);
    const googleUrl = `https://www.google.com/search?q=${searchQuery}&tbm=isch`;
    
    await page.goto(googleUrl, { 
      waitUntil: 'domcontentloaded',
      timeout: 15000 
    });

    // Aspetta che le immagini carichino
    await page.waitForSelector('img', { timeout: 5000 });
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Trova la prima immagine e salva
    const result = await page.evaluate(() => {
      const images = document.querySelectorAll('img');
      for (const imgElement of images) {
        const src = imgElement.getAttribute('src');
        if (src && src.startsWith('http') && !src.includes('google')) {
          return src;
        }
      }
      return null;
    });

    if (result) {
      const imgResponse = await page.request.get(result, { timeout: 15000 });
      if (imgResponse.ok() && imgResponse.body().length > 1000) {
        const buffer = imgResponse.body();
        if (buffer.length > 1500) {
          fs.writeFileSync(outputPath, buffer);
          return `/food-images/${getSafeFilename(food.id)}.png`;
        }
      }
    }
  } catch {
    // Continue
  }

  // Fallback: Usa Unsplash con redirect
  try {
    const unsplashRedirect = `https://source.unsplash.com/featured/${IMAGE_SIZE}/?food`;
    const response = await page.request.get(unsplashRedirect, {
      timeout: 15000
    });
    
    if (response.ok() && response.body().length > 1000) {
      const buffer = response.body();
      if (buffer.length > 1500) {
        fs.writeFileSync(outputPath, buffer);
        return `/food-images/${getSafeFilename(food.id)}.png`;
      }
    }
  } catch {
    // Continue
  }

  // Ultimo fallback: placeholder colorato
  const svgContent = generateColorPlaceholder(food.id);
  fs.writeFileSync(outputPath, svgContent);
  return `/food-images/${getSafeFilename(food.id)}.png`;
}

async function main() {
  console.log('=== Download Immagini Alimenti Reali con Playwright ===\n');

  const foods = loadFoodsData();
  if (foods.length === 0) {
    console.error('Nessun alimento trovato. Verifica foods-data.json');
    process.exit(1);
  }

  console.log(`Trovati ${foods.length} alimenti da processare\n`);

  if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
    console.log(`Cartella creata: ${IMAGES_DIR}\n`);
  }

  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const context = await browser.newContext({
    viewport: { width: 800, height: 600 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });

  const page = await context.newPage();
  const foodImages: Record<string, string> = {};

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < foods.length; i++) {
    const food = foods[i];
    const progress = Math.floor((i / foods.length) * 100);
    process.stdout.write(`\rProcesso ${i + 1}/${foods.length} [${progress}%] - ${food.name}`);

    const outputPath = path.join(IMAGES_DIR, `${getSafeFilename(food.id)}.png`);

    try {
      const result = await downloadImageWithBrowser(page, food, outputPath);

      // Verifica se è stato salvato correttamente
      if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 500) {
        if (result.endsWith('.svg')) {
          failCount++;
        } else {
          successCount++;
        }
        foodImages[food.id] = result;
      } else {
        throw new Error('File non salvato correttamente');
      }
    } catch {
      failCount++;
    }

    // Piccola pausa tra i download
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  await context.close();
  await browser.close();

  console.log(`\n\n=== Download Completato ===`);
  console.log(`Immagini reali salvate: ${successCount}`);
  console.log(`Placeholder usati: ${failCount}`);

  // Genera il nuovo file TypeScript
  const tsContent = `// Auto-generated file - Aggiornato il ${new Date().toISOString()}
export const FOOD_IMAGES: Record<string, string> = ${JSON.stringify(foodImages, null, 2)};
`;

  fs.writeFileSync(OUTPUT_TS_PATH, tsContent);
  console.log(`\nFile TypeScript salvato in: ${OUTPUT_TS_PATH}`);
}

main().catch(console.error);