/**
 * Script per scaricare immagini reali degli alimenti con l'API ufficiale Unsplash
 * Usa l'API Search con chiave API per ottenere immagini specifiche
 * 
 * Uso:
 * UNSPLASH_ACCESS_KEY=your_key npx tsx scripts/download-with-api.ts
 * 
 * Oppure:
 * export UNSPLASH_ACCESS_KEY=your_key && npx tsx scripts/download-with-api.ts
 */

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

interface FoodItem {
  id: string;
  name: string;
}

interface UnsplashPhoto {
  id: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  user: {
    name: string;
    links: {
      html: string;
    };
  };
  links: {
    html: string;
  };
  description?: string;
  alt_description?: string;
}

interface UnsplashSearchResult {
  total: number;
  total_pages: number;
  results: UnsplashPhoto[];
}

interface ImageMetadata {
  foodId: string;
  foodName: string;
  imageUrl: string;
  photographer: string;
  photographerLink: string;
  unsplashLink: string;
  downloadEndpoint: string;
  attribution: string;
}

const IMAGES_DIR = path.join(process.cwd(), 'public', 'food-images');
const FOODS_DATA_PATH = path.join(process.cwd(), 'scripts', 'foods-data.json');
const METADATA_OUTPUT_PATH = path.join(process.cwd(), 'src', 'utils', 'foodImagesMetadata.json');
const IMAGE_SIZE = '400x300';

const UNSLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || '';
const DOWNLOAD_ENDPOINT = process.env.DOWNLOAD_ENDPOINT || 'https://api.foodmapper.local/download-image';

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

async function searchUnsplashApi(query: string): Promise<UnsplashSearchResult | null> {
  if (!UNSLASH_ACCESS_KEY) {
    console.warn('⚠️  UNSPLASH_ACCESS_KEY non impostata. Saltando API call.');
    return null;
  }

  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=3&orientation=landscape`;
  
  const response = await fetch(url, {
    headers: {
      'Authorization': `Client-ID ${UNSLASH_ACCESS_KEY}`,
    }
  });

  if (!response.ok) {
    console.warn(`⚠️  Errore API Unsplash: ${response.status}`);
    return null;
  }

  return response.json();
}

async function downloadImageFromUrl(url: string, outputPath: string): Promise<boolean> {
  try {
    const response = await fetch(url);
    if (!response.ok) return false;
    
    const buffer = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(outputPath, buffer);
    return true;
  } catch {
    return false;
  }
}

async function dispatchDownloadEvent(metadata: ImageMetadata): Promise<void> {
  try {
    // Genera evento verso l'endpoint di download
    const eventDetails = {
      type: 'food_image_download',
      foodId: metadata.foodId,
      timestamp: new Date().toISOString(),
      source: 'foodmapper_images',
      imageUrl: metadata.imageUrl,
      photographer: metadata.photographer,
      attribution: metadata.attribution
    };
    
    console.log(`📊 Evento download: ${JSON.stringify(eventDetails)}`);
    
    // Dispatch verso l'endpoint
    const response = await fetch(DOWNLOAD_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventDetails)
    });
    
    if (!response.ok) {
      console.warn(`⚠️  Errore invio evento download: ${response.status}`);
    }
  } catch {
    console.warn('⚠️  Errore durante dispatch download event');
  }
}

async function processFoodWithApi(page: import('playwright').Page, food: FoodItem): Promise<{path: string; metadata: ImageMetadata} | null> {
  // Prima prova con l'API ufficiale Unsplash
  const apiKeyResult = await searchUnsplashApi(`${food.name} food`);
  
  if (apiKeyResult && apiKeyResult.results && apiKeyResult.results.length > 0) {
    const photo = apiKeyResult.results[0];
    
    // Usa URL raw dell'immagine originale (regola 1)
    const imageUrl = photo.urls.raw;
    const outputPath = path.join(IMAGES_DIR, `${getSafeFilename(food.id)}.png`);
    
    const success = await downloadImageFromUrl(imageUrl, outputPath);
    if (success) {
      console.log(`\n✅ API: ${food.name} (${food.id})`);
      
      // Genera attribution nel formato richiesto (regola 4)
      const photographerName = photo.user?.name || 'Unknown Photographer';
      const photographerLink = photo.user?.links?.html || `https://unsplash.com/@${encodeURIComponent(photographerName)}`;
      const unsplashLink = photo.links?.html || `https://unsplash.com/photos/${photo.id}`;
      const attribution = `Foto di <a href="${photographerLink}" target="_blank" rel="noopener noreferrer">${photographerName}</a> su <a href="${unsplashLink}" target="_blank" rel="noopener noreferrer">Unsplash</a>`;
      
      // Genera evento download (regola 2)
      const metadata: ImageMetadata = {
        foodId: food.id,
        foodName: food.name,
        imageUrl: imageUrl,
        photographer: photographerName,
        photographerLink: photographerLink,
        unsplashLink: unsplashLink,
        downloadEndpoint: DOWNLOAD_ENDPOINT,
        attribution: attribution
      };
      
      await dispatchDownloadEvent(metadata);
      
      return { path: `/food-images/${getSafeFilename(food.id)}.png`, metadata: metadata };
    }
  }

  // Seconda opzione: Usa source.unsplash.com come fallback (hotlinking)
  const searchQuery = encodeURIComponent(`${food.name} food hd`);
  const unsplashUrl = `https://source.unsplash.com/${IMAGE_SIZE}/?${searchQuery}`;

  try {
    const response = await page.request.get(unsplashUrl, {
      timeout: 15000,
    });

    if (response.ok() && response.body().length > 1000) {
      const buffer = response.body();
      if (buffer.length > 1500) {
        const outputPath = path.join(IMAGES_DIR, `${getSafeFilename(food.id)}.png`);
        fs.writeFileSync(outputPath, buffer);
        console.log(`✅ Fallback: ${food.name} (${food.id})`);
        
        // Per il fallback, costruisci i metadati manualmente
        const metadata: ImageMetadata = {
          foodId: food.id,
          foodName: food.name,
          imageUrl: unsplashUrl,
          photographer: 'Unsplash Community',
          photographerLink: 'https://unsplash.com',
          unsplashLink: `https://source.unsplash.com/${IMAGE_SIZE}/?${searchQuery}`,
          downloadEndpoint: DOWNLOAD_ENDPOINT,
          attribution: 'Foto di Unsplash Community su Unsplash'
        };
        
        await dispatchDownloadEvent(metadata);
        
        return { path: `/food-images/${getSafeFilename(food.id)}.png`, metadata: metadata };
      }
    }
  } catch {
    console.warn(`⚠️  Errore fallback per ${food.name}`);
  }

  return null;
}

