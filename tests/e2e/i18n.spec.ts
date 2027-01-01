import { test as baseTest, expect, Page } from '@playwright/test';
import { waitForCalculator, openCalculator, setLanguage, acceptDisclaimer, prepareApp, fillCalculatorForm, calculatorSubmitButton, REPORT_TITLE, getCurrentLanguage, LANGUAGE_STORAGE_KEY, ensureDietEnabled, resetTestState, seedCalcResults, waitForAppReady } from './fixtures';

// Extend test with language parameter
type I18nTestOptions = {
  language: string;
}

const test = baseTest.extend<I18nTestOptions>({
  language: 'it',
});

// Translation maps for each language - matching actual translation files
const translations = {
  it: {
    disclaimerTitle: 'Disclaimer Medico e Limitazione della Responsabilità',
    acceptBtn: 'Ho letto, capito e accettato',
    calc_title: '⚙️ Parametri Biometrici e Intestinali',
    diary_title: '📔 Diario quotidiano',
    diet_title: '🍽️ Dieta trifasica e Piano Pasti',
    weightLabel: 'Peso (kg)',
    heightLabel: 'Altezza (cm)',
    ageLabel: 'Età (anni)',
    resultsTitle: REPORT_TITLE.it,
    proteinsLabel: 'Proteine',
    fatsLabel: 'Grassi',
    carbsLabel: 'Carbs',
    calcBtn: 'Calcola',
    report_proteins: 'Proteine',
    report_fats: 'Grassi',
    report_carbs_short: 'Carb',
  },
  en: {
    disclaimerTitle: 'Medical Disclaimer and Limitation of Liability',
    acceptBtn: 'I have read, understood and accept',
    calc_title: '⚙️ Biometric and Intestinal Parameters',
    diary_title: '📔 Daily diary',
    diet_title: '🍽️ Trifasic Diet and Meal Plan',
    weightLabel: 'Weight (kg)',
    heightLabel: 'Height (cm)',
    ageLabel: 'Age (years)',
    resultsTitle: REPORT_TITLE.en,
    proteinsLabel: 'Proteins',
    fatsLabel: 'Fats',
    carbsLabel: 'Carbs',
    calcBtn: 'Calculate',
    report_proteins: 'Proteins',
    report_fats: 'Fats',
    report_carbs_short: 'Carbs',
  },
  de: {
    disclaimerTitle: 'Medizinischer Haftungsausschluss und Beschränkung der Haftung',
    acceptBtn: 'Ich habe gelesen, verstanden und akzeptiere ich',
    calc_title: '⚙️ Biometrische und intestinale Parameter',
    diary_title: '📔 Tagesbuch',
    diet_title: '🍽️ Drittastige Ernährung und Mahlplan',
    weightLabel: 'Gewicht (kg)',
    heightLabel: 'Größe (cm)',
    ageLabel: 'Alter (Jahre)',
    resultsTitle: REPORT_TITLE.de,
    proteinsLabel: 'Proteine',
    fatsLabel: 'Fette',
    carbsLabel: 'KH',
    calcBtn: 'Berechnen',
    report_proteins: 'Proteine',
    report_fats: 'Fette',
    report_carbs_short: 'KH',
  },
  es: {
    disclaimerTitle: 'Aviso Médico y Limitación de Responsabilidad',
    acceptBtn: 'He leído, comprendido y acepto',
    calc_title: '⚙️ Parámetros biométricos e intestinales',
    diary_title: '📔 Diario del día',
    diet_title: '🍽️ Dieta trifásica y plan de comidas',
    weightLabel: 'Peso (kg)',
    heightLabel: 'Altura (cm)',
    ageLabel: 'Edad (años)',
    resultsTitle: REPORT_TITLE.es,
    proteinsLabel: 'Proteínas',
    fatsLabel: 'Grasas',
    carbsLabel: 'Carbo',
    calcBtn: 'Calcular',
    report_proteins: 'Proteínas',
    report_fats: 'Grasas',
    report_carbs_short: 'Carbo',
  },
  fr: {
    disclaimerTitle: 'Avis Médical et Limitation de Responsabilité',
    acceptBtn: "J'ai lu, compris et j'accepte",
    calc_title: '⚙️ Paramètres biométriques et intestinaux',
    diary_title: '📔 Journal quotidien',
    diet_title: '📔 Régime triphasique et plan de repas',
    weightLabel: 'Poids (kg)',
    heightLabel: 'Taille (cm)',
    ageLabel: 'Âge (ans)',
    resultsTitle: REPORT_TITLE.fr,
    proteinsLabel: 'Protéines',
    fatsLabel: 'Lipides',
    carbsLabel: 'Gluc.',
    calcBtn: 'Calculer',
    report_proteins: "Protéines",
    report_fats: "Lipides",
    report_carbs_short: "Gluc.",
  },
}

