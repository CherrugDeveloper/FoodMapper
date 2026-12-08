import { expect, Locator, Page } from '@playwright/test';

export const DISCLAIMER_STORAGE_KEY = 'ibs_disclaimer_accepted';
export const LANGUAGE_STORAGE_KEY = 'foodmapper_i18nextLng';
export const DISCLAIMER_SEED_LATCH = 'foodmapper_e2e_disclaimer_seeded';

export type SupportedLanguage = 'it' | 'en' | 'de' | 'es' | 'fr';
export const SUPPORTED_LANGUAGES: SupportedLanguage[] = ['it', 'en', 'de', 'es', 'fr'];

export const ACCEPT_LABEL: Record<SupportedLanguage, string> = {
  it: 'Ho letto, capito e accettato',
  en: 'I have read, understood and accept',
  de: 'Ich habe gelesen, verstanden und akzeptiere ich',
  es: 'He leído, comprendido y acepto',
  fr: "J'ai lu, compris et j'accepte",
};

export const DISCLAIMER_TITLE: Record<SupportedLanguage, string> = {
  it: 'Disclaimer Medico e Limitazione della Responsabilità',
  en: 'Medical Disclaimer and Limitation of Liability',
  de: 'Medizinischer Haftungsausschluss und Beschränkung der Haftung',
  es: 'Aviso Medico y Limitación de Responsabilidad',
  fr: 'Avis Médical et Limitation de Responsabilité',
};

export const CALC_BTN_LABEL: Record<SupportedLanguage, string> = {
  it: 'Calcola Requisiti Strutturali',
  en: 'Calculate Structural Requirements',
  de: 'Strukturelle Anforderungen berechnen',
  es: 'Calcular requerimientos estructurales',
  fr: 'Calculer les besoins structurels',
};

export const REPORT_TITLE: Record<SupportedLanguage, string> = {
  it: 'Rapporto dei Requisiti',
  en: 'Requirements report',
  de: 'Anforderungsbericht',
  es: 'Informe de requerimientos',
  fr: 'Rapport de besoins',
};

function normalizeLanguage(language?: string): SupportedLanguage {
  const short = (language ?? 'it').slice(0, 2).toLowerCase();
  return (SUPPORTED_LANGUAGES as string[]).includes(short)
    ? (short as SupportedLanguage)
    : 'it';
}

// --------------------------------------------------------------------------
// Seeding (runs before the first document script executes)
// --------------------------------------------------------------------------

export async function seedLanguageAndDisclaimer(
  page: Page,
  language: string,
  disclaimerAccepted: boolean = true
): Promise<void> {
  const normalizedLang = normalizeLanguage(language);

  await page.addInitScript(
    ({ lng, disclaimerKey, disclaimerAccepted, latch }) => {
      window.sessionStorage.removeItem(latch);
      window.localStorage.setItem('foodmapper_i18nextLng', lng);
      if (disclaimerAccepted) {
        window.localStorage.setItem(disclaimerKey, 'true');
      } else {
        window.localStorage.removeItem(disclaimerKey);
      }
    },
    {
      lng: normalizedLang,
      disclaimerKey: DISCLAIMER_STORAGE_KEY,
      disclaimerAccepted,
      latch: DISCLAIMER_SEED_LATCH,
    }
  );
}

export async function seedLanguage(page: Page, language: string): Promise<void> {
  const normalizedLang = normalizeLanguage(language);
  await page.addInitScript(
    ({ key, value }) => {
      window.localStorage.setItem(key, value);
    },
    { key: LANGUAGE_STORAGE_KEY, value: normalizedLang }
  );
}

export async function seedDisclaimer(page: Page, accepted: boolean = true): Promise<void> {
  await page.addInitScript(
    ({ key, value, latch }) => {
      window.sessionStorage.removeItem(latch);
      if (value) {
        window.localStorage.setItem(key, 'true');
      } else {
        window.localStorage.removeItem(key);
      }
    },
    { key: DISCLAIMER_STORAGE_KEY, value: accepted, latch: DISCLAIMER_SEED_LATCH }
  );
}

// --------------------------------------------------------------------------
// Readiness waits
// --------------------------------------------------------------------------

export async function waitForAppReady(page: Page): Promise<void> {
  await page.evaluate(() => {
    return document.documentElement.dataset.i18nReady === 'true';
  });
  await page.waitForTimeout(100);
}

