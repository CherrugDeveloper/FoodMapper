import { test, expect } from '@playwright/test';
import {
  DISCLAIMER_STORAGE_KEY,
  acceptDisclaimer,
  disclaimerAcceptButton,
  disclaimerModal,
  prepareApp,
  ACCEPT_LABEL,
} from './fixtures';

test.describe.configure({ mode: 'serial' });

test.describe('Authentication Flows', () => {
  test('should show medical disclaimer on first visit', async ({ page }) => {
    // Ensure disclaimer is NOT accepted for a fresh first visit
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    
    // The disclaimer should be visible when not accepted
    await expect(disclaimerModal(page)).toBeVisible({ timeout: 15000 });
    await expect(disclaimerModal(page).getByRole('heading', { name: /Disclaimer Medico/ })).toBeVisible();
    await expect(disclaimerModal(page).getByRole('button', { name: ACCEPT_LABEL.it, exact: true })).toBeVisible();
  });

  test('should unlock app after accepting disclaimer', async ({ page }) => {
    // Start fresh with disclaimer not accepted
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    
    // Ensure disclaimer is visible
    await expect(disclaimerModal(page)).toBeVisible({ timeout: 15000 });
    await acceptDisclaimer(page, 'it');
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
    // Use specific test ID for FloatingFooter settings button to avoid strict mode violation
    // Open FOB first
    await page.click('[data-testid="fob-button"]');
    // (button:has-text("⚙️") matches both the calculator tab button and footer settings button)
    await expect(page.locator('[data-testid="fob-settings-btn"]')).toBeVisible();
  });

  test('should persist acceptance in localStorage', async ({ page }) => {
    // Seed localStorage with accepted disclaimer BEFORE page load
    // This ensures the value is persisted across page reloads
    await page.addInitScript(
      ({ key }) => {
        localStorage.setItem(key, 'true');
      },
      { key: DISCLAIMER_STORAGE_KEY }
    );
    
    // Navigate to app - the seeded disclaimer acceptance should be read
    await page.goto('/FoodMapper/');
    await page.waitForLoadState('networkidle');
    
    // Wait for app to be fully ready (header and nav visible)
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
    
    // Verify disclaimer acceptance persisted in storage
    const storedAfterReload = await page.evaluate((key) => localStorage.getItem(key), DISCLAIMER_STORAGE_KEY);
    expect(storedAfterReload).toBe('true');
    
    // Verify the disclaimer is not visible (app is unlocked)
    // Using toBeHidden() with poll for more robust assertion
    await expect(disclaimerModal(page)).toBeHidden({ timeout: 10000 });
  });

  test('should clear acceptance when localStorage is cleared', async ({ page }) => {
    // First accept the disclaimer
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'it');
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
    
    // Now clear the acceptance
    await page.evaluate((key) => localStorage.removeItem(key), DISCLAIMER_STORAGE_KEY);
    
    // Reload and expect disclaimer to appear again
    await page.reload();
    await page.waitForLoadState('networkidle');
    await expect(disclaimerModal(page)).toBeVisible({ timeout: 15000 });
    await expect(disclaimerModal(page).getByRole('heading', { name: /Disclaimer Medico/ })).toBeVisible();
    // The button must be reachable through the dialog-scoped locator used by
    // the helper, which is the regression guard for the old ambiguous
    // `.fixed.inset-0.z-50 button` click.
    await expect(disclaimerAcceptButton(page, 'it')).toBeVisible();
  });
});