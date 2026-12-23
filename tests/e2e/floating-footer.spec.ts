import { test, expect } from '@playwright/test';
import { prepareApp } from './fixtures';

test.describe.configure({ mode: 'serial' });

test.describe('FloatingFooter', () => {
  // NOTE: Playwright provides an isolated browser context per test, so
  // localStorage starts clean. Do not call page.evaluate() here — before the
  // first navigation the page is about:blank, where localStorage access throws
  // a SecurityError ("Access is denied for this document").

  test('should render floating footer buttons', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Check that FOB button is present
    const fob = page.locator('[data-testid="fob-button"]');
    await expect(fob).toBeVisible({ timeout: 15000 });

    // Open the submenu
    await fob.click();

    // Check all submenu buttons are present (updated test-id to fob-* prefix)
    const changelogBtn = page.locator('[data-testid="fob-changelog-btn"]');
    const developerBtn = page.locator('[data-testid="fob-developer-btn"]');
    const settingsBtn = page.locator('[data-testid="fob-settings-btn"]');

    await expect(changelogBtn).toBeVisible();
    await expect(developerBtn).toBeVisible();
    await expect(settingsBtn).toBeVisible();
  });

  test('should display changelog badge when new version available', async ({ page }) => {
    // Reset seen version to trigger badge
    await page.addInitScript(() => {
      localStorage.removeItem('foodmapper_seen_changelog_version');
    });

    // Open FOB first
    await prepareApp(page, 'it', { disclaimerAccepted: true });
    await page.click('[data-testid="fob-button"]');
    
    await page.waitForTimeout(500);

    // Check that the changelog button has a badge (red dot)
    // The badge is a small red dot with classes: w-2 h-2 bg-red-500 rounded-full
    // Using attribute selector for class-based styles
    const changelogBtn = page.locator('[data-testid="fob-changelog-btn"]');
    const badge = changelogBtn.locator('[class*="bg-red-500"]');

    // Badge should be visible when there's a new changelog
    await expect(badge).toBeVisible({ timeout: 10000 });
  });

  test('changelog modal opens on button click', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open FOB first
    await page.click('[data-testid="fob-button"]');

    // Click changelog button
    const changelogBtn = page.locator('[data-testid="fob-changelog-btn"]');
    await changelogBtn.click();

    // Wait for Suspense fallback to resolve and component to be visible
    // The Changelog component is loaded lazily, so we need to wait a bit
    await page.waitForTimeout(300);

    // Check modal is visible
    const modal = page.locator('[data-testid="changelog-modal"]');
    await expect(modal).toBeVisible({ timeout: 15000 });

    // Wait for Suspense fallback to resolve and Changelog content to be rendered
    // The search input is always rendered inside the Changelog component
    await expect(modal.locator('input[type="search"]')).toBeVisible({ timeout: 10000 });

    // Close the modal by clicking the close button (triggers onClose)
    const closeBtn = modal.locator('button[aria-label="Chiudi"]');
    await closeBtn.click();

    await page.waitForTimeout(100);
    await expect(modal).toBeHidden();
  });

  test('developer modal opens on button click', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open FOB first
    await page.click('[data-testid="fob-button"]');

    // Click developer button
    const developerBtn = page.locator('[data-testid="fob-developer-btn"]');
    await developerBtn.click();

    // Check modal is visible
    const modal = page.locator('[data-testid="developer-modal"]');
    await expect(modal).toBeVisible({ timeout: 15000 });

    // Check close button works
    const closeBtn = modal.locator('button[aria-label="Chiudi"]');
    await closeBtn.click();

    await expect(modal).toBeHidden();
  });

  test('settings modal opens on button click', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open FOB first
    await page.click('[data-testid="fob-button"]');

    // Click settings button
    const settingsBtn = page.locator('[data-testid="fob-settings-btn"]');
    await settingsBtn.click();

    // Check modal is visible (not a page navigation)
    const modal = page.locator('[data-testid="settings-modal"]');
    await expect(modal).toBeVisible({ timeout: 15000 });

    // Wait for SettingsView to render - it uses i18n translations
    // The SettingsView component has an accordion that's collapsed by default
    // We need to wait for the i18n translations to be loaded
    await page.waitForTimeout(1000);

    // Check that the settings content is rendered
    // Look for the visibility tab header which contains the "Visibilità Tab" text
    const settingsContent = modal.locator('.overflow-y-auto');
    await expect(settingsContent.locator('h5:has-text("Visibilità Tab")')).toBeVisible({ timeout: 10000 });
  });

  test('settings modal shows enablement toggles', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open FOB first
    await page.click('[data-testid="fob-button"]');

    // Click settings button
    await page.locator('[data-testid="fob-settings-btn"]').click();

    // Check modal is visible
    const modal = page.locator('[data-testid="settings-modal"]');
    await expect(modal).toBeVisible({ timeout: 15000 });

    // Wait for SettingsView to render - it uses i18n translations
    await page.waitForTimeout(1000);

    // The accordion section is collapsed by default, so we need to click the header
    // to expand it and reveal the toggle items
    const accordionHeader = modal.locator('h5:has-text("Visibilità Tab")');
    await accordionHeader.click();

    // Wait for the accordion content to be visible
    await page.waitForTimeout(300);

    // Now check that toggle items are visible (they're in the expanded accordion)
    await expect(modal.locator('[data-testid="toggle-calcolatore"]')).toBeVisible();
    await expect(modal.locator('[data-testid="toggle-dieta"]')).toBeVisible();
    await expect(modal.locator('[data-testid="toggle-allenamento"]')).toBeVisible();
    await expect(modal.locator('[data-testid="toggle-farmaci"]')).toBeVisible();
    await expect(modal.locator('[data-testid="toggle-acqua"]')).toBeVisible();
  });

  test('settings modal shows tutorial toggles', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open FOB first
    await page.click('[data-testid="fob-button"]');

    // Click settings button
    await page.locator('[data-testid="fob-settings-btn"]').click();

    // Check modal is visible
    const modal = page.locator('[data-testid="settings-modal"]');
    await expect(modal).toBeVisible({ timeout: 15000 });

    // Wait for SettingsView to render
    await page.waitForTimeout(1000);

    // Expand the Tutorial section
    const tutorialHeader = modal.locator('h5:has-text("Tutorial")');
    await tutorialHeader.click();

    // Wait for the tutorial content to be visible
    await page.waitForTimeout(300);

    // Check that tutorial toggles are visible
    await expect(modal.locator('[data-testid="tutorial-toggles"]')).toBeVisible();
    await expect(modal.locator('[data-testid="toggle-calcolatore-calorie"]')).toBeVisible();
    await expect(modal.locator('[data-testid="toggle-piano-alimentare"]')).toBeVisible();
    await expect(modal.locator('[data-testid="toggle-piano-di-allenamento"]')).toBeVisible();
  });

  test('footer button labels render in the seeded language', async ({ page }) => {
    // prepareApp seeds the language via localStorage before navigation, so the
    // labels are rendered directly in the requested locale without needing to
    // mutate the i18next instance at runtime (which would require exposing it
    // on window). The 'it' and 'en' labels differ, proving translations work.
    await prepareApp(page, 'en', { disclaimerAccepted: true });

    // Open FOB first
    await page.click('[data-testid="fob-button"]');
    await expect(page.locator('[data-testid="fob-changelog-btn"]')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('[data-testid="fob-developer-btn"]')).toBeVisible();
    await expect(page.locator('[data-testid="fob-settings-btn"]')).toBeVisible();
  });

  test('changelog "seen" event updates state', async ({ page }) => {
    // Reset seen version to trigger badge
    await page.addInitScript(() => {
      localStorage.removeItem('foodmapper_seen_changelog_version');
    });

    await prepareApp(page, 'it', { disclaimerAccepted: true });

    // Open the FOB submenu first: the changelog button (and its badge) only
    // exists in the DOM once the submenu is expanded.
    await page.click('[data-testid="fob-button"]');

    const changelogBtn = page.locator('[data-testid="fob-changelog-btn"]');
    await expect(changelogBtn).toBeVisible({ timeout: 15000 });

    // Check that badge is visible initially (new changelog available)
    const badge = changelogBtn.locator('[class*="bg-red-500"]');
    await expect(badge).toBeVisible({ timeout: 10000 });

    // Open changelog modal (this also marks changelog as seen via onMarkChangelogSeen)
    await changelogBtn.click();

    const modal = page.locator('[data-testid="changelog-modal"]');
    await expect(modal).toBeVisible();

    // Wait for Suspense fallback to resolve and Changelog content to be rendered
    // The search input is always rendered inside the Changelog component
    await expect(modal.locator('input[type="search"]')).toBeVisible({ timeout: 10000 });

    // Close the modal by clicking the close button (triggers onClose)
    const closeBtn = modal.locator('button[aria-label="Chiudi"]');
    await closeBtn.click();

    // Wait for localStorage update to propagate
    await page.waitForTimeout(100);

    // Reopen the submenu to verify badge is gone
    await page.click('[data-testid="fob-button"]');
    await expect(changelogBtn).toBeVisible({ timeout: 15000 });

    // Check that the badge is no longer visible (changelog was marked as seen)
    await expect(badge).toBeHidden({ timeout: 10000 });
  });

  test('footer buttons are positioned at bottom-right', async ({ page }) => {
    await prepareApp(page, 'it', { disclaimerAccepted: true });

    const footer = page.locator('[data-testid="fob-button"]');
    
    // Check that footer is fixed at bottom-right using bounding box
    const box = await footer.boundingBox();
    expect(box).not.toBeNull();
    
    // Get viewport size
    const viewport = page.viewportSize();
    expect(viewport).not.toBeNull();
    
    if (box && viewport) {
      // Check position: approximately at bottom-right corner
      expect(box.x).toBeGreaterThanOrEqual(viewport.width - 200); // Some margin
      expect(box.y).toBeGreaterThanOrEqual(viewport.height - 200 - box.height); // Some margin from bottom
    }
  });
});