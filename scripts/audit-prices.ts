import fs from 'fs';
import path from 'path';

// Importiamo direttamente il database cercando di estrarlo dal file TypeScript
const foodsDataPath = path.join(process.cwd(), 'src/utils/foodsData.ts');
const content = fs.readFileSync(foodsDataPath, 'utf-8');

// Estraiamo l'array FOODS_DATABASE usando indexof per trovare i marker
const startMarker = 'export const FOODS_DATABASE: FoodItem[] = [';
const endMarker = '];';

const startIndex = content.indexOf(startMarker);
if (startIndex === -1) {
  console.error('Impossibile trovare FOODS_DATABASE nel file');
  process.exit(1);
}

const endIndex = content.indexOf(endMarker, startIndex);
if (endIndex === -1) {
  console.error('Impossibile trovare la chiusura dell\'array FOODS_DATABASE');
  process.exit(1);
}

// Estraiamo il contenuto dell'array
const databaseString = content.substring(startIndex + startMarker.length, endIndex);

// Usiamo un approccio basato su conteggio parentesi graffe annidate
// per estrarre ogni oggetto singolarmente
function extractObjects(str: string): string[] {
  const objects: string[] = [];
  let i = 0;
  
  while (i < str.length) {
    // Salta spazi e virgole
    while (i < str.length && (str[i] === ' ' || str[i] === '\n' || str[i] === '\t' || str[i] === ',')) {
      i++;
    }
    
    if (i >= str.length) break;
    
    // Troviamo l'inizio di un oggetto
    if (str[i] === '{') {
      let braceCount = 0;
      let start = i;
      
      while (i < str.length) {
        if (str[i] === '{') braceCount++;
        else if (str[i] === '}') braceCount--;
        
        if (braceCount === 0) {
          objects.push(str.substring(start, i + 1));
          i++;
          break;
        }
        i++;
      }
    } else {
      i++;
    }
  }
  
  return objects;
}

// Estraiamo tutti gli oggetti
const objectStrings = extractObjects(databaseString);

// Funzione per convertire TypeScript object in JSON
function parseToObject(str: string): any {
  // Rimuoviamo commenti
  const cleanStr = str
    .replace(/\/\/.*/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '');
  
  // Convertiamo in JSON gestendo correttamente le stringhe
  // Prima sostituiamo le virgolette singole con un placeholder temporaneo
  let result = cleanStr;
  
  // Usiamo una regex più sofisticata per gestire le stringhe
  // Che sostituisce le virgolette singole con doppie solo per valori stringa
  // Ma non quelle all'interno delle stringhe gia' esistenti
  
  // Convertiamo chiavi: nomeChiave: -> "nomeChiave":
  result = result.replace(/([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g, '"$1":');
  
  // Convertiamo le virgolette singole in doppie solo per valori stringa
  // Usiamo un approccio basato su regex che riconosce le stringhe TypeScript
  result = result.replace(/'([^']*)'/g, '"$1"');
  
  // Rimuoviamo virgole finali prima delle chiusure
  result = result.replace(/,\s*}/g, '}');
  result = result.replace(/,\s*]/g, ']');
  
  // Aggiungiamo parentesi quadre per renderlo un array valido
  result = '[' + result + ']';
  
  return JSON.parse(result);
}

// Parseiamo tutti gli oggetti
const foodsDatabase: any[] = [];
for (const objStr of objectStrings) {
  try {
    const obj = parseToObject(objStr);
    foodsDatabase.push(obj);
  } catch (e) {
    console.error('Errore nel parsing di un oggetto, tentativo con JSON.parse da file:', e);
  }
}

// Se l'approccio sopra non ha funzionato, proviamo un metodo alternativo:
// Leggiamo direttamente il file JSON generato in precedenza o usiamo un parser più robusto

if (foodsDatabase.length === 0) {
  console.log('Tentativo con metodo alternativo...');
  
  // Usiamo l'approccio con JSON5 o un parser più robusto
  // Prima generiamo il file JSON pulito
  const json5 = require('json5');
  
  try {
    // Prependiamo '[' e appendiamo ']' per formare un array valido
    const jsonArray = '[' + databaseString.replace(/\/\/.*/g, '') + ']';
    foodsDatabase = json5.parse(jsonArray);
  } catch (e) {
    console.error('Anche JSON5 ha fallito:', e);
  }
}

// Prezzi per categoria
const priceMapping: Record<string, number> = {
  'low': 0.40,
  'medium': 1.35,
  'high': 2.50,
  'med': 1.35  // Per il caso in cui ci siano varianti "med"
};

// Troviamo gli elementi con costCategory ma senza pricePer100g
const itemsMissingPrice: any[] = [];

foodsDatabase.forEach((item, index) => {
  if (item.costCategory && !item.pricePer100g) {
    itemsMissingPrice.push({
      index: index + 1,
      id: item.id,
      name: item.name,
      costCategory: item.costCategory,
      needsPrice: priceMapping[item.costCategory.toLowerCase()] !== undefined
                     ? priceMapping[item.costCategory.toLowerCase()]
                     : null
    });
  }
});

console.log(`\n=== AUDIT PREZZI FOODS_DATABASE ===\n`);
console.log(`Totale elementi: ${foodsDatabase.length}`);
console.log(`Elementi con costCategory: ${foodsDatabase.filter(i => i.costCategory).length}`);
console.log(`Elementi con pricePer100g: ${foodsDatabase.filter(i => i.pricePer100g !== undefined).length}`);
console.log(`Elementi con costCategory ma senza pricePer100g: ${itemsMissingPrice.length}\n`);

if (itemsMissingPrice.length > 0) {
  console.log('Elementi che necessitano di pricePer100g:\n');
  console.log('| ID | Nome | CostCategory | Prezzo |');
  console.log('|----|------|--------------|--------|');
  
  itemsMissingPrice.forEach(item => {
    const price = item.needsPrice ? `€${item.needsPrice.toFixed(2)}` : '???';
    console.log(`| ${item.id} | ${item.name} | ${item.costCategory} | ${price} |`);
  });
}

// Scriviamo il report
const reportPath = path.join(process.cwd(), 'scripts/price-audit-report.json');
fs.writeFileSync(reportPath, JSON.stringify({
  totalItems: foodsDatabase.length,
  itemsWithCostCategory: foodsDatabase.filter(i => i.costCategory).length,
  itemsWithPrice: foodsDatabase.filter(i => i.pricePer100g !== undefined).length,
  itemsMissingPrice: itemsMissingPrice.length,
  items: itemsMissingPrice
}, null, 2));

console.log(`\nReport salvato in: ${reportPath}`);