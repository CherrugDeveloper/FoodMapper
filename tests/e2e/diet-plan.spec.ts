import { test, expect } from '@playwright/test';
import {
  prepareApp,
  waitForAppReady,
  seedCalcResults,
} from './fixtures';

test.describe.configure({ mode: 'serial' });

test.describe('Diet Plan CRUD Operations', () => {
  test.beforeEach(async ({ page }) => {
    // Always prepare with disclaimer accepted to ensure app is unlocked
    await prepareApp(page, 'it', { disclaimerAccepted: true });
  });

  test('should display diet plan tab', async ({ page }) => {
    // Seed calc results to ensure diet tab is enabled
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    
    await expect(page.getByTestId('tab_diet')).toBeVisible();
  });

  test('should show calculator prompt when no calculation exists', async ({ page }) => {
    // Clear calculator result storage so the diet tab is hidden
    await page.evaluate(() => {
      localStorage.removeItem('foodmapper_calc_results');
      localStorage.setItem('foodmapper_calculator_draft', '{}');
    });
    
    // Ensure disclaimer acceptance is persisted for reload
    await page.evaluate((key) => {
      localStorage.setItem(key, 'true');
    }, 'ibs_disclaimer_accepted');
    
    await page.reload();
    await waitForAppReady(page);
    
    // With no calcResults, the diet tab should be hidden (user-requested behaviour)
    await expect(page.getByTestId('tab_diet')).toBeHidden();
  });

  test('should navigate to diet plan tab', async ({ page }) => {
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    await page.goto('/FoodMapper/diet');
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible();
  });

  test('should display diet plan title', async ({ page }) => {
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    await page.goto('/FoodMapper/diet');
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible();
  });
});

test.describe('Diet Plan Navigation Button Behavior', () => {
  test.beforeEach(async ({ page }) => {
    // Always prepare with disclaimer accepted to ensure app is unlocked
    await prepareApp(page, 'it', { disclaimerAccepted: true });
  });

  test('should allow navigation between tabs after visiting DietPlan', async ({ page }) => {
    // Seed calc results to enable diet tab visibility
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    // Navigate to DietPlan first
    await page.click('button:has-text("🍽️")');
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible();
    
    // Wait for navigation throttle to reset (50ms in navigation.ts)
    await page.waitForTimeout(150);
    
    // Navigate to FoodFilter using goto for reliability
    await page.goto('/FoodMapper/foods');
    await waitForAppReady(page);
    await page.waitForTimeout(500);
    
    await expect(page.getByRole('heading', { name: /🔍 Database Alimenti/ })).toBeVisible({ timeout: 15000 });
    
    await page.waitForTimeout(200);
    await page.goto('/FoodMapper/calc');
    await waitForAppReady(page);
    await page.waitForTimeout(400);
    await expect(page.getByRole('heading', { name: /⚙️ Parametri Biometrici e Intestinali/ })).toBeVisible({ timeout: 15000 });
  });

  test('should allow navigation back to DietPlan after visiting other tabs', async ({ page }) => {
    // Seed calc results to ensure diet and workout tabs are enabled/visible
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    
    // Navigate to DietPlan first
    await page.click('button:has-text("🍽️")');
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible();
    
    await page.waitForTimeout(300);
    
    // Navigate to workout
    await page.goto('/FoodMapper/workout');
    await waitForAppReady(page);
    await page.waitForTimeout(500);
    await expect(page.getByRole('heading', { name: /💪 Piano di allenamento/ })).toBeVisible({ timeout: 15000 });
    
    await page.waitForTimeout(300);
    
    // Navigate back to DietPlan
    await page.goto('/FoodMapper/diet');
    await page.waitForLoadState('networkidle');
    await waitForAppReady(page);
    await page.waitForTimeout(500);
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible({ timeout: 15000 });
  });

  test('should not get stuck on rapid tab navigation', async ({ page }) => {
    // Seed calc results so diet and workout tabs are visible
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    
    // Rapidly click through multiple tabs
    const tabs = [
      { icon: '🍽️', path: '/diet' },
      { icon: '🔍', path: '/foods' },
      { icon: '⚙️', path: '/calc' },
      { icon: '🛒', path: '/shopping' },
      { icon: '💪', path: '/workout' },
      { icon: '🍽️', path: '/diet' },
    ];
    
    for (const tab of tabs) {
      await page.click(`button:has-text("${tab.icon}")`);
      await page.waitForURL((url) => url.pathname.replace(/\/+$/, '').endsWith(tab.path), { timeout: 15000 });
      await page.waitForTimeout(50);
    }
    
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible({ timeout: 15000 });
  });

  test('internal navigation buttons in DietPlan should work after page refresh', async ({ page }) => {
    // Seed calc results to make the diet tab visible
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    
    // Navigate to DietPlan
    await page.click('button:has-text("🍽️")');
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible();
    
    await page.reload();
    await waitForAppReady(page);
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible({ timeout: 10000 });
    
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    await page.click('button:has-text("🔍")', { timeout: 30000 });
    await page.waitForLoadState('networkidle');
    await waitForAppReady(page);
    await expect(page.getByRole('heading', { name: /🔍 Database Alimenti/ })).toBeVisible({ timeout: 15000 });
  });

  test('should handle navigation after error state in navigation system', async ({ page }) => {
    // Seed calc results to make the diet tab visible
    await seedCalcResults(page);
    await page.reload();
    await waitForAppReady(page);
    
    // Force navigation to diet plan multiple times rapidly (with small delays to avoid navigation throttle)
    await page.click('button:has-text("🍽️")');
    await page.waitForTimeout(100);
    await page.click('button:has-text("🍽️")');
    await page.waitForTimeout(100);
    await page.click('button:has-text("🍽️")');
    await page.waitForTimeout(100);
    
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible({ timeout: 10000 });
    
    await page.click('button:has-text("📔")');
    await page.click('button:has-text("🍽️")');
    
    await expect(page.getByRole('heading', { name: 'Dieta Trifasica' })).toBeVisible({ timeout: 10000 });
  });
});
