import { useState, useCallback } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import type { ReactNode } from 'react';
import { useAppContext } from '../context/useAppContext';
import Changelog from './Changelog';
import DeveloperCard from './DeveloperCard';

interface FooterTabProps {
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
  badge?: boolean;
  testId?: string;
}

function FooterTab({ icon, label, isActive, onClick, badge, testId }: FooterTabProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
        isActive
          ? 'bg-(--accent) text-white border-(--accent) shadow-md'
          : 'bg-(--bg) border-(--border) text-(--text) hover:text-(--text-h) hover:border-(--accent-border)'
      }`}
      data-testid={testId}
    >
      <span aria-hidden="true">{icon}</span>
      <span className="truncate max-w-30">{label}</span>
      {badge && (
        <span
          className="w-2 h-2 bg-red-500 rounded-full absolute -top-1 -right-1 animate-pulse"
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
  showFooter?: boolean;
}

function Modal({ title, children, onClose, testId }: ModalProps) {
  if (!children) return null;
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in"
      onClick={onClose}
      data-testid={testId}
    >
      <div 
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-(--bg) border border-(--border) rounded-2xl shadow-2xl p-4 sm:p-6 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-(--text-h)">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent)/10 transition-all cursor-pointer"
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
    isDietEnabled, setDietEnabled,
    isWorkoutEnabled, setWorkoutEnabled,
    isMedicationEnabled, setMedicationEnabled
  } = useAppContext();
  
  const [debugLog, setDebugLog] = useState<string[]>([]);
  
  const toggleTab = useCallback((tab: string) => {
    const timestamp = new Date().toISOString();
    const newState = tab === 'diet' ? !isDietEnabled : tab === 'workout' ? !isWorkoutEnabled : !isMedicationEnabled;
    const newEntry = `[${timestamp}] Toggle ${tab}: ${newState ? 'abilitato' : 'disabilitato'}`;
    setDebugLog(prev => [...prev.slice(-20), newEntry]);
  }, [isDietEnabled, isWorkoutEnabled, isMedicationEnabled]);
  
  const saveDebugLog = useCallback(() => {
    const logContent = debugLog.join('\n');
    navigator.clipboard.writeText(logContent).then(() => {
      alert('Log copiato negli appunti!');
    });
  }, [debugLog]);
  
  const clearDebugLog = useCallback(() => {
    setDebugLog([]);
  }, []);
  
  return (
    <div className="space-y-4 max-h-[60vh] overflow-y-auto">
      <h4 className="text-lg font-bold text-(--text-h) mb-3">⚙️ Impostazioni avanzate</h4>
      
      <div className="bg-(--code-bg) border border-(--border) rounded-xl p-4">
        <h5 className="text-sm font-semibold text-(--text-h) mb-3">👁️ Visibilità Tab</h5>
        <div className="space-y-3">
          <ToggleItem 
            label="Calcolatore"
            checked={true}
            onChange={() => {}}
            disabled={true}
            description="Sempre attivo"
          />
          <ToggleItem 
            label="Dieta"
            checked={isDietEnabled}
            onChange={() => { setDietEnabled(!isDietEnabled); toggleTab('diet'); }}
            description={isDietEnabled ? 'Abilitata' : 'Disabilitata'}
          />
          <ToggleItem 
            label="Allenamento"
            checked={isWorkoutEnabled}
            onChange={() => { setWorkoutEnabled(!isWorkoutEnabled); toggleTab('workout'); }}
            description={isWorkoutEnabled ? 'Abilitato' : 'Disabilitato'}
          />
          <ToggleItem 
            label="Farmaci"
            checked={isMedicationEnabled}
            onChange={() => { setMedicationEnabled(!isMedicationEnabled); toggleTab('meds'); }}
            description={isMedicationEnabled ? 'Abilitato' : 'Disabilitato'}
          />
        </div>
      </div>
      
      <div className="bg-(--code-bg) border border-(--border) rounded-xl p-4">
        <h5 className="text-sm font-semibold text-(--text-h) mb-3">📝 Log Debug</h5>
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
      
      <div className="bg-(--code-bg) border border-(--border) rounded-xl p-4">
        <h5 className="text-sm font-semibold text-(--text-h) mb-3">🎨 Tema</h5>
        <p className="text-sm text-(--text) mb-3">Opzione disponibile in aggiornamento futuro</p>
        <button
          type="button"
          className="w-full px-3 py-2 rounded-xl bg-(--accent) text-white font-medium text-sm hover:opacity-90 transition-all cursor-pointer"
        >
          Personalizza tema
        </button>
      </div>
      
      <div className="text-center">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl bg-(--accent) text-white font-medium hover:opacity-90 transition-all cursor-pointer"
        >
          Chiudi
        </button>
      </div>
    </div>
  );
}

interface ToggleItemProps {
  label: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  description?: string;
}

function ToggleItem({ label, checked, onChange, disabled = false, description }: ToggleItemProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <span className="text-sm font-medium text-(--text-h) block">{label}</span>
        {description && (
          <span className="text-xs text-(--text) block">{description}</span>
        )}
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="sr-only peer"
        />
        <div className={`w-11 h-6 rounded-full transition-colors ${
          disabled ? 'bg-(--border) cursor-not-allowed' :
          checked ? 'bg-(--accent)' : 'bg-(--border)'
        } peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}>
          <span className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${
            disabled ? 'translate-x-0' :
            checked ? 'translate-x-5' : 'translate-x-0'
          }`} />
        </div>
      </label>
    </div>
  );
}

export default function FloatingFooter() {
  const { t } = useSafeTranslation();
  const { hasNewChangelog, onMarkChangelogSeen } = useAppContext();
  
  const [showChangelog, setShowChangelog] = useState(false);
  const [showDeveloper, setShowDeveloper] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const handleChangelogClick = useCallback(() => {
    setShowChangelog(true);
    onMarkChangelogSeen();
  }, [onMarkChangelogSeen]);
  
  return (
    <>
      {/* Floating Footer Buttons */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2" data-testid="floating-footer">
        {/* Changelog Button */}
        <FooterTab
          icon="📋"
          label={t('tab_changelog') || 'Changelog'}
          isActive={false}
          onClick={handleChangelogClick}
          badge={hasNewChangelog}
          testId="footer-changelog-btn"
        />
        
        {/* Developer Button */}
        <FooterTab
          icon="👨‍💻"
          label={t('tab_developer') || 'Developer'}
          isActive={false}
          onClick={() => setShowDeveloper(true)}
          testId="footer-developer-btn"
        />
        
        {/* Settings Button */}
        <FooterTab
          icon="⚙️"
          label={t('settings_title') || 'Impostazioni'}
          isActive={false}
          onClick={() => setShowSettings(true)}
          testId="footer-settings-btn"
        />
      </div>
      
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