export async function ensureAppReady(page: Page): Promise<void> {
  await page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  try {
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
  } catch {
    const disclaimer = disclaimerModal(page);
    const isHidden = await disclaimer.isHidden({ timeout: 5000 });
    if (!isHidden) {
      console.log('[DEBUG E2E] Disclaimer visible in ensureAppReady, accepting...');
      await acceptDisclaimer(page);
      await expect(page.locator('header')).toBeVisible({ timeout: 10000 });
      await expect(page.locator('nav')).toBeVisible({ timeout: 10000 });
    }
  }
  await page.waitForTimeout(100);
}

export async function waitForCalculator(page: Page, language?: string): Promise<void> {
  console.log('[DEBUG E2E] waitForCalculator: checking for nutritional-calculator...');
  const url = page.url();
  console.log('[DEBUG E2E] waitForCalculator: current URL:', url);
  console.log('[DEBUG E2E] waitForCalculator: waiting for network idle...');
  await page.waitForLoadState('networkidle', { timeout: 30000 });
  console.log('[DEBUG E2E] waitForCalculator: network idle');

  const disclaimer = disclaimerModal(page);
  const disclaimerHidden = await disclaimer.isHidden();
  console.log('[DEBUG E2E] waitForCalculator: disclaimer hidden:', disclaimerHidden);

  if (!disclaimerHidden) {
    console.log('[DEBUG E2E] waitForCalculator: disclaimer is visible, accepting...');
    await acceptDisclaimer(page, language);
    await page.waitForLoadState('networkidle', { timeout: 30000 });
  }

  const domInfo = await page.evaluate(() => {
    const bodyHTML = document.body.innerHTML;
    const calculator = document.querySelector('[data-testid="nutritional-calculator"]');
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const appRoot = document.getElementById('root');
    const rootDiv = document.querySelector('#root');
    const scripts = Array.from(document.querySelectorAll('script')).map(s => s.src || 'inline');
    return {
      bodyLength: bodyHTML.length,
      bodyHTML: bodyHTML.substring(0, 500),
      calculatorFound: !!calculator,
      headerFound: !!header,
      navFound: !!nav,
      appRootFound: !!appRoot,
      rootDiv: !!rootDiv,
      title: document.title,
      url: window.location.href,
      scripts: scripts.slice(0, 10)
    };
  });
  console.log('[DEBUG E2E] waitForCalculator: DOM info:', JSON.stringify(domInfo, null, 2));

  console.log('[DEBUG E2E] waitForCalculator: waiting for calculator...');
  await page
    .locator('[data-testid="nutritional-calculator"]')
    .waitFor({ state: 'visible', timeout: 30000 });
  console.log('[DEBUG E2E] waitForCalculator: calculator is visible!');
}

export async function waitForI18n(page: Page): Promise<void> {
  await waitForAppReady(page);
}

// --------------------------------------------------------------------------
// Locators (dialog-scoped to avoid strict-mode / ambiguity failures)
// --------------------------------------------------------------------------

export function disclaimerModal(page: Page): Locator {
  return page.locator('[data-testid="medical-disclaimer-dialog"]');
}

export function disclaimerAcceptButton(
  page: Page,
  language?: string
): Locator {
  return disclaimerModal(page).getByRole('button', {
    name: ACCEPT_LABEL[normalizeLanguage(language)],
    exact: true,
  });
}

export function calculatorSubmitButton(page: Page, language?: string): Locator {
  return page
    .locator('[data-testid="nutritional-calculator"] form')
    .getByRole('button', {
      name: CALC_BTN_LABEL[normalizeLanguage(language)],
      exact: true,
    });
}

// --------------------------------------------------------------------------
// Diet enablement helpers
// --------------------------------------------------------------------------

/**
 * Translation labels for the diet enable toggle checkbox
 * Note: The translation keys workout_enable_diet only exist in Italian and English.
 * For German, Spanish, and French, the app falls back to displaying the key itself.
 */
const DIET_ENABLE_LABEL: Record<SupportedLanguage, string> = {
  it: 'Abilita piano di dieta',
  en: 'Enable diet plan',
  de: 'workout_enable_diet',
  es: 'workout_enable_diet',
  fr: 'workout_enable_diet',
};

/**
 * Ensures the diet is enabled by checking if the diet toggle checkbox is checked.
 * If not checked, clicks the checkbox to enable it.
 * This is needed because the calculate button is disabled when isDietEnabled is false.
 */
