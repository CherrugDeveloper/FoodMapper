import { test, expect } from '@playwright/test';
import { prepareApp } from './fixtures';

test.describe('DeveloperCard PayPal', () => {
  test('should render PayPal form element', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open FOB
    await page.click('[data-testid="fob-button"]');
    // Open Developer Modal
    await page.click('[data-testid="fob-developer-btn"]');
    
    const modal = page.locator('[data-testid="developer-modal"]');
    await expect(modal).toBeVisible();

    // Check for PayPal form - the new implementation uses a form with action to PayPal
    const paypalForm = page.locator('form[action*="paypal.com/ncp/payment"]');
    await expect(paypalForm).toBeVisible();

    // Verify the form contains the submit button
    const submitButton = paypalForm.getByRole('button', { name: /Finanzia/i });
    await expect(submitButton).toBeVisible();

    // Verify the form contains at least one PayPal-related image
    // Using .first() to avoid strict mode violation (multiple images in form)
    const paypalCardImg = paypalForm.locator('img[alt="cards"]').first();
    await expect(paypalCardImg).toBeVisible();
  });

  test('should have correct PayPal form action URL', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open FOB
    await page.click('[data-testid="fob-button"]');
    // Open Developer Modal
    await page.click('[data-testid="fob-developer-btn"]');
    
    const modal = page.locator('[data-testid="developer-modal"]');
    await expect(modal).toBeVisible();

    // Verify the form action URL contains the button ID
    const paypalForm = page.locator('form[action*="paypal.com/ncp/payment"]');
    await expect(paypalForm).toBeVisible();

    const actionUrl = await paypalForm.getAttribute('action');
    expect(actionUrl).toContain('https://www.paypal.com/ncp/payment/');
    expect(actionUrl).toContain('SANC9MUHSXD9N');
  });
});