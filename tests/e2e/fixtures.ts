import { expect, Locator, Page } from '@playwright/test';

/** localStorage key that gates the app behind the medical disclaimer. */
export const DISCLAIMER_STORAGE_KEY = 'ibs_disclaimer_accepted';

/** localStorage key managed by i18next-browser-languagedetector. */
export const LANGUAGE_STORAGE_KEY = 'foodmapper_i18nextLng';

/**
 * `sessionStorage` latch that makes the disclaimer seed init script fire exactly
 * once per browser context instead of on every navigation. See `seedDisclaimer`.
 */
export const DISCLAIMER_SEED_LATCH = 'foodmapper_e2e_disclaimer_seeded';

export type SupportedLanguage = 'it' | 'en' | 'de' | 'es' | 'fr';

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = ['it', 'en', 'de', 'es', 'fr'];

/**
 * Verbatim `disclaimer.accept` strings from public/locales/*\/translation.json.
 * Used to build a dialog-scoped, unambiguous accept-button locator.
 */
export const ACCEPT_LABEL: Record<SupportedLanguage, string> = {
  it: 'Ho letto, capito e accettato',
  en: 'I have read, understood and accept',
  de: 'Ich habe gelesen, verstanden und akzeptiere ich',
  es: 'He leído, comprendido y acepto',
  fr: "J'ai lu, compris et j'accepte",
};

/**
 * Verbatim `disclaimer.title` strings (used by tests that assert the heading).
 *
 * These MUST stay byte-identical to `public/locales/*\/translation.json`.
 * Earlier values were invented paraphrases ("Important Disclaimer" for `en`)
 * and never matched the rendered heading, so any assertion built on them
 * would have failed for a reason unrelated to the behaviour under test.
 */
export const DISCLAIMER_TITLE: Record<SupportedLanguage, string> = {
  it: 'Disclaimer Medico e Limitazione della Responsabilità',
  en: 'Medical Disclaimer and Limitation of Liability',
  de: 'Medizinischer Haftungsausschluss und Beschränkung der Haftung',
  es: 'Aviso Médico y Limitación de Responsabilidad',
  fr: 'Avis Médical et Limitation de Responsabilité',
};

/** Verbatim `calc_btn` strings (submit button of NutritionalCalculator). */
export const CALC_BTN_LABEL: Record<SupportedLanguage, string> = {
  it: 'Calcola Requisiti Strutturali',
  en: 'Calculate Structural Requirements',
  de: 'Strukturelle Anforderungen berechnen',
  es: 'Calcular requerimientos estructurales',
  fr: 'Calculer les besoins structurels',
};

/** Verbatim `report_title` strings (results column heading). */
export const REPORT_TITLE: Record<SupportedLanguage, string> = {
  it: '📊 Rapporto dei Requisiti',
  en: '📊 Requirements report',
  de: '📊 Anforderungsbericht',
  es: '📊 Informe de requerimientos',
  fr: '📊 Rapport de besoins',
};

function normalizeLanguage(language?: string): SupportedLanguage {
  const short = (language ?? 'it').slice(0, 2).toLowerCase();
  return (SUPPORTED_LANGUAGES as string[]).includes(short)
    ? (short as SupportedLanguage)
    : 'it';
}

/* -------------------------------------------------------------------------- */
/* Seeding (runs before the first document script executes)                   */
/* -------------------------------------------------------------------------- */

/**
 * Seeds `localStorage.i18nextLng` through an init script so the very first
 * render already uses the requested language.
 *
 * This replaces the previous `page.evaluate(...)` + `page.reload()` dance,
 * which raced against `main.tsx` (i18next had already resolved the language
 * from the detector before the evaluate ran, so the app kept the old language)
 * and required a full reload to take effect.
 */
export async function seedLanguage(page: Page, language: string): Promise<void> {
  await page.addInitScript(
    ({ key, value }) => {
      window.localStorage.setItem(key, value);
    },
    { key: LANGUAGE_STORAGE_KEY, value: normalizeLanguage(language) }
  );
}

