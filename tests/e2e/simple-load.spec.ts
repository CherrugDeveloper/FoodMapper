import { test, expect } from '@playwright/test';
import { prepareApp } from './fixtures';

test.describe.configure({ mode: 'serial' });

test('should load the app without JS errors', async ({ page }) => {
  const errors: string[] = [];
  
  page.on('pageerror', error => {
    console.log('Page error:', error.stack || error.message);
    errors.push(error.stack || error.message);
  });
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('Console error:', msg.text(), 'at', msg.location());
      errors.push(`${msg.location()}: ${msg.text()}`);
    }
  });
  
  // Use prepareApp to ensure disclaimer is handled and app is ready
  await prepareApp(page, 'it', { disclaimerAccepted: true });
  
  // Get the full HTML content to see what's rendered
  const html = await page.evaluate(() => document.documentElement.innerHTML);
  console.log('Document HTML length:', html.length);
  console.log('Document HTML preview:', html.substring(0, 500));
  
  // Check dataset values
  const i18nReady = await page.evaluate(() => document.documentElement.dataset.i18nReady);
  console.log('i18nReady:', i18nReady);
  
  // Check for app-root
  const rootCount = await page.locator('[data-testid="app-root"]').count();
  console.log('app-root count:', rootCount);
  
  const errorsCount = errors.length;
  console.log('Total errors:', errorsCount);
  
  expect(rootCount).toBeGreaterThan(0);
  expect(errorsCount).toBe(0);
});