import * as fs from 'fs';
import * as path from 'path';

const auditPath = path.join(__dirname, 'price-audit-report.json');
const foodsDataPath = path.join(__dirname, '../src/utils/foodsData.ts');

const audit = JSON.parse(fs.readFileSync(auditPath, 'utf-8'));
let foodsData = fs.readFileSync(foodsDataPath, 'utf-8');

const priceMap = new Map<string, number>();
audit.items.forEach((item: { id: string; needsPrice: number }) => {
  priceMap.set(item.id, item.needsPrice);
});

let count = 0;
// Regex per trovare l'oggetto FoodItem in FOODS_DATABASE
// L'oggetto è delimitato da {} e contiene 'id: 'x''
for (const [id, price] of priceMap) {
  // Regex più robusta per trovare l'oggetto FoodItem con l'ID specifico
  const regex = new RegExp(`(\\{\\s*id:\\s*'${id}'[\\s\\S]*?costCategory:\\s*'[^']*'[\\s\\S]*?\\})`);
  const match = foodsData.match(regex);
  
  if (match) {
    const oldItem = match[1];
    
    // Verifica se ha già pricePer100g
    if (!oldItem.includes('pricePer100g:')) {
      // Inserisci pricePer100g prima della parentesi chiusa
      // Per farlo in modo pulito, inseriamo prima dell'ultima parentesi graffa chiusa dell'oggetto
      const newItem = oldItem.replace(/\s*\}\s*$/, `, pricePer100g: ${price} }`);
      foodsData = foodsData.replace(oldItem, newItem);
      count++;
      console.log(`Aggiornato ID ${id} con pricePer100g: ${price}`);
    }
  }
}

fs.writeFileSync(foodsDataPath, foodsData);
console.log(`Aggiornati ${count} prezzi nel database`);