export async function ensureDietEnabled(page: Page, language?: string): Promise<void> {
  const lang = normalizeLanguage(language);
  const dietToggleCheckbox = page.getByRole('checkbox', {
    name: DIET_ENABLE_LABEL[lang],
    exact: true,
  });

  // Wait for the checkbox to be visible
  await dietToggleCheckbox.waitFor({ state: 'visible', timeout: 15000 });

  // Check if it's already checked
  const isChecked = await dietToggleCheckbox.isChecked();
  if (!isChecked) {
    console.log('[DEBUG E2E] Dieta non abilitata, attendo WorkoutSettingsPanel...');
    // Wait for WorkoutSettingsPanel to be present
    await page.waitForSelector('[data-testid="nutritional-calculator"]', { timeout: 15000 });
    // Click the checkbox to enable diet
    await dietToggleCheckbox.check({ timeout: 10000 });
    console.log('[DEBUG E2E] Dieta abilitata tramite click sul checkbox');
  } else {
    console.log('[DEBUG E2E] Dieta già abilitata');
  }
}

// --------------------------------------------------------------------------
// Runtime language switching
// --------------------------------------------------------------------------

export async function setLanguage(page: Page, language: string): Promise<void> {
  const target = normalizeLanguage(language);
  await waitForAppReady(page);

  await page.evaluate(async (args: { lng: string; storageKey: string }) => {
    const { lng, storageKey } = args;
    const scope = window as unknown as {
      appReady?: { i18n: { changeLanguage: (l: string) => Promise<unknown> } };
      i18n?: { changeLanguage: (l: string) => Promise<unknown> };
    };
    const instance = scope.appReady?.i18n ?? scope.i18n;
    if (!instance) throw new Error('i18next instance is not exposed on window');
    await instance.changeLanguage(lng);
    window.dispatchEvent(new Event('language-changed'));
    window.localStorage.setItem(storageKey, lng);
  }, { lng: target, storageKey: LANGUAGE_STORAGE_KEY });

  await expect
    .poll(() => page.evaluate(({ key }) => window.localStorage.getItem(key), { key: LANGUAGE_STORAGE_KEY }), { timeout: 15000 })
    .toBe(target);

  await expect
    .poll(() => page.evaluate(() => (window as unknown as { appReady?: { i18n: { language?: string } } }).appReady?.i18n?.language ?? null), {
      timeout: 15000,
    })
    .toBe(target);
}

export async function getCurrentLanguage(page: Page): Promise<string> {
  return page.evaluate(
    () => (window as unknown as { appReady?: { i18n?: { language?: string } } }).appReady?.i18n?.language ?? 'unknown'
  );
}

// --------------------------------------------------------------------------
// Composite flows (each step explicitly awaited)
// --------------------------------------------------------------------------

export async function prepareApp(
  page: Page,
  language = 'it',
  { disclaimerAccepted = true }: { disclaimerAccepted?: boolean } = {}
): Promise<void> {
  await seedLanguageAndDisclaimer(page, language, disclaimerAccepted);
  await page.goto('/FoodMapper/');
  await waitForAppReady(page);

  if (disclaimerAccepted) {
    await expect(page.locator('header')).toBeVisible({ timeout: 20000 });
    await expect(page.locator('nav')).toBeVisible({ timeout: 20000 });
  } else {
    await expect(page.locator('[data-testid="medical-disclaimer-dialog"]')).toBeVisible({ timeout: 30000 });
  }
}

export async function acceptDisclaimer(page: Page, language?: string): Promise<void> {
  console.log('[DEBUG E2E] acceptDisclaimer starting for language:', language);
  const dialog = disclaimerModal(page);
  await dialog.waitFor({ state: 'visible', timeout: 20000 });
  console.log('[DEBUG E2E] disclaimer dialog is visible');

  await withRetry(
    async () => {
      const button = disclaimerAcceptButton(page, language);
      await button.waitFor({ state: 'visible', timeout: 10000 });
      console.log('[DEBUG E2E] disclaimer accept button is visible, attempting click');
      const acceptLabel = ACCEPT_LABEL[normalizeLanguage(language)];
      await page.evaluate((label) => {
        const modal = document.querySelector('[data-testid="medical-disclaimer-dialog"]');
        if (!modal) throw new Error('Modal not found');
        const buttons = modal.querySelectorAll('button');
        for (const b of buttons) {
          if (b.textContent && b.textContent.trim() === label) {
            b.click();
            return;
          }
        }
        throw new Error('Accept button not found');
      }, acceptLabel);
      console.log('[DEBUG E2E] accept button clicked, waiting for header & nav');
      await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
      await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
      console.log('[DEBUG E2E] header and nav visible');
    },
    { attempts: 5, delayMs: 500 }
  );

  await expect(disclaimerModal(page)).toHaveCount(0, { timeout: 15000 });
  await expect
    .poll(async () => {
      try {
        return await page.evaluate((args) => window.localStorage.getItem(args.key), { key: DISCLAIMER_STORAGE_KEY });
      } catch {
        return null;
      }
    }, {
      timeout: 15000,
    })
    .toBe('true');
}

