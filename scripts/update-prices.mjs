import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const auditPath = path.join(__dirname, 'price-audit-report.json');
const foodsDataPath = path.join(__dirname, '../src/utils/foodsData.ts');

const audit = JSON.parse(fs.readFileSync(auditPath, 'utf-8'));
let foodsData = fs.readFileSync(foodsDataPath, 'utf-8');

const priceMap = new Map();
for (const item of audit.items) {
  priceMap.set(item.id, item.needsPrice);
}

let count = 0;
for (const [id, price] of priceMap) {
  const regex = new RegExp(`(\\{\\s*id:\\s*'${id}'[\\s\\S]*?costCategory:\\s*'[^']*'[\\s\\S]*?\\})`);
  const match = foodsData.match(regex);
  
  if (match) {
    const oldItem = match[1];
    
    if (!oldItem.includes('pricePer100g:')) {
      const newItem = oldItem.replace(/\s*\}\s*$/, `, pricePer100g: ${price} }`);
      foodsData = foodsData.replace(oldItem, newItem);
      count++;
      console.log(`Aggiornato ID ${id} con pricePer100g: ${price}`);
    }
  }
}

fs.writeFileSync(foodsDataPath, foodsData);
console.log(`Aggiornati ${count} prezzi nel database`);