import { test, expect } from '@playwright/test';
import {
  DISCLAIMER_STORAGE_KEY,
  acceptDisclaimer,
  disclaimerAcceptButton,
  disclaimerModal,
  prepareApp,
  ACCEPT_LABEL,
} from './fixtures';

test.describe('Authentication Flows', () => {
  test('should show medical disclaimer on first visit', async ({ page }) => {
    // Use prepareApp with disclaimerAccepted: false to force disclaimer display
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
    await expect(page.locator('button:has-text("⚙️")')).toBeVisible();
  });

  test('should persist acceptance in localStorage', async ({ page }) => {
    // Start fresh and accept disclaimer
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'it');
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('button:has-text("⚙️")')).toBeVisible();
    
    // Verify acceptance is in localStorage
    const storedValue = await page.evaluate((key) => localStorage.getItem(key), DISCLAIMER_STORAGE_KEY);
    expect(storedValue).toBe('true');
    
    await page.reload();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
    await expect(disclaimerModal(page)).toHaveCount(0);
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