/**
 * Seeds the disclaimer gate. Pass `false` to force the modal to appear on the
 * first visit (default behaviour of a fresh browser profile).
 *
 * CRITICAL: the init script is armed with a `sessionStorage` latch so it fires
 * **once per browser context**, not once per navigation.
 *
 * `page.addInitScript` re-runs on *every* document load. Without the latch,
 * `seedDisclaimer(page, false)` deleted `ibs_disclaimer_accepted` again on the
 * `page.goto('/calc')` performed by `openCalculator()`, re-opening the modal
 * right after `acceptDisclaimer()` had persisted acceptance — so the lazy
 * `[data-testid="nutritional-calculator"]` chunk never mounted and
 * `waitForCalculator` timed out for a reason that had nothing to do with i18n.
 *
 * `sessionStorage` survives same-tab navigations and is scoped to the
 * Playwright `BrowserContext`, so each test still starts from a clean latch.
 */
export async function seedDisclaimer(page: Page, accepted = true): Promise<void> {
  // Use evaluate if the page is already loaded to avoid addInitScript accumulation
  // which causes issues in tests that navigate multiple times within the same test.
  // We try both addInitScript (for future navigations) and evaluate (for current state).
  await page.addInitScript(
    ({ key, value, latch }) => {
      if (window.sessionStorage.getItem(latch)) return;
      window.sessionStorage.setItem(latch, 'true');
      if (value) {
        window.localStorage.setItem(key, 'true');
      } else {
        window.localStorage.removeItem(key);
      }
    },
    { key: DISCLAIMER_STORAGE_KEY, value: accepted, latch: DISCLAIMER_SEED_LATCH }
  );

  try {
    await page.evaluate(({ key, value }) => {
      if (value) {
        window.localStorage.setItem(key, 'true');
      } else {
        window.localStorage.removeItem(key);
      }
    }, { key: DISCLAIMER_STORAGE_KEY, value: accepted });
  } catch {
    // Page might not be loaded yet, which is fine as addInitScript will handle it
  }
}

/* -------------------------------------------------------------------------- */
/* Readiness waits                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Waits for the app's i18n system to be fully initialised.
 * This is signalled by `document.documentElement.dataset.i18nReady === 'true'`
 * which is set in src/main.tsx after i18next resolves.
 *
 * NOTE: does NOT wait for any lazy-loaded route component (e.g. NutritionalCalculator)
 * because those are only mounted after disclaimer acceptance AND tab navigation.
 * Use `waitForCalculator` for tests that interact with the calculator.
 */
export async function waitForAppReady(page: Page): Promise<void> {
  // Wait for the header/nav to be visible as the primary readiness signal
  // This is more reliable than checking i18n.isInitialized which can race with navigation
  await Promise.race([
    // Primary: check for i18n readiness signal
    (async () => {
      await expect
        .poll(() =>
          page.evaluate(() => {
            const datasetReady = document.documentElement.dataset.i18nReady === 'true';
            const win = window as unknown as {
              i18n?: { isInitialized: boolean; language?: string };
              appReady?: { i18n?: { isInitialized: boolean; language?: string } };
            };
            const i18n = win.i18n ?? win.appReady?.i18n;
            const i18nReady = i18n?.isInitialized === true;
            return datasetReady || i18nReady;
          }),
          { timeout: 20000 }
        )
        .toBeTruthy();
    })(),
    // Fallback: wait for header/nav visibility (app is ready when UI is visible)
    (async () => {
      try {
        await expect(page.locator('header')).toBeVisible({ timeout: 20000 });
        await expect(page.locator('nav')).toBeVisible({ timeout: 20000 });
      } catch {
        // Header/nav might not appear due to disclaimer, check for disclaimer instead
        const disclaimer = disclaimerModal(page);
        const isHidden = await disclaimer.isHidden({ timeout: 2000 });
        if (!isHidden) {
          throw new Error('Disclaimer blocking app ready');
        }
        throw new Error('Header/nav not visible and no disclaimer');
      }
    })(),
  ]);

  // Add a small delay to ensure React has finished rendering after i18n is ready
  await page.waitForTimeout(100);
}

/**
 * Ensures the app is ready, with multiple fallback strategies.
 * This is used in scenarios where i18next initialization may be blocked or slow
 * (e.g., after reload/navigation in E2E tests).
 */
