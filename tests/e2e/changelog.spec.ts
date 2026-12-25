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

    // Verify Italian heading 'Aggiunto' or version label
    await expect(page.locator('text=Aggiunto').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display English changelog sections when language is English', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'en', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'en');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify English heading 'Added'
    await expect(page.locator('text=Added').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display German changelog sections when language is German', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'de', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'de');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify German heading 'Hinzugefügt'
    await expect(page.locator('text=Hinzugefügt').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display Spanish changelog sections when language is Spanish', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'es', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'es');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify Spanish heading 'Agregado'
    await expect(page.locator('text=Agregado').first()).toBeVisible({ timeout: 10000 });
  });

  test('should display French changelog sections when language is French', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'fr', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'fr');

    await page.goto('/FoodMapper/changelog');
    await page.waitForLoadState('networkidle');

    // Verify French heading 'Ajouté'
    await expect(page.locator('text=Ajouté').first()).toBeVisible({ timeout: 10000 });
  });
});
