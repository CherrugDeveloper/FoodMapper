import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import i18n from './i18n'
import { registerSW } from 'virtual:pwa-register'

// Timeout for fallback rendering (increased for E2E tests)
const FALLBACK_TIMEOUT_MS = 15000

function renderApp() {
  const root = createRoot(document.getElementById('root')!)
  root.render(<App />)
}

function renderLoading() {
  const root = createRoot(document.getElementById('root')!)
  root.render(<div>Loading…</div>)
}

let fallbackTimer: ReturnType<typeof setTimeout> | null = null
let rendered = false

function setI18nReady() {
  if (rendered) return
  clearTimeout(fallbackTimer!)
  fallbackTimer = null
  document.documentElement.dataset.i18nReady = 'true'
  renderApp()
  resolveAppReady?.()
  resolveAppReady = null
  rendered = true
}

let resolveAppReady: (() => void) | null = null
const appReady = new Promise<void>((resolve) => {
  resolveAppReady = resolve
})

function handleFailedLoading() {
  if (rendered) return
  // Even if the primary language failed, render the app anyway so the user
  // isn't stuck on a blank "Loading" screen. Fallback keys / fallbackLng
  // will prevent raw translation keys from showing.
  setI18nReady()
}

function startFallbackTimer() {
  if (fallbackTimer) return
  fallbackTimer = setTimeout(() => {
    if (!rendered) {
      console.warn('[i18n] fallback timeout reached, rendering app anyway')
      setI18nReady()
    }
  }, FALLBACK_TIMEOUT_MS)
}

// Register service worker using vite-plugin-pwa
registerSW({
  onNeedRefresh() {
    if (confirm('Nuova versione disponibile. Ricaricare?')) {
      window.location.reload()
    }
  },
  onOfflineReady() {
    console.info('[PWA] App pronta per uso offline')
  }
})

// Expose a typed runtime contract so E2E tests can wait for actual readiness
if (typeof window !== 'undefined') {
  window.appReady = { i18n, ready: appReady }
  window.i18n = i18n
}

/**
 * Helper function to wait for all preloaded language bundles to be loaded.
 * i18next may report isInitialized as true before all preload bundles are ready.
 * We need to wait for the languageResources to be populated for all supported languages.
 */
function waitForPreloadedLanguages(): Promise<void> {
  return new Promise((resolve) => {
    const supportedLngs = ['it', 'en', 'de', 'es', 'fr']
    
    const checkAllLoaded = () => {
      const allLoaded = supportedLngs.every(lng => 
        i18n.hasResourceBundle(lng, 'translation')
      )
      
      if (allLoaded) {
        resolve()
      } else {
        // Check again in 50ms
        setTimeout(checkAllLoaded, 50)
      }
    }
    
    checkAllLoaded()
  })
}

/**
 * Sets up i18n ready callback with proper waiting for preloaded languages.
 * This fixes the race condition where React renders before all language bundles are loaded.
 */
function setupI18nReady() {
  // Create a one-time callback that waits for preloaded languages
  let i18nInitialized = false
  
  const onReady = async () => {
    if (i18nInitialized) return
    i18nInitialized = true
    
    // Wait for all preloaded language bundles to be loaded
    // This ensures translations are available before React renders
    await waitForPreloadedLanguages()
    
    console.log('[i18n] All preloaded languages ready, rendering app')
    setI18nReady()
  }
  
  if (i18n.isInitialized) {
    onReady()
  } else {
    i18n.on('initialized', onReady)
  }
  i18n.on('failedLoading', handleFailedLoading)
}

// Show loading state and start fallback timer
renderLoading()
startFallbackTimer()
setupI18nReady()