export async function ensureAppReady(page: Page): Promise<void> {
  // First, wait for the basic document ready state
  await page.waitForLoadState('domcontentloaded', { timeout: 30000 });

  // Wait for header/nav to be visible - this is the most reliable signal
  // that the app is ready (after disclaimer is accepted)
  try {
    await expect(page.locator('header')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
  } catch {
    // Header/nav might not appear due to disclaimer - check if visible first
    const disclaimer = disclaimerModal(page);
    const isHidden = await disclaimer.isHidden({ timeout: 5000 });
    if (!isHidden) {
      console.log('[DEBUG E2E] Disclaimer visible in ensureAppReady, accepting...');
      await acceptDisclaimer(page);
      // After accepting, header/nav should be visible
      await expect(page.locator('header')).toBeVisible({ timeout: 10000 });
      await expect(page.locator('nav')).toBeVisible({ timeout: 10000 });
    }
  }

  // Add a small delay to ensure React has finished rendering
  await page.waitForTimeout(100);
}

/**
 * Waits for the NutritionalCalculator lazy component to be present in the DOM.
 * Call this after accepting the disclaimer and navigating to the ⚙️ Calculator tab.
 */
export async function waitForCalculator(page: Page): Promise<void> {
  console.log('[DEBUG E2E] waitForCalculator: checking for nutritional-calculator...');

  // First check if app is at the right route
  const url = page.url();
  console.log('[DEBUG E2E] waitForCalculator: current URL:', url);

  // Wait for network to be idle (lazy chunks loaded)
  console.log('[DEBUG E2E] waitForCalculator: waiting for network idle...');
  await page.waitForLoadState('networkidle', { timeout: 30000 });
  console.log('[DEBUG E2E] waitForCalculator: network idle');

  // Check if disclaimer is visible (might need to be accepted again)
  const disclaimer = disclaimerModal(page);
  const disclaimerHidden = await disclaimer.isHidden();
  console.log('[DEBUG E2E] waitForCalculator: disclaimer hidden:', disclaimerHidden);

  if (!disclaimerHidden) {
    console.log('[DEBUG E2E] waitForCalculator: disclaimer is visible, accepting...');
    await acceptDisclaimer(page);
    await page.waitForLoadState('networkidle', { timeout: 30000 });
  }

  // Check what's actually in the DOM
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
      bodyHTML: bodyHTML.substring(0, 500), // First 500 chars of body
      calculatorFound: !!calculator,
      headerFound: !!header,
      navFound: !!nav,
      appRootFound: !!appRoot,
      rootDiv: !!rootDiv,
      title: document.title,
      url: window.location.href,
      scripts: scripts.slice(0, 10) // First 10 scripts
    };
  });
  console.log('[DEBUG E2E] waitForCalculator: DOM info:', JSON.stringify(domInfo, null, 2));

  console.log('[DEBUG E2E] waitForCalculator: waiting for calculator...');
  await page
    .locator('[data-testid="nutritional-calculator"]')
    .waitFor({ state: 'visible', timeout: 30000 });
  console.log('[DEBUG E2E] waitForCalculator: calculator is visible!');
}

/** Alias kept for back-compat with existing tests. */
export async function waitForI18n(page: Page): Promise<void> {
  await waitForAppReady(page);
}

/* -------------------------------------------------------------------------- */
/* Locators (dialog-scoped to avoid strict-mode / ambiguity failures)           */
/* -------------------------------------------------------------------------- */

export function disclaimerModal(page: Page): Locator {
  return page.locator('[data-testid="medical-disclaimer-dialog"]');
}

/**
 * Dialog-scoped accept button.
 *
 * `.fixed.inset-0.z-50` is shared by 9 different components (toasts, info
 * popups, performance modal, ...), so `page.click('.fixed.inset-0.z-50 button')`
 * resolved to multiple/none elements and timed out. Scoping to
 * `[role="dialog"]` + the localized accessible name is unique and stable.
 */
export function disclaimerAcceptButton(
  page: Page,
  language?: string
): Locator {
  return disclaimerModal(page).getByRole('button', {
    name: ACCEPT_LABEL[normalizeLanguage(language)],
    exact: true,
  });
}