async function main() {
  console.log('=== Download Immagini con API Unsplash ===\n');
  
  if (!UNSLASH_ACCESS_KEY) {
    console.warn('⚠️  Attenzione: UNSPLASH_ACCESS_KEY non impostata');
    console.warn('Imposta la chiave con: export UNSPLASH_ACCESS_KEY=your_key\n');
  } else {
    console.log(`✅ Chiave API configurata\n`);
  }

  console.log(`📍 Endpoint download: ${DOWNLOAD_ENDPOINT}\n`);

  const foods = loadFoodsData();
  if (foods.length === 0) {
    console.error('Nessun alimento trovato. Verifica foods-data.json');
    process.exit(1);
  }

  console.log(`Trovati ${foods.length} alimenti\n`);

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
  const foodMetadata: Record<string, ImageMetadata> = {};

  let successCount = 0;

  for (let i = 0; i < foods.length; i++) {
    const food = foods[i];
    const progress = Math.floor((i / foods.length) * 100);
    process.stdout.write(`\rProcesso ${i + 1}/${foods.length} [${progress}%] - ${food.name}`);

    try {
      const result = await processFoodWithApi(page, food);
      
      if (result) {
        successCount++;
        foodImages[food.id] = result.path;
        foodMetadata[food.id] = result.metadata;
      }
    } catch (error) {
      console.warn(`\n⚠️  Errore per ${food.name}: ${error}`);
    }

    // Piccola pausa tra i download
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  await context.close();
  await browser.close();

  console.log(`\n\n=== Download Completato ===`);
  console.log(`Immagine salvate: ${successCount}`);

  // Genera i file di output
  // Genera il nuovo file TypeScript
  const tsContent = `// Auto-generated file - Aggiornato il ${new Date().toISOString()}
export const FOOD_IMAGES: Record<string, string> = ${JSON.stringify(foodImages, null, 2)};
`;

  fs.writeFileSync(path.join(process.cwd(), 'src/utils', 'foodImagesData.ts'), tsContent);
  console.log(`\nFile TypeScript salvato in: src/utils/foodImagesData.ts`);

  // Salva i metadati con attributi
  const metadataJson = {
    generatedAt: new Date().toISOString(),
    totalImages: successCount,
    downloadEndpoint: DOWNLOAD_ENDPOINT,
    foods: foodMetadata
  };
  
  fs.writeFileSync(METADATA_OUTPUT_PATH, JSON.stringify(metadataJson, null, 2));
  console.log(`Metadati salvati in: ${METADATA_OUTPUT_PATH}`);

  console.log(`\n=== Metadati Immagine Esempio ===`);
  const firstFoodId = Object.keys(foodMetadata)[0];
  if (firstFoodId) {
    console.log(JSON.stringify(foodMetadata[firstFoodId], null, 2));
  }
}

main().catch(console.error);