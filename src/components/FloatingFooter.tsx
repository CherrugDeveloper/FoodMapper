import { useState, useCallback, useEffect, useRef } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import type { ReactNode } from 'react';
import { useAppContext } from '../context/useAppContext';
import Changelog from './Changelog';
import DeveloperCard from './DeveloperCard';

interface FooterSubmenuItemProps {
  icon: string;
  label: string;
  onClick: () => void;
  badge?: boolean;
  testId?: string;
}

function FooterSubmenuItem({ icon, label, onClick, badge, testId }: FooterSubmenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-between gap-1.5 px-4 py-3 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap w-full bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent) hover:text-white hover:border-(--accent)"
      data-testid={testId}
    >
      <div className="flex items-center gap-2">
        <span aria-hidden="true">{icon}</span>
        <span className="truncate max-w-30">{label}</span>
      </div>
      {badge && (
        <span
          className="w-2 h-2 bg-red-500 rounded-full"
          aria-label="Nuova versione disponibile"
        />
      )}
    </button>
  );
}

interface ModalProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
  testId?: string;
  showHeader?: boolean;
}

function Modal({ title, children, onClose, testId }: ModalProps) {
  if (!children) return null;
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 animate-fade-in"
      onClick={onClose}
      data-testid={testId}
    >
      <div 
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-(--bg) border border-(--border) rounded-2xl shadow-2xl p-4 sm:p-6 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-(--text-h)">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent)/10 transition-all cursor-pointer"
            aria-label="Chiudi"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

interface SettingsViewProps {
  onClose: () => void;
}

function SettingsView({ onClose }: SettingsViewProps) {
  const {
    isCalculatorEnabled,
    isDietEnabled, setDietEnabled,
    isWorkoutEnabled, setWorkoutEnabled,
    isMedicationEnabled, setMedicationEnabled,
    handleEnablementChange
  } = useAppContext();
  
  const [debugLog, setDebugLog] = useState<string[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');
  
  const toggleTab = useCallback((tab: string) => {
    const timestamp = new Date().toISOString();
    const currentState = tab === 'calculator' ? isCalculatorEnabled :
                         tab === 'diet' ? isDietEnabled :
                         tab === 'workout' ? isWorkoutEnabled : isMedicationEnabled;
    const newState = !currentState;
    const newEntry = `[${timestamp}] [Toggle] ${tab}: ${newState ? 'abilitato' : 'disabilitato'} (state prima: ${currentState})`;
    setDebugLog(prev => [...prev.slice(-20), newEntry]);
  }, [isCalculatorEnabled, isDietEnabled, isWorkoutEnabled, isMedicationEnabled]);
  
  const saveDebugLog = useCallback(() => {
    const header = `
=== FoodMapper Debug Log ===
Timestamp: ${new Date().toISOString()}
Version: ${import.meta.env.MODE}
Environment: ${import.meta.env.MODE === 'production' ? 'Production' : 'Development'}
User-Agent: ${typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A'}
Platform: ${typeof navigator !== 'undefined' ? navigator.platform : 'N/A'}
==============================

`;
    const logContent = header + debugLog.join('\n');
    navigator.clipboard.writeText(logContent).then(() => {
      alert('Log copiato negli appunti!');
    });
  }, [debugLog]);
  
  const clearDebugLog = useCallback(() => {
    setDebugLog([]);
  }, []);
  
  const handleThemeChange = useCallback((newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    const root = document.documentElement;
    if (newTheme === 'light') {
      root.classList.remove('dark');
      localStorage.setItem('foodmapper_theme', 'light');
    } else if (newTheme === 'dark') {
      root.classList.add('dark');
      localStorage.setItem('foodmapper_theme', 'dark');
    } else {
      localStorage.removeItem('foodmapper_theme');
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, []);

  // Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('foodmapper_theme') as 'light' | 'dark' | 'system' | null;
    if (savedTheme && typeof window !== 'undefined') {
      setTheme(savedTheme);
      handleThemeChange(savedTheme);
    }
  }, []);

  return (
    <div className="space-y-5 max-h-[70vh] overflow-y-auto">
      <h4 className="text-lg font-bold text-(--text-h) mb-3">⚙️ Impostazioni avanzate</h4>
      
      {/* Visibilità Tab */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <h5 className="text-sm font-semibold text-(--text-h) mb-3 flex items-center gap-2">
          <span>👁️</span> Visibilità Tab
        </h5>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
            <div>
              <span className="text-sm font-medium text-(--text-h) block">Calcolatore</span>
              <span className="text-xs text-(--text) opacity-70 block">{isCalculatorEnabled ? 'Abilitato' : 'Disabilitato'}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isCalculatorEnabled}
                onChange={() => { handleEnablementChange('calculator', !isCalculatorEnabled); toggleTab('calculator'); }}
                className="sr-only peer"
              />
              <div className={`w-11 h-6 rounded-full transition-colors ${isCalculatorEnabled ? 'bg-(--accent)' : 'bg-(--border)'} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}>
                <span className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isCalculatorEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </label>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
            <div>
              <span className="text-sm font-medium text-(--text-h) block">Dieta</span>
              <span className="text-xs text-(--text) opacity-70 block">{isDietEnabled ? 'Abilitata' : 'Disabilitata'}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isDietEnabled}
                onChange={() => { setDietEnabled(!isDietEnabled); toggleTab('diet'); }}
                className="sr-only peer"
              />
              <div className={`w-11 h-6 rounded-full transition-colors ${isDietEnabled ? 'bg-(--accent)' : 'bg-(--border)'} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}>
                <span className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isDietEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </label>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
            <div>
              <span className="text-sm font-medium text-(--text-h) block">Allenamento</span>
              <span className="text-xs text-(--text) opacity-70 block">{isWorkoutEnabled ? 'Abilitato' : 'Disabilitato'}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isWorkoutEnabled}
                onChange={() => { setWorkoutEnabled(!isWorkoutEnabled); toggleTab('workout'); }}
                className="sr-only peer"
              />
              <div className={`w-11 h-6 rounded-full transition-colors ${isWorkoutEnabled ? 'bg-(--accent)' : 'bg-(--border)'} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}>
                <span className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isWorkoutEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </label>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
            <div>
              <span className="text-sm font-medium text-(--text-h) block">Farmaci</span>
              <span className="text-xs text-(--text) opacity-70 block">{isMedicationEnabled ? 'Abilitato' : 'Disabilitato'}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isMedicationEnabled}
                onChange={() => { setMedicationEnabled(!isMedicationEnabled); toggleTab('meds'); }}
                className="sr-only peer"
              />
              <div className={`w-11 h-6 rounded-full transition-colors ${isMedicationEnabled ? 'bg-(--accent)' : 'bg-(--border)'} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}>
                <span className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isMedicationEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </label>
          </div>
        </div>
      </div>
      
      {/* Log Debug */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>📝</span> Log Debug
          </h5>
        </div>
        <div className="bg-(--code-bg) border border-(--border) rounded-lg p-3 mb-3 max-h-40 overflow-y-auto font-mono text-xs text-(--text-muted)">
          {debugLog.length > 0 ? (
            debugLog.map((entry, idx) => (
              <div key={idx} className="whitespace-pre-wrap">{entry}</div>
            ))
          ) : (
            <p className="text-(--text) italic">Nessun evento da mostrare</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={saveDebugLog}
            className="flex-1 px-3 py-2 rounded-xl bg-(--accent) text-white font-medium text-sm hover:opacity-90 transition-all cursor-pointer"
          >
            Copia Log
          </button>
          <button
            type="button"
            onClick={clearDebugLog}
            className="flex-1 px-3 py-2 rounded-xl bg-(--code-bg) border border-(--border) text-(--text) font-medium text-sm hover:bg-(--accent)/10 transition-all cursor-pointer"
          >
            Pulisci
          </button>
        </div>
      </div>
      
      {/* Tema */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>🎨</span> Tema
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {['light', 'dark', 'system'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleThemeChange(t as 'light' | 'dark' | 'system')}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                theme === t
                  ? 'border-(--accent) bg-(--accent)/10'
                  : 'border-(--border) bg-(--bg) hover:border-(--accent)'
              }`}
            >
              <span className="text-lg">{t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '🔄'}</span>
              <span className="text-xs font-medium text-(--text-h) capitalize">{t}</span>
              {theme === t && (
                <span className="w-2 h-2 rounded-full bg-(--accent)"></span>
              )}
            </button>
          ))}
        </div>
        <p className="text-xs text-(--text) opacity-60 mt-3">
          {theme === 'system' ? 'Seguici le impostazioni di sistema' : theme === 'light' ? 'Tema chiaro attivo' : 'Tema scuro attivo'}
        </p>
      </div>
      
      <div className="text-center pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-2.5 rounded-xl bg-(--accent) text-white font-medium hover:opacity-90 transition-all cursor-pointer min-w-fit"
        >
          Chiudi
        </button>
      </div>
    </div>
  );
}

export default function FloatingFooter() {
  const { t } = useSafeTranslation();
  const { hasNewChangelog, onMarkChangelogSeen } = useAppContext();
  
  const [showMenu, setShowMenu] = useState(false);
  const [showChangelog, setShowChangelog] = useState(false);
  const [showDeveloper, setShowDeveloper] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const submenuRef = useRef<HTMLDivElement>(null);
  const fobRef = useRef<HTMLDivElement>(null);
  
  // Chiudi menu al click esterno
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showMenu &&
        submenuRef.current &&
        !submenuRef.current.contains(event.target as Node) &&
        fobRef.current &&
        !fobRef.current.contains(event.target as Node)
      ) {
        setShowMenu(false);
      }
    };
    
    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu]);
  
  const handleChangelogClick = useCallback(() => {
    setShowMenu(false);
    setShowChangelog(true);
    onMarkChangelogSeen();
  }, [onMarkChangelogSeen]);
  
  const toggleMenu = useCallback(() => {
    setShowMenu(prev => !prev);
  }, []);
  
  return (
    <>
      {/* FOB - Single Floating Action Button */}
      <div ref={fobRef} className="fixed bottom-6 right-6 z-50" data-testid="fob-button">
        <button
          type="button"
          onClick={toggleMenu}
          className="w-16 h-16 rounded-full bg-(--accent) text-white flex items-center justify-center shadow-2xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer z-50"
          aria-label={showMenu ? 'Chiudi menu' : 'Apri menu'}
        >
          <span className="text-2xl font-bold transition-transform duration-300">
            {showMenu ? '✕' : '🍽️'}
          </span>
        </button>
      </div>
      
      {/* Submenu Panel */}
      {showMenu && (
        <div
          ref={submenuRef}
          className="fixed bottom-24 right-6 z-50 w-48 flex flex-col animate-slide-up rounded-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <FooterSubmenuItem
            icon="📋"
            label={t('tab_changelog') || 'Changelog'}
            onClick={handleChangelogClick}
            badge={hasNewChangelog}
            testId="fob-changelog-btn"
          />
          <FooterSubmenuItem
            icon="👨‍💻"
            label={t('tab_developer') || 'Developer'}
            onClick={() => { setShowMenu(false); setShowDeveloper(true); }}
            testId="fob-developer-btn"
          />
          <FooterSubmenuItem
            icon="⚙️"
            label={t('settings_title') || 'Impostazioni'}
            onClick={() => { setShowMenu(false); setShowSettings(true); }}
            testId="fob-settings-btn"
          />
        </div>
      )}
      
      {/* Modals */}
      {showChangelog && (
        <Modal
          title="📋 Changelog"
          onClose={() => setShowChangelog(false)}
          testId="changelog-modal"
        >
          <Changelog showHeader={false} />
        </Modal>
      )}
      
      {showDeveloper && (
        <Modal
          title="👨‍💻 Developer"
          onClose={() => setShowDeveloper(false)}
          testId="developer-modal"
        >
          <DeveloperCard showHeader={false} />
        </Modal>
      )}
      
      {showSettings && (
        <Modal
          title="⚙️ Impostazioni"
          onClose={() => setShowSettings(false)}
          testId="settings-modal"
        >
          <SettingsView onClose={() => setShowSettings(false)} />
        </Modal>
      )}
    </>
  );
}