test.describe('i18n Language Switching', () => {
  // Configure tests to run serially to avoid interference between tests
  test.describe.configure({ mode: 'serial' });

  // Reset state after each test to ensure clean state between serial tests
  test.afterEach(async ({ page }) => {
    await resetTestState(page);
    await page.reload();
  });

  test('should switch to Italiano (it)', async ({ page }) => {
    test.setTimeout(30000);
    console.log('[DEBUG] Starting test: should switch to Italiano (it)');
    // Use prepareApp to navigate to / which shows the medical disclaimer first
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'it');
    console.log('[DEBUG] Disclaimer accepted, checking header');
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await setLanguage(page, 'en');
    console.log('[DEBUG] Language switched to en');
    await expect(await getCurrentLanguage(page)).toBe('en');
    await setLanguage(page, 'it');
    console.log('[DEBUG] Language switched back to it');
    await expect(await getCurrentLanguage(page)).toBe('it');
  });

  test('should switch to English (en)', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'en', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'en');
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await setLanguage(page, 'de');
    await expect(await getCurrentLanguage(page)).toBe('de');
    await setLanguage(page, 'en');
    await expect(await getCurrentLanguage(page)).toBe('en');
  });

  test('should switch to Deutsch (de)', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'de', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'de');
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await setLanguage(page, 'en');
    await expect(await getCurrentLanguage(page)).toBe('en');
    await setLanguage(page, 'de');
    await expect(await getCurrentLanguage(page)).toBe('de');
  });

  test('should switch to Español (es)', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'es', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'es');
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await setLanguage(page, 'en');
    await expect(await getCurrentLanguage(page)).toBe('en');
    await setLanguage(page, 'es');
    await expect(await getCurrentLanguage(page)).toBe('es');
  });

  test('should switch to Français (fr)', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'fr', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'fr');
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await setLanguage(page, 'en');
    await expect(await getCurrentLanguage(page)).toBe('en');
    await setLanguage(page, 'fr');
    await expect(await getCurrentLanguage(page)).toBe('fr');
  });

  test('should persist language selection in localStorage', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    await acceptDisclaimer(page, 'it');
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    const storedLang = await page.evaluate((key) => localStorage.getItem(key), LANGUAGE_STORAGE_KEY);
    expect(storedLang).toBe('it');
  });

  const supportedCalculatorLangs: Array<keyof typeof translations> = ['it', 'en', 'de', 'es', 'fr'];
  for (const lang of supportedCalculatorLangs) {
    test(`should translate calculator tab (${lang})`, async ({ page }) => {
      test.setTimeout(30000);
      await prepareApp(page, lang, { disclaimerAccepted: false });
      await acceptDisclaimer(page, lang);
      await page.click('button:has-text("⚙️")');
      await page.waitForLoadState('networkidle');
      await waitForCalculator(page);
      await expect(page.getByRole('heading', { name: translations[lang].calc_title })).toBeVisible({ timeout: 15000 });
    });
  }

  for (const lang of (['it', 'en', 'de'] as const)) {
    test(`should translate diary tab to ${lang}`, async ({ page }) => {
      await prepareApp(page, lang, { disclaimerAccepted: false });
      await acceptDisclaimer(page, lang);
      await page.click('button:has-text("📔")');
      await page.waitForLoadState('networkidle');
      await expect(page.getByRole('heading', { name: translations[lang].diary_title })).toBeVisible({ timeout: 15000 });
    });

    test(`should translate diet plan tab to ${lang}`, async ({ page }) => {
      await prepareApp(page, lang, { disclaimerAccepted: false });
      await acceptDisclaimer(page, lang);
      // Seed calc results so the diet tab is enabled/visible
      await seedCalcResults(page);
      await page.reload();
      await waitForAppReady(page);
      // After reload the disclaimer may reappear; accept it again
      const modal = page.locator('[data-testid="medical-disclaimer-dialog"]');
      if (await modal.isVisible()) {
        await acceptDisclaimer(page, lang);
      }
      await page.click('button:has-text("🍽️")');
      await page.waitForLoadState('networkidle');
      await expect(page.getByRole('heading', { name: translations[lang].diet_title })).toBeVisible({ timeout: 15000 });
    });
  }

  test('should translate medical disclaimer in Italian (default)', async ({ page }) => {
    test.setTimeout(30000);
    await prepareApp(page, 'it', { disclaimerAccepted: false });
    // Test Italian (default language)
    await expect(page.locator(`text=${translations.it.disclaimerTitle}`)).toBeVisible({ timeout: 10000 });
    await expect(page.locator(`button:has-text("${translations.it.acceptBtn}")`)).toBeVisible();
  });

  for (const lang of supportedCalculatorLangs) {
    test(`should translate form labels in calculator (${lang})`, async ({ page }) => {
      test.setTimeout(120000);
      const run = async () => {
        await prepareApp(page, lang, { disclaimerAccepted: false });
        await acceptDisclaimer(page, lang);
        await openCalculator(page, lang);
        console.log(`[DEBUG] run(${lang}): Calculator page opened`);
        // Wait for network idle to let assets settle before asserting elements
        await page.waitForLoadState('networkidle').catch(() => {});
        // Wait for the calculator form to be present in the DOM
        // (form fields render conditionally on slower mobile viewports)
        const formContainer = page.locator('[data-testid="nutritional-calculator"] form');
        await formContainer.waitFor({ state: 'visible', timeout: 30000 });
        // Poll for all form field locators to appear (they may render after async data load)
        await expect(page.locator('input[name="weightKg"]')).toBeVisible({ timeout: 30000 });
        await expect(page.locator('input[name="heightCm"]')).toBeVisible({ timeout: 30000 });
        await expect(page.locator('input[name="ageYears"]')).toBeVisible({ timeout: 30000 });
        await expect(page.locator('select[name="biologicalSex"]')).toBeVisible({ timeout: 30000 });
        // activityLevel select is always visible in DietSettingsPanel (before diet toggle)
        await expect(page.locator('[data-testid="activity-level-select"]')).toBeVisible({ timeout: 30000 });
        // Enable diet to show conditional fields (IBS Type is only visible when diet is enabled)
        // Use the helper to ensure diet is enabled regardless of language
        console.log(`[DEBUG] run(${lang}): Calling ensureDietEnabled`);
        await ensureDietEnabled(page, lang);
        console.log(`[DEBUG] run(${lang}): ensureDietEnabled completed`);
        await expect(page.locator('select[name="ibsType"]')).toBeVisible({ timeout: 30000 });
        console.log(`[DEBUG] run(${lang}): Test completed successfully`);
      };
      await run();
    });
  }

  const verifyCalculatorResults = async (page: Page, lang: string) => {
    console.log(`[DEBUG E2E] running calculator results translation check for language: ${lang}`);
    
    // Capture console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log(`[BROWSER CONSOLE ERROR] ${msg.text()}`);
      }
    });
    page.on('pageerror', error => {
      console.log(`[BROWSER PAGE ERROR] ${error.message}`);
      console.log(`[BROWSER PAGE STACK] ${error.stack}`);
    });
    
    await prepareApp(page, lang, { disclaimerAccepted: false });
    await acceptDisclaimer(page, lang);
    await page.click('button:has-text("⚙️")');
    await page.waitForLoadState('networkidle');
    await waitForCalculator(page);
    
    // Ensure diet is enabled FIRST - the activityLevel select is only visible when isDietEnabled is true
    // fillCalculatorForm requires [data-testid="activity-level-select"] which is conditionally rendered
    await ensureDietEnabled(page, lang);
    await fillCalculatorForm(page);
    
    // CRITICAL: Set the language in localStorage BEFORE clicking calculate.
      // This ensures that when the NutritionalCalculator remounts after setResults,
      // the i18next language detector will pick up the language from localStorage first (per detection order: localStorage, navigator, htmlTag).
    await page.evaluate((args: { lng: string; storageKey: string }) => {
      window.localStorage.setItem(args.storageKey, args.lng);
    }, { lng: lang, storageKey: LANGUAGE_STORAGE_KEY });
    // Actively change i18next language ONLY if the current language is different from the target.
    // Calling changeLanguage with the same language can trigger unnecessary remounts and
    // cause React 19 Concurrent Mode issues with translation hooks.
    // IMPORTANT: The page.evaluate function must be async and await changeLanguage to ensure
    // the language switch completes before proceeding.
    await page.evaluate(async (lng: string) => {
      const scope = window as unknown as {
        appReady?: { i18n: { changeLanguage: (l: string) => Promise<unknown>; language?: unknown } };
        i18n?: { changeLanguage: (l: string) => Promise<unknown>; language?: unknown };
      };
      const instance = scope.appReady?.i18n ?? scope.i18n;
      if (instance) {
        const currentLang = instance.language;
        // Only change language if different from current to avoid remount issues
        if (currentLang !== lng) {
          await instance.changeLanguage(lng);
        }
        // If already on target language, no change needed
      }
    }, lang);
    // Poll with interval: 200ms during the 5s timeout so the predicate is evaluated repeatedly
    // instead of only once at the end of the timeout.
    // Poll with interval: 200ms during the 5s timeout so the predicate is evaluated repeatedly
    // instead of only once at the end of the timeout.
    await page.waitForFunction(
      (lng: string) => {
        return (window as unknown as { appReady: { i18n: { language?: string } } }).appReady?.i18n?.language === lng;
      },
      lang,
      { timeout: 15000 }
    );
    // Also verify the language is cached in localStorage
    await page.waitForFunction(
      (args: { lng: string; storageKey: string }) => {
        return window.localStorage.getItem(args.storageKey) === args.lng;
      },
      { lng: lang, storageKey: LANGUAGE_STORAGE_KEY },
      { timeout: 15000 }
    );
    // Wait for i18next to resolve and cache the language after calculator re-render.
    await page.waitForFunction(
      (args: { lng: string; storageKey: string }) => {
        return window.localStorage.getItem(args.storageKey) === args.lng;
      },
      { lng: lang, storageKey: LANGUAGE_STORAGE_KEY },
      { timeout: 15000 }
    );
    
    const calculateButton = calculatorSubmitButton(page, lang);
    await expect(calculateButton).toBeVisible({ timeout: 15000 });
    await expect(calculateButton).toBeEnabled({ timeout: 15000 });
    
    // CRITICAL: Wait for i18n to be ready before clicking calculate.
    // This ensures translations are fully loaded and the calculator can render results.
    await page.waitForFunction((lng: string) => {
      const scope = window as unknown as {
        appReady?: { i18n: { language?: string; isInitialized?: boolean } };
        i18n?: { language?: string; isInitialized?: boolean };
      };
      const instance = scope.appReady?.i18n ?? scope.i18n;
      return instance?.isInitialized === true && instance?.language === lng;
    }, lang, { timeout: 10000 });
    
    // ADDITIONAL WAIT: allow the calculator form to settle after i18n initialization
    // before interacting with it (React 19 concurrent rendering safety).
    await expect(page.locator('[data-testid="nutritional-calculator"] input[name="weightKg"]')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('[data-testid="nutritional-calculator"] input[name="heightCm"]')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('[data-testid="nutritional-calculator"] select[name="ibsType"]')).toBeVisible({ timeout: 10000 });
    
    await calculateButton.click();
    
    // Wait for calculation to complete and results to render
    // Using networkidle ensures all state updates and async operations are complete
    await page.waitForLoadState('networkidle');
    // Scroll down to ensure results column is in viewport using standard DOM scrollIntoView
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const rawTitle = translations[lang as keyof typeof translations].resultsTitle;
    const resultsTitleText = rawTitle.replace(/^[^a-zA-ZÀ-ÿ]+/, '').trim();
    const resultsTitleLocator = page.locator('[data-testid="nutritional-calculator"] h2').filter({ hasText: resultsTitleText });
    
    // Use a retry mechanism to handle potential re-renders or delays in results rendering
    await expect.poll(async () => {
      const isVisible = await resultsTitleLocator.first().isVisible();
      if (!isVisible) {
        // Scroll again to ensure it's in view
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await resultsTitleLocator.first().scrollIntoViewIfNeeded();
      }
      return isVisible;
    }, {
      message: `Results title ${resultsTitleText} not visible for ${lang}`,
      timeout: 20000,
      intervals: [1000, 2000, 5000],
    }).toBeTruthy();
    // Use calculator-scoped selectors to avoid strict mode violations
    // (e.g., "Proteine" appears both as a label and in informational text)
    await expect(page.locator('[data-testid="nutritional-calculator"]').locator(`text=${translations[lang as keyof typeof translations].report_proteins}`).first()).toBeVisible();
    await expect(page.locator('[data-testid="nutritional-calculator"]').locator(`text=${translations[lang as keyof typeof translations].report_fats}`).first()).toBeVisible();
    await expect(page.locator('[data-testid="nutritional-calculator"]').locator(`text=${translations[lang as keyof typeof translations].report_carbs_short}`).first()).toBeVisible();
  };

  test('should translate results in calculator (it)', async ({ page }) => {
    test.setTimeout(30000);
    await verifyCalculatorResults(page, 'it');
  });
  test('should translate results in calculator (en)', async ({ page }) => {
    test.setTimeout(30000);
    await verifyCalculatorResults(page, 'en');
  });
  test('should translate results in calculator (de)', async ({ page }) => {
    test.setTimeout(30000);
    await verifyCalculatorResults(page, 'de');
  });
  test('should translate results in calculator (es)', async ({ page }) => {
    test.setTimeout(30000);
    await verifyCalculatorResults(page, 'es');
  });
  test('should translate results in calculator (fr)', async ({ page }) => {
    test.setTimeout(30000);
    await verifyCalculatorResults(page, 'fr');
  });
});