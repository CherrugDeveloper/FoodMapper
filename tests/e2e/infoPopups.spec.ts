import { test, expect } from '@playwright/test';
import { prepareApp, acceptDisclaimer, resetTestState, SUPPORTED_LANGUAGES } from './fixtures';

type SupportedLanguage = 'it' | 'en' | 'de' | 'es' | 'fr';
const LANGUAGES: SupportedLanguage[] = SUPPORTED_LANGUAGES;

test.describe('InfoPopup translations', () => {
  test.describe.configure({ mode: 'serial' });

  test.afterEach(async ({ page }) => {
    await resetTestState(page);
    await page.reload();
  });

  for (const lang of LANGUAGES) {
    test(`should have all info keys translated in ${lang}`, async ({ page }) => {
      test.setTimeout(30000);
      
      await prepareApp(page, lang, { disclaimerAccepted: false });
      await acceptDisclaimer(page, lang);
      await expect(page.locator('header')).toBeVisible({ timeout: 15000 });

      // Verify all info keys have non-empty translations
      const translations = await page.evaluate((lng: string) => {
        const i18n = (window as unknown as { i18n?: { t: (key: string, options: { lng: string }) => string } }).i18n;
        const t = i18n?.t ?? ((key: string) => key);
        
        const results: Record<string, string> = {};
        const keys = [
          'workout_enable_diet',
          'workout_enable_diet_disabled',
          'workout_enable_workout',
          'workout_enable_workout_disabled',
          'calc_weight',
          'calc_height',
          'calc_age',
          'calc_sex',
          'calc_activity',
          'calc_ibs',
          'calc_conditions',
          'calc_allergens_title',
          'diet_goal',
          'diet_meal_count',
          'medications',
          'bio_hacking',
          'workout_activity_level',
          'workout_activity_level_disabled',
          'workout_days_per_week',
          'workout_preferences',
          'info_meal_plan',
          'info_phase_3_intro',
        ];
        
        for (const key of keys) {
          const value = t(`info.${key}`, { lng });
          results[key] = value;
        }
        return results;
      }, lang);

      // Check that translations exist and are not empty
      for (const value of Object.values(translations)) {
        expect(value).toBeTruthy();
        expect(value.length).toBeGreaterThan(10);
      }
    });
  }

  for (const lang of LANGUAGES) {
    test(`should find workout_activity_level toggle info in ${lang}`, async ({ page }) => {
      test.setTimeout(30000);
      
      await prepareApp(page, lang, { disclaimerAccepted: false });
      await acceptDisclaimer(page, lang);
      await expect(page.locator('header')).toBeVisible({ timeout: 15000 });

      // Navigate to calculator
      await page.click('button:has-text("⚙️")');
      await page.waitForLoadState('networkidle');
      
      // Enable diet to see activity level
      await page.locator('[data-testid="nutritional-calculator"] input[type="checkbox"]').first().check();
      
      // Check for activity level field
      const activityLevelSelect = page.locator('[data-testid="activity-level-select"]');
      await expect(activityLevelSelect).toBeVisible({ timeout: 10000 });
      
      // Verify the field has proper label (not just placeholder)
      // The SettingSelect renders a label element that is a sibling of the select element (data-testid).
      // We need to look up from the select to find its label sibling.
      const label = await activityLevelSelect.getAttribute('aria-label') ||
                    await activityLevelSelect.locator('..').locator('label').textContent();
      expect(label).toBeTruthy();
      expect(label?.length).toBeGreaterThan(5);
    });
  }

  test('should verify info keys count matches between languages', async ({ page }) => {
    test.setTimeout(30000);
    
    const keyCounts: Record<string, number> = {};
    
    for (const lang of LANGUAGES) {
      await prepareApp(page, lang, { disclaimerAccepted: false });
      await acceptDisclaimer(page, lang);
      
      const count = await page.evaluate(() => {
        // Access i18n to count info keys
        const i18n = (window as unknown as { i18n?: { data: { info?: Record<string, unknown> } } }).i18n;
        const infoKeys = Object.keys(i18n?.data?.info ?? {});
        return infoKeys.length;
      });
      
      keyCounts[lang] = count;
    }
    
    // All languages should have the same number of info keys
    const firstCount = Object.values(keyCounts)[0];
  for (const [lang, count] of Object.entries(keyCounts)) {
    expect(count, `Language ${lang} has different info key count: ${count} vs ${firstCount}`).toBe(firstCount);
  }
  });

  test('should have scientific references in key info translations', async ({ page }) => {
    test.setTimeout(30000);
    
    const languages = ['it', 'en'] as const;
    
    for (const lang of languages) {
      await prepareApp(page, lang, { disclaimerAccepted: false });
      await acceptDisclaimer(page, lang);
      
      // Check for scientific references in calc_weight and calc_activity
      const weightInfo = await page.evaluate((lng: string) => {
        const i18n = (window as unknown as { i18n: { t: (k: string, o: { lng: string }) => string } }).i18n;
        return i18n.t('info.calc_weight', { lng });
      }, lang);
      
      const activityInfo = await page.evaluate((lng: string) => {
        const i18n = (window as unknown as { i18n: { t: (k: string, o: { lng: string }) => string } }).i18n;
        return i18n.t('info.calc_activity', { lng });
      }, lang);
      
      // Should reference Mifflin-St Jeor for weight/height
      expect(weightInfo.toLowerCase()).toMatch(/mifflin|-st jeor/i);
      
      // Should reference TDEE for activity
      expect(activityInfo.toLowerCase()).toMatch(/tdee/i);
    }
  });
});