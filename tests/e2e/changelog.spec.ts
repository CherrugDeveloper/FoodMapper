import { test, expect } from '@playwright/test';
import { prepareApp, acceptDisclaimer } from './fixtures';

test.describe('Changelog Localization E2E Tests', () => {
  test.describe.configure({ mode: 'serial' });

  test('should display Italian changelog sections when language is Italian', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'it');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify Italian translated section label "Nuove Funzionalità" (features header)
    await expect(page.locator('h3 >> text=Nuove Funzionalità').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display English changelog sections when language is English', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'en', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'en');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify English translated section label "New Features"
    await expect(page.locator('h3 >> text=New Features').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display German changelog sections when language is German', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'de', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'de');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify German translated section label "Neue Funktionen" (features header)
    // Using h3 selector to target the section header, not the filter button
    await expect(page.locator('h3 >> text=Neue Funktionen').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display Spanish changelog sections when language is Spanish', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'es', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'es');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify Spanish translated section label "Nuevas Funcionalidades" (features header)
    await expect(page.locator('h3 >> text=Nuevas Funcionalidades').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display French changelog sections when language is French', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'fr', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'fr');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify French translated section label "Nouvelles Fonctionnalités" (features header)
    await expect(page.locator('h3 >> text=Nouvelles Fonctionnalités').first()).toBeVisible({ timeout: 10000 });
  });
});