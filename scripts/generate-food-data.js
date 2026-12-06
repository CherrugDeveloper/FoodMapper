/**
 * Script per generare i dati alimenti in formato JSON
 * Esegui con: node scripts/generate-food-data.js
 */

import fs from 'fs';
import path from 'path';

async function getFoodsData() {
  try {
    // Usa tsx per importare dal file TypeScript
    const { execSync } = await import('child_process');
    
    // Crea un file temporaneo che esporta i dati
    const tempScript = path.join(process.cwd(), 'scripts', '.temp-extract.ts');
    fs.writeFileSync(tempScript, `
import { FOODS_DATABASE } from '../src/utils/foodsData.js';
console.log(JSON.stringify(FOODS_DATABASE.map(f => ({ id: f.id, name: f.name }))));
`);
    
    try {
      const result = execSync('npx tsx ' + tempScript, { 
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'pipe']
      });
      
      // Pulisci il file temporaneo
      fs.unlinkSync(tempScript);
      
      return JSON.parse(result.trim());
    } catch (e) {
      // Pulisci il file temporaneo in caso di errore
      if (fs.existsSync(tempScript)) {
        fs.unlinkSync(tempScript);
      }
      throw e;
    }
  } catch (error) {
    console.warn('Impossibile estrarre da FOODS_DATABASE, fallback su foods-data.json');
    const foodsDataPath = path.join(process.cwd(), 'scripts', 'foods-data.json');
    if (fs.existsSync(foodsDataPath)) {
      const rawData = fs.readFileSync(foodsDataPath, 'utf8');
      return JSON.parse(rawData);
    }
    return [];
  }
}

async function main() {
  console.log('Generazione dati alimenti...\n');
  
  const foodsData = await getFoodsData();
  
  if (foodsData.length === 0) {
    console.error('Nessun alimento trovato');
    process.exit(1);
  }
  
  const outputDir = path.join(process.cwd(), 'src', 'utils');
  
  fs.writeFileSync(
    path.join(outputDir, 'foodImagesOutput.json'),
    JSON.stringify(foodsData, null, 2)
  );
  
  console.log(`Generati ${foodsData.length} alimenti`);
  console.log(`File salvato in: ${path.join(outputDir, 'foodImagesOutput.json')}`);
}

main().catch(console.error);