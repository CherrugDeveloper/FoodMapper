import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';

/**
 * Safe translation hook that handles the case where `t` is undefined
 * during language transitions in React 19 + i18next.
 * 
 * When the app remounts after a language change, `useTranslation()` may
 * return `t` as undefined before translations are fully loaded.
 * This hook provides a fallback that returns the key itself when `t` is not ready.
 */
export function useSafeTranslation() {
  const { t, i18n } = useTranslation();
  
  // Create a safe translation function that handles undefined `t`
  // We use any to avoid the branded TFunction type issues
  const safeT = (key: string, options?: Record<string, unknown>) => {
    // Return the translation function if t is available
    if (t) {
      return t(key, options);
    }
    // Fallback when t is not ready
    return (options?.defaultValue as string | undefined) ?? key;
  };
  
  // Create a safe i18n object that handles undefined language
  // This prevents errors when i18n is not yet initialized in lazy-loaded components
  const safeI18n = {
    language: i18n?.language ?? 'en',
    // Pass through other useful i18n properties with safe defaults
    isInitialized: i18n?.isInitialized ?? false,
    options: i18n?.options ?? {},
  };
  
  return { t: safeT as TFunction, i18n: safeI18n as unknown as typeof i18n };
}

export default useSafeTranslation;