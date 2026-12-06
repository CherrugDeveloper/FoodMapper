# Script Download Immagini Alimenti

## Descrizione
Script Playwright per scaricare immagini nutrizionali da Unsplash per ogni alimento nel database FoodMapper.

## Prerequisiti
- Node.js 18+ installato
- Playwright browser installato

## Installazione
```bash
# Installa dipendenze
npm install

# Installa Playwright (una volta sola)
npx playwright install chromium
```

## Uso

### 1. Genera il file dati alimenti
Prima di scaricare le immagini, genera il file con i dati degli alimenti:

```bash
npm run generate-food-data
```

Questo crea `scripts/foods-data.json` con tutti gli alimenti dal database.

### 2. Scarica le immagini
```bash
# Modalità completa (scarica immagini)
npm run download-images

# Oppure direttamente
node scripts/run-download-images.js
```

### 3. Resultati
Dopo il download:
- `src/utils/foodImagesOutput.json` - Mappa ID → URL immagine
- `src/utils/foodImagesData.ts` - File TypeScript con esportazione FOOD_IMAGES

## Come funziona
1. Lo script carica la pagina di ricerca Unsplash per ogni alimento
2. Estrae il primo risultato immagine
3. Salva l'URL in un oggetto con chiave = ID alimento
4. Genera il file TypeScript da importare nel progetto

## Integrazione nel progetto

Nel file `foodsData.ts` o dove necessario:

```typescript
import { FOOD_IMAGES } from './utils/foodImagesData';

// Usa l'immagine per un alimento
const imageUrl = FOOD_IMAGES[foodId] || '/placeholder-food.png';
```

## Note importanti
- Le immagini di Unsplash sono placeholders gratuiti
- Per uso commerciale, verifica le licenze Unsplash
- Il download richiede tempo (1 secondo di pausa tra ogni richiesta)
- Se lo script si blocca, riavvialo - tornerà sugli asset mancanti