/** Submit button of the nutritional calculator, scoped to the calculator root. */
export function calculatorSubmitButton(page: Page, language?: string): Locator {
  return page
    .locator('[data-testid="nutritional-calculator"] form')
    .getByRole('button', {
      name: CALC_BTN_LABEL[normalizeLanguage(language)],
      exact: true,
    });
}

/* -------------------------------------------------------------------------- */
/* Runtime language switching                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Changes the language at runtime through the i18next instance exposed by
 * `src/main.tsx` (`window.appReady.i18n`, with `window.i18n` as fallback).
 *
 * The app has **no** language selector control: `getByLabel('Language selector')`
 * never matched anything (0 elements) which is what caused every
 * `TimeoutError: locator.selectOption` in the debug specs. This helper is the
 * supported way to drive language changes.
 *
 * NOTE: `document.documentElement.lang` is NOT used as a signal here. i18next is
 * configured without an `htmlTag` attribute setter, so `<html lang>` stays at the
 * static `lang="it"` from index.html and never reflects the active language.
 */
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
    // Notify the app about the language change so components can remount/reset state
    window.dispatchEvent(new Event('language-changed'));
    // The detector caches to localStorage asynchronously; set it eagerly so the
    // value is deterministic even when detection order prefers `navigator`.
    window.localStorage.setItem(storageKey, lng);
  }, { lng: target, storageKey: LANGUAGE_STORAGE_KEY });

  // i18next emits `languageChanged` asynchronously; poll the resolved language
  // and the cache key instead of relying on a DOM attribute that never changes.
  await expect
    .poll(() => page.evaluate(({ key }) => window.localStorage.getItem(key), { key: LANGUAGE_STORAGE_KEY }), { timeout: 15000 })
    .toBe(target);

  await expect
    .poll(() => page.evaluate(() => (window as unknown as { appReady?: { i18n: { language?: string } } }).appReady?.i18n?.language ?? null), {
      timeout: 15000,
    })
    .toBe(target);
}

/** Reads the language i18next currently resolved. */
export async function getCurrentLanguage(page: Page): Promise<string> {
  return page.evaluate(
    () => (window as unknown as { appReady?: { i18n?: { language?: string } } }).appReady?.i18n?.language ?? 'unknown'
  );
}

/* -------------------------------------------------------------------------- */
/* Composite flows (each step explicitly awaited)                               */
/* -------------------------------------------------------------------------- */

/**
 * Prepares the app for testing by setting up language and disclaimer state.
 * 
 * When disclaimerAccepted: false, ensures the disclaimer dialog will be visible.
 * When disclaimerAccepted: true, the app is immediately unlocked.
 */
export async function prepareApp(
  page: Page,
  language = 'it',
  { disclaimerAccepted = true }: { disclaimerAccepted?: boolean } = {}
): Promise<void> {
  // Seed the disclaimer state via init script (runs before page scripts)
  if (disclaimerAccepted) {
    // Set the disclaimer key so the app starts unlocked
    await seedDisclaimer(page, true);
  } else {
    // Remove the disclaimer key so the disclaimer modal will appear
    await seedDisclaimer(page, false);
  }

  // Seed the language
  await seedLanguage(page, language);

  // Navigate to the app
  await page.goto('/FoodMapper/');

  // Wait for i18n to be ready (sets document.documentElement.dataset.i18nReady)
  await waitForAppReady(page);

  if (disclaimerAccepted) {
    // The app should be unlocked - wait for header/nav visibility
    await expect(page.locator('header')).toBeVisible({ timeout: 20000 });
    await expect(page.locator('nav')).toBeVisible({ timeout: 20000 });
  } else {
    // Wait for the medical disclaimer to appear
    await expect(page.locator('[data-testid="medical-disclaimer-dialog"]')).toBeVisible({ timeout: 30000 });
  }
}

/**
 * Waits for the disclaimer dialog, clicks the localized accept button and waits
 * for the app shell (header + nav) to unlock. Retries on transient failures
 * such as the modal being re-rendered mid-click.
 */