export async function openCalculator(page: Page, language?: string): Promise<void> {
  const currentUrl = page.url();
  if (currentUrl.includes('/FoodMapper/calc') || currentUrl.includes('/FoodMapper/diary') || currentUrl.includes('/FoodMapper/diet') || currentUrl.includes('/FoodMapper/recipes') || currentUrl.includes('/FoodMapper/shopping') || currentUrl.includes('/FoodMapper/workout') || currentUrl.includes('/FoodMapper/filter') || currentUrl.includes('/FoodMapper/developer') || currentUrl.includes('/FoodMapper/educational')) {
    await page.goto('/FoodMapper/');
    await page.waitForLoadState('domcontentloaded');
    const disclaimer = disclaimerModal(page);
    const isHidden = await disclaimer.isHidden();
    if (!isHidden) {
      console.log('[DEBUG E2E] Disclaimer visible after navigate to /, accepting...');
      await acceptDisclaimer(page, language);
    }
  }

  await page.goto('/FoodMapper/calc');
  await page.waitForLoadState('domcontentloaded');

  await ensureAppReady(page);
  await waitForCalculator(page, language);
}

export interface CalculatorFormValues {
  weightKg?: string | number;
  heightCm?: string | number;
  ageYears?: string | number;
  biologicalSex?: 'male' | 'female';
  activityLevel?: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
  ibsType?: 'none' | 'unknown' | 'IBS-D' | 'IBS-C' | 'IBS-M';
}

const DEFAULT_FORM_VALUES: Required<
  Pick<
    CalculatorFormValues,
    'weightKg' | 'heightCm' | 'ageYears' | 'biologicalSex' | 'activityLevel' | 'ibsType'
  >
> = {
  weightKg: '70',
  heightCm: '175',
  ageYears: '30',
  biologicalSex: 'male',
  activityLevel: 'moderately_active',
  ibsType: 'none',
};

export async function fillCalculatorForm(
  page: Page,
  values: CalculatorFormValues = {}
): Promise<void> {
  const data = { ...DEFAULT_FORM_VALUES, ...values };

  const weight = page.locator('input[name="weightKg"]');
  const height = page.locator('input[name="heightCm"]');
  const age = page.locator('input[name="ageYears"]');
  const sex = page.locator('select[name="biologicalSex"]');
  const activity = page.locator('[data-testid="activity-level-select"]');
  const ibs = page.locator('select[name="ibsType"]');

  await weight.waitFor({ state: 'visible', timeout: 20000 });
  await weight.fill(String(data.weightKg));
  await expect(weight).toHaveValue(String(data.weightKg));

  await height.fill(String(data.heightCm));
  await expect(height).toHaveValue(String(data.heightCm));

  await age.fill(String(data.ageYears));
  await expect(age).toHaveValue(String(data.ageYears));

  await sex.selectOption(data.biologicalSex);
  await expect(sex).toHaveValue(data.biologicalSex);

  await activity.selectOption(data.activityLevel);
  await expect(activity).toHaveValue(data.activityLevel);

  await ibs.selectOption(data.ibsType);
  await expect(ibs).toHaveValue(data.ibsType);
}

// --------------------------------------------------------------------------
// Retry helper
// --------------------------------------------------------------------------

export interface RetryOptions {
  attempts?: number;
  delayMs?: number;
  shouldRetry?: (error: unknown) => boolean;
}

export async function withRetry<T>(
  fn: () => Promise<T>,
  { attempts = 3, delayMs = 250, shouldRetry = () => true }: RetryOptions = {}
): Promise<T> {
  const total = Math.max(1, attempts);
  let lastError: unknown;

  for (let attempt = 1; attempt <= total; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt === total || !shouldRetry(error)) break;
      await sleepBetweenAttempts(delayMs);
    }
  }

  throw lastError;
}

function sleepBetweenAttempts(delayMs: number): Promise<void> {
  const jitter = Math.floor(delayMs / 2);
  return new Promise((resolve) =>
    setTimeout(resolve, delayMs + Math.floor(Math.random() * (jitter + 1)))
  );
}

// --------------------------------------------------------------------------
// Test utilities
// --------------------------------------------------------------------------

export async function clearAppState(page: Page): Promise<void> {
  await page.evaluate(() => {
    localStorage.removeItem('ibs_disclaimer_accepted');
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith('foodmapper_') || key === 'ibs_disclaimer_accepted')) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
  });
}

export async function resetTestState(page: Page): Promise<void> {
  await clearAppState(page);
  await page.evaluate(() => {
    sessionStorage.removeItem('foodmapper_e2e_disclaimer_seeded');
  });
}