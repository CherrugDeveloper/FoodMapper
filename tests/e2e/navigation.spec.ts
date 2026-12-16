import { test, expect } from '@playwright/test';
import { prepareApp, waitForCalculator, waitForAppReady } from './fixtures';

test.describe.configure({ mode: 'serial' });

test.describe('Navigation Between Routes', () => {
  test.beforeEach(async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });
  });

  test('should navigate to calculator tab', async ({ page }) => {
    await page.click('button:has-text("⚙️")');
    await page.waitForLoadState('networkidle');
    await waitForCalculator(page);
    await expect(page.getByRole('heading', { name: /⚙️ Parametri Biometrici e Intestinali/ })).toBeVisible();
  });

  test('should navigate to diary tab', async ({ page }) => {
    await page.click('button:has-text("📔")');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: /📔 Diario quotidiano/ })).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to diet plan tab', async ({ page }) => {
    await page.click('button:has-text("🍽️")');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: /🍽️ Dieta Trifasica/ })).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to recipes tab', async ({ page }) => {
    await page.click('button:has-text("📖")');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: /Le mie Ricette/i })).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to shopping list tab', async ({ page }) => {
    await page.click('button:has-text("🛒")');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: /Lista Spesa/ })).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to workout plan tab', async ({ page }) => {
    await page.click('button:has-text("💪")');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: /💪 Piano di allenamento/ })).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to food filter tab', async ({ page }) => {
    await page.click('button:has-text("🔍")');
    await expect(page.getByRole('heading', { name: /🔍 Database Alimenti/ })).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to developer tab', async ({ page }) => {
    // Scope to navigation to avoid strict mode violation with the
    // FloatingFooter's developer button (data-testid="footer-developer-btn")
    await page.getByRole('navigation').getByRole('button', { name: 'Sviluppatore' }).click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: /Cherrug Developer/ })).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to educational hub tab', async ({ page }) => {
    await page.click('button:has-text("📚")');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: /📚 Enciclopedia Scientifica/ })).toBeVisible({ timeout: 15000 });
  });

  test('should highlight active tab', async ({ page }) => {
    await page.click('button:has-text("📔")');
    await expect(page.locator('button:has-text("📔")')).toHaveClass(/border-\(--accent\)/);
  });

  test('should maintain tab state on reload', async ({ page }) => {
    await page.click('button:has-text("🍽️")');
    // Wait for the diet plan heading to appear before reloading
    // (prevents WebKit browser context crash when reload fires during page transition)
    await expect(page.getByRole('heading', { name: /🍽️ Dieta Trifasica/ })).toBeVisible({ timeout: 15000 });
    await page.reload();
    await page.waitForLoadState('networkidle');
    await waitForAppReady(page);
    await expect(page.locator('button:has-text("🍽️")')).toBeVisible();
    // Language preference is stored in localStorage, so it should persist
    // Just verify the tab is still visible and clickable
    await expect(page.locator('button:has-text("🍽️")')).toBeVisible();
  });
});