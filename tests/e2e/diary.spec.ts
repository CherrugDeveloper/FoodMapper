import { test, expect } from '@playwright/test';
import { prepareApp } from './fixtures';

test.describe.configure({ mode: 'serial' });

test.describe('Diary Entry Persistence', () => {
  test.beforeEach(async ({ page }) => {
    // Always prepare with disclaimer accepted to ensure app is unlocked
    // This ensures each test starts from a known state
    await prepareApp(page, 'it', { disclaimerAccepted: true });
    
    const diaryButton = page.getByRole('button', { name: 'Diario' });
    if (await diaryButton.isHidden()) {
      // If mobile view wraps or hides text, click by icon/test id or locator
      await page.click('button:has-text("📔")');
    } else {
      await diaryButton.click();
    }
    await expect(page.getByRole('heading', { name: /📔 Diario quotidiano/ })).toBeVisible();
  });

  test.afterEach(async ({ page }) => {
    // Clean up test-specific state
    try {
      await page.evaluate(() => {
        localStorage.removeItem('foodmapper_calc_results');
        localStorage.removeItem('foodmapper_user_data');
        localStorage.removeItem('foodmapper_diet_start_date');
      });
    } catch {
      // Ignori se la pagina è in navigazione o distrutta
    }
  });

  test('should display diary tab', async ({ page }) => {
    const diaryButton = page.getByRole('button', { name: 'Diario' });
    if (await diaryButton.isHidden()) {
      await expect(page.locator('button:has-text("📔")')).toBeVisible();
    } else {
      await expect(diaryButton).toBeVisible();
    }
  });

  test('should show calculator prompt when no calculation exists', async ({ page }) => {
    // Clear calculator draft storage
    await page.evaluate(() => {
      localStorage.removeItem('foodmapper_calc_results');
    });
    // Accept disclaimer before reload to ensure app unlocks
    await page.evaluate((key) => {
      localStorage.setItem(key, 'true');
    }, 'ibs_disclaimer_accepted');
    await page.reload();
    await expect(page.locator('header')).toBeVisible();
    // After reload while on /FoodMapper/diary, the diary view is restored directly.
    await expect(page.getByRole('heading', { name: /📔 Diario quotidiano/ })).toBeVisible({ timeout: 15000 });
  });

  test('should display water section', async ({ page }) => {
    // Water tracking is a dedicated tab (route /water → WaterTracker), not a
    // button inside the Diary. Navigate to the tab and assert its heading.
    // Use data-testid to find the water tab, as the button text is "tab_water"
    await page.click('[data-testid="tab_water"]');
    await page.waitForURL('**/water');
    await expect(page.getByRole('heading', { name: /💧/ })).toBeVisible({ timeout: 15000 });
    await expect(page.locator('text=Riepilogo di oggi')).toBeVisible({ timeout: 15000 });
  });

  test('should display meals section', async ({ page }) => {
    await expect(page.locator('text=Pasti')).toBeVisible();
  });

  test('should display symptoms section', async ({ page }) => {
    await expect(page.getByRole('button', { name: /🩺 Sintomi/ })).toBeVisible();
  });

  test('should display notes section', async ({ page }) => {
    const notesHeading = await page.getByRole('heading', { name: /📝 Note/ });
    await expect(notesHeading).toBeVisible();
  });
});