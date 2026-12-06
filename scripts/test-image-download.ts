/**
 * Script di test per verificare il download immagini con Playwright
 */

import { chromium } from 'playwright';

async function main() {
  console.log('Test download immagine con Playwright...\n');
  
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const context = await browser.newContext();
  const page = await context.newPage();
  
  // Test URL picsum.photos
  const picsumUrl = `https://picsum.photos/seed/food-1/320/240`;
  console.log(`Testing: ${picsumUrl}`);
  
  try {
    const response = await page.goto(picsumUrl, { 
      waitUntil: 'networkidle',
      timeout: 15000 
    });
    
    console.log(`Status: ${response?.status()}`);
    console.log(`URL finale: ${response?.url()}`);
    console.log(`Content-Type: ${response?.headers()['content-type']}`);
    
    // Prova a raccogliere l'immagine
    const imgSrc = await page.evaluate(() => {
      const img = document.querySelector('img');
      return img?.src || 'no img found';
    });
    console.log(`Img src: ${imgSrc}`);
    
    // Salva screenshot per debug
    await page.screenshot({ path: 'test-image.png' });
    console.log('Screenshot salvato: test-image.png');
    
  } catch (error) {
    console.error('Errore:', error);
  }
  
  await context.close();
  await browser.close();
  
  console.log('\nTest completato');
}

main().catch(console.error);