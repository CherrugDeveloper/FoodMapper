/**
 * Costanti per la Developer Card
 * Centralizza tutte le configurazioni relative alla sezione sviluppatore
 */

// Tipi per la configurazione
export interface RepoConfig {
  owner: string;
  name: string;
  url: string;
  issuesUrl: string;
  discussionsUrl: string;
}

export interface PayPalConfig {
  buttonId: string;
  clientId: string;
  scriptUrl: string;
}

export interface ContactConfig {
  email: string;
  mailtoUrl: string;
}

export interface DonationsConfig {
  kofi: string;
  bmc: string;
}

export interface DeveloperConfig {
  repo: RepoConfig;
  paypal: PayPalConfig;
  contact: ContactConfig;
  donations: DonationsConfig;
}

/**
 * Crea la configurazione repository
 */
function createRepoConfig(): RepoConfig {
  const owner = 'CherrugDeveloper';
  const name = 'FoodMapper';
  const url = `https://github.com/${owner}/${name}`;
  return {
    owner,
    name,
    url,
    issuesUrl: `${url}/issues`,
    discussionsUrl: `${url}/discussions`,
  };
}

/**
 * Crea la configurazione PayPal
 * Legge le variabili d'ambiente (solo in ambiente Vite) o usa fallback
 */
function createPayPalConfig(): PayPalConfig {
  // In Vite, import.meta.env è disponibile. In test, usiamo fallback.
  // Usiamo typeof per evitare errori di tipo in test
  let clientId = '';
  let buttonId = 'SANC9MUHSXD9N';

  try {
    // @ts-ignore - import.meta.env potrebbe non esistere in test
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      // @ts-ignore
      clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID ?? '';
      // @ts-ignore
      buttonId = import.meta.env.VITE_PAYPAL_BUTTON_ID ?? buttonId;
    }
  } catch {
    // Ignora errori in ambienti non-Vite
  }

  const scriptUrl = clientId
    ? `https://www.paypal.com/sdk/js?client-id=${clientId}&components=hosted-buttons&disable-funding=venmo&currency=EUR`
    : '';

  if (!clientId) {
    console.warn('[DeveloperCard] VITE_PAYPAL_CLIENT_ID non configurato, PayPal disabilitato');
  }

  return { buttonId, clientId, scriptUrl };
}

/**
 * Crea la configurazione contatti
 */
function createContactConfig(): ContactConfig {
  const email = 'foodmappersupport@gmail.com';
  return { email, mailtoUrl: `mailto:${email}` };
}

/**
 * Crea la configurazione donazioni
 */
function createDonationsConfig(): DonationsConfig {
  return {
    kofi: 'https://ko-fi.com/foodmapper',
    bmc: 'https://www.buymeacoffee.com/foodmappero',
  };
}

/**
 * Configurazione esportata (lazy initialization)
 */
let _config: DeveloperConfig | null = null;

export function getDeveloperConfig(): DeveloperConfig {
  if (!_config) {
    _config = {
      repo: createRepoConfig(),
      paypal: createPayPalConfig(),
      contact: createContactConfig(),
      donations: createDonationsConfig(),
    };
  }
  return _config;
}

/**
 * Permette di resettare la configurazione (utile per i test)
 */
export function resetDeveloperConfig(): void {
  _config = null;
}

/**
 * Permette di sovrascrivere la configurazione (utile per i test)
 */
export function setDeveloperConfig(config: Partial<DeveloperConfig>): void {
  _config = {
    ...getDeveloperConfig(),
    ...config,
  };
}

// Esporta la configurazione di default (per backward compatibility)
export const DEVELOPER_CONFIG = getDeveloperConfig();