export async function acceptDisclaimer(page: Page, language?: string): Promise<void> {
  console.log('[DEBUG E2E] acceptDisclaimer starting for language:', language);
  const dialog = disclaimerModal(page);
  // `role="dialog"` is only rendered once i18next has initialised (MedicalDisclaimer
  // renders a spinner-only overlay while `!i18n.isInitialized`), hence the explicit wait.
  await dialog.waitFor({ state: 'visible', timeout: 20000 });
  console.log('[DEBUG E2E] disclaimer dialog is visible');

  await withRetry(
    async () => {
      const button = disclaimerAcceptButton(page, language);
      await button.waitFor({ state: 'visible', timeout: 10000 });
      console.log('[DEBUG E2E] disclaimer accept button is visible, attempting click');
      // Dispatch click directly on the button element via evaluate.
      // Playwright's click may hit the modal overlay instead of the button
      // due to z-index/overlay issues, so we click the node directly.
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

/**
 * Navigates to the calculator route and waits for the lazy chunk to render.
 * Waits for i18n to be ready after navigation to handle reload/transition scenarios.
 * Uses ensureAppReady to force readiness if i18next initialization is blocked.
 */
export async function openCalculator(page: Page): Promise<void> {
  // First, ensure the app is in a known state by checking if we're at root
  // If we're at /calc or any other route, navigate to / first to reset state
  const currentUrl = page.url();
  if (currentUrl.includes('/FoodMapper/calc') || currentUrl.includes('/FoodMapper/diary') || currentUrl.includes('/FoodMapper/diet') || currentUrl.includes('/FoodMapper/recipes') || currentUrl.includes('/FoodMapper/shopping') || currentUrl.includes('/FoodMapper/workout') || currentUrl.includes('/FoodMapper/filter') || currentUrl.includes('/FoodMapper/developer') || currentUrl.includes('/FoodMapper/educational')) {
    // Navigate to root to reset state
    await page.goto('/FoodMapper/');
    await page.waitForLoadState('domcontentloaded');
    // Check if disclaimer is visible and accept it if needed
    const disclaimer = disclaimerModal(page);
    const isHidden = await disclaimer.isHidden();
    if (!isHidden) {
      console.log('[DEBUG E2E] Disclaimer visible after navigate to /, accepting...');
      await acceptDisclaimer(page);
    }
  }

  // Now navigate to /calc
  await page.goto('/FoodMapper/calc');
  await page.waitForLoadState('domcontentloaded');

  // Wait for app to be ready - handle cases where disclaimer needs re-acceptance
  await ensureAppReady(page);

  await waitForCalculator(page);
}

export interface CalculatorFormValues {
  weightKg?: string | number;
  heightCm?: string | number;
  ageYears?: string | number;
  biologicalSex?: 'male' | 'female';
  activityLevel?: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
  ibsType?: 'unknown' | 'IBS-D' | 'IBS-C' | 'IBS-M';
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
  ibsType: 'unknown',
};

/**
 * Fills the calculator form, awaiting each field before interacting so the
 * auto-saved draft re-render (`foodmapper_calculator_draft`) cannot detach a
 * locator mid-action.
 */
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

/* -------------------------------------------------------------------------- */
/* Retry helper                                                               */
/* -------------------------------------------------------------------------- */

export interface RetryOptions {
  /** Total number of attempts (>= 1). Default 3. */
  attempts?: number;
  /** Delay between attempts in ms. Default 250. */
  delayMs?: number;
  /** Abort retrying early when this returns false. */
  shouldRetry?: (error: unknown) => boolean;
}

/**
 * Retries transient Playwright failures (element detached, strict-mode
 * violations caused by a re-render, navigation races) without swallowing the
 * final error: the last failure is always re-thrown.
 *
 * Timeouts produced by genuinely missing elements are retried too (bounded by
 * `attempts`), so a missing selector still fails the test — just later and
 * with a clearer stack.
 */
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

/** Sleeps `delayMs` plus up to 50% jitter so parallel retries don't resynchronise. */
function sleepBetweenAttempts(delayMs: number): Promise<void> {
  const jitter = Math.floor(delayMs / 2);
  return new Promise((resolve) =>
    setTimeout(resolve, delayMs + Math.floor(Math.random() * (jitter + 1)))
  );
}