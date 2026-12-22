import {
  useState,
  useCallback,
  useEffect,
  useRef,
  lazy,
  Suspense,
} from "react";
import { useSafeTranslation } from "../hooks/useSafeTranslation";
import type { ReactNode } from "react";
import { useAppContext } from "../context/useAppContext";
import {
  ACCENT_COLORS,
  FONT_FAMILIES,
  FONT_SIZES,
} from "../context/AppContextTypes";

// Lazy load components that are also dynamically imported in App.tsx
const Changelog = lazy(() => import("./Changelog"));
const DeveloperCard = lazy(() => import("./DeveloperCard"));
const TutorialModal = lazy(() => import("./TutorialModal"));

interface FooterSubmenuItemProps {
  icon: string;
  label: string;
  onClick: () => void;
  badge?: boolean;
  testId?: string;
}

function FooterSubmenuItem({
  icon,
  label,
  onClick,
  badge,
  testId,
}: FooterSubmenuItemProps) {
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
          className="w-4 h-4 bg-red-500 rounded-full animate-pulse flex-shrink-0"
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
  onBack?: () => void;
  testId?: string;
  showHeader?: boolean;
}

function Modal({
  title,
  children,
  onClose,
  onBack,
  testId,
  showHeader = true,
}: ModalProps) {
  const t = useSafeTranslation().t;
  if (!children) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/30 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      data-testid={testId}
    >
      <div
        className="w-full max-w-3xl h-[95vh] flex flex-col bg-(--bg) border border-(--border) rounded-2xl shadow-2xl p-4 sm:p-6 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {showHeader && (
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent)/10 transition-all cursor-pointer"
                  aria-label={t("common.back") || "Indietro"}
                >
                  ←
                </button>
              )}
              <h3 className="text-lg sm:text-xl font-bold text-(--text-h)">
                {title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent)/10 transition-all cursor-pointer"
              aria-label={t("common.close") || "Chiudi"}
            >
              ✕
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto pr-2">{children}</div>
      </div>
    </div>
  );
}

interface ToggleItemProps {
  label: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

function ToggleItem({ label, enabled, onChange }: ToggleItemProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-(--text)" data-testid={`toggle-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {label}
      </span>
      <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={`w-10 h-5 rounded-full transition-all cursor-pointer ${
          enabled ? 'bg-(--accent) border-(--accent)' : 'bg-(--border)'
        }`}
        aria-pressed={enabled}
        aria-label={enabled ? 'Disabilita' : 'Abilita'}
      >
        <span className={`block w-8 h-5 rounded-full transition-transform ${
          enabled ? 'translate-x-5 bg-white' : 'translate-x-0 bg-(--text)'
        }`}></span>
      </button>
    </div>
  );
}

function SettingsView({ onClose: _onClose, onBack: _onBack }: { onClose: () => void; onBack: () => void }) {
  const t = useSafeTranslation().t;
  const {
    theme,
    setTheme,
    accentColor,
    setAccentColor,
    customAccentColor,
    setCustomAccentColor,
    fontFamily,
    setFontFamily,
    customFontUrl,
    setCustomFontUrl,
    fontSize,
    setFontSize,
    customFontSizeValue,
    setCustomFontSizeValue,
    resetSettings,
    waterEntries,
    addWater,
    clearWater,
    isCalculatorEnabled,
    isDietEnabled,
    isWorkoutEnabled,
    isMedicationEnabled,
    isWaterEnabled,
    handleEnablementChange,
    setWaterEnabled,
  } = useAppContext();

  const MAX_FONT_SCALE = 1.5;

  const handleCustomColorChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    isColorPicker = false
  ) => {
    const value = e.target.value;
    if (!isColorPicker && value && !/^#[0-9A-Fa-f]{6}$/.test(value)) return;
    setCustomAccentColor(value);
  };

  const saveDebugLog = useCallback(() => {
    const blob = new Blob(["debug log content"], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `foodmapper-debug-${new Date().toISOString().split("T")[0]}.log`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const clearDebugLog = useCallback(() => {
    console.log("Debug log cleared");
  }, []);

  return (
    <>
      {/* Tab Visibility */}
      <div className="space-y-4">
        <h5
          className="text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m) cursor-pointer hover:bg-(--accent)/10 rounded-lg p-2 transition-all"
          onClick={(event) => {
            const accordion = event.currentTarget.parentElement?.querySelector('.tab-visibility-content');
            if (accordion) {
              accordion.classList.toggle('hidden');
            }
          }}
        >
          {t("settings_tab_visibility") || "Visibilità Tab"}
        </h5>
        <div className="tab-visibility-content space-y-3 hidden">
          <ToggleItem
            label={t("tab_calculator") || "Calcolatore"}
            enabled={isCalculatorEnabled}
            onChange={(checked) => handleEnablementChange('calculator', checked)}
          />
          <ToggleItem
            label={t("tab_diet") || "Dieta"}
            enabled={isDietEnabled}
            onChange={(checked) => handleEnablementChange('diet', checked)}
          />
          <ToggleItem
            label={t("tab_workout") || "Allenamento"}
            enabled={isWorkoutEnabled}
            onChange={(checked) => handleEnablementChange('workout', checked)}
          />
          <ToggleItem
            label={t("tab_meds") || "Farmaci"}
            enabled={isMedicationEnabled}
            onChange={(checked) => handleEnablementChange('meds', checked)}
          />
          <ToggleItem
            label={t("tab_water") || "Acqua"}
            enabled={isWaterEnabled}
            onChange={(checked) => setWaterEnabled(checked)}
          />
        </div>
      </div>

      {/* Appearance */}
      <div className="space-y-4 border-t border-(--border) pt-6">
        <h4 className="text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m)">
          {t("settings_appearance") || "Aspetto"}
        </h4>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_theme") || "Tema"}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["light", "dark", "system"].map((tItem) => (
                <button
                  key={tItem}
                  type="button"
                  onClick={() => setTheme(tItem as "light" | "dark" | "system")}
                  className={`p-3 rounded-xl border-2 text-xs font-medium transition-all cursor-pointer ${
                    theme === tItem
                      ? "bg-(--accent) border-(--accent) text-white"
                      : "bg-(--code-bg) border-(--border) text-(--text) hover:bg-(--accent)/10"
                  }`}
                >
                  {t(`theme_${tItem}`) || tItem.charAt(0).toUpperCase() + tItem.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_accent_color") || "Colore d'accento"}
            </label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(ACCENT_COLORS).map(([key, color]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    const nextColor = key === "custom" ? customAccentColor : key;
                    setAccentColor(nextColor as 'default' | 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'custom');
                  }}
                  className={`w-10 h-10 rounded-lg border-2 transition-all cursor-pointer relative ${
                    accentColor === key
                      ? "border-(--text-h) scale-110"
                      : "border-transparent hover:border-(--border)"
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={t(`accent_${key}`) || key}
                  aria-pressed={accentColor === key}
                >
                  {accentColor === key && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-lg">
                      ✓
                    </span>
                  )}
                </button>
              ))}
              <div className="relative">
                <input
                  type="color"
                  value={customAccentColor}
                  onChange={(e) => handleCustomColorChange(e, true)}
                  className="w-10 h-10 rounded-lg border-2 cursor-pointer appearance-none bg-transparent"
                  aria-label={t("settings_custom_color") || "Colore personalizzato"}
                  aria-pressed={accentColor === "custom"}
                />
                <input
                  type="text"
                  value={customAccentColor}
                  onChange={(e) => handleCustomColorChange(e)}
                  placeholder="#RRGGBB"
                  className="absolute bottom-full left-0 right-0 mb-1 px-2 py-1 text-xs bg-(--code-bg) border border-(--border) rounded text-(--text) outline-none focus:border-(--accent)"
                  aria-label={t("settings_custom_color_hex") || "Codice esadecimale colore"}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_font") || "Font"}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(FONT_FAMILIES).map(([key, font]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFontFamily(key as 'inter' | 'roboto' | 'system' | 'mono' | 'custom');
                    if (key === "custom" && !customFontUrl) {
                      setCustomFontUrl("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");
                    }
                  }}
                  className={`p-2 rounded-lg border text-xs font-medium transition-all cursor-pointer truncate ${
                    fontFamily === key
                      ? "bg-(--accent) border-(--accent) text-white"
                      : "bg-(--code-bg) border-(--border) text-(--text) hover:bg-(--accent)/10"
                  }`}
                  style={{ fontFamily: key === "custom" ? font : key }}
                  aria-pressed={fontFamily === key}
                >
                  {font}
                </button>
              ))}
            </div>
            {fontFamily === "custom" && (
              <div className="mt-2">
                <label className="block text-xs font-medium text-(--text-m) mb-1">
                  {t("settings_custom_font_url") || "URL Font personalizzato"}
                </label>
                <input
                  type="url"
                  value={customFontUrl}
                  onChange={(e) => setCustomFontUrl(e.target.value)}
                  placeholder="https://fonts.googleapis.com/..."
                  className="w-full px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) outline-none focus:border-(--accent)"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_font_size") || "Dimensione font"}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(FONT_SIZES).map(([key]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFontSize(key as 'small' | 'medium' | 'large');
                    if (key === "custom") setCustomFontSizeValue(0.833);
                  }}
                  className={`p-2 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                    fontSize === key
                      ? "bg-(--accent) border-(--accent) text-white"
                      : "bg-(--code-bg) border-(--border) text-(--text) hover:bg-(--accent)/10"
                  }`}
                  aria-pressed={fontSize === key}
                >
                  {key === "custom" ? `${Math.round(customFontSizeValue * 100)}%` : key}
                </button>
              ))}
            </div>
            {fontSize === "custom" && (
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="range"
                  min={0.6}
                  max={MAX_FONT_SCALE}
                  step={0.05}
                  value={customFontSizeValue}
                  onChange={(e) => setCustomFontSizeValue(Number(e.target.value))}
                  className="flex-1 h-2 bg-(--code-bg) rounded-lg appearance-none accent-(--accent)"
                />
                <span className="text-xs text-(--text-m) w-12 text-right">
                  {Math.round(customFontSizeValue * 100)}%
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Water Tracker */}
      <div className="space-y-4 border-t border-(--border) pt-6">
        <h4 className="text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m)">
          {t("settings_water_tracker") || "Tracker Acqua"}
        </h4>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="number"
              min="50"
              max="500"
              step="25"
              placeholder="500"
              onChange={(e) => addWater(Number(e.target.value))}
              className="w-20 px-3 py-2 text-sm bg-(--bg) border border-(--border) rounded-lg text-(--text) outline-none focus:border-(--accent)"
            />
            <span className="text-(--text) self-center">ml</span>
          </div>
          <div className="text-xs text-(--text-m)">
            Oggi: {waterEntries.reduce((sum, e) => sum + e.amount, 0)} ml
          </div>
          <button
            type="button"
            onClick={clearWater}
            className="w-full px-3 py-2 text-xs bg-red-500/10 border border-red-500 rounded-lg text-red-500 hover:bg-red-500/20 transition cursor-pointer"
          >
            {t("settings_clear") || "Cancella"} {t("tab_water") || "Acqua"}
          </button>
        </div>
      </div>

      {/* Debug */}
      <div className="space-y-4 border-t border-(--border) pt-6">
        <h4 className="text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m)">
          {t("settings_debug") || "Debug"}
        </h4>
        <div className="space-y-3">
          <button
            type="button"
            onClick={saveDebugLog}
            className="w-full px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-(--accent)/10 hover:border-(--accent) transition cursor-pointer"
          >
            {t("settings_save_log") || "Salva log debug"}
          </button>
          <button
            type="button"
            onClick={clearDebugLog}
            className="w-full px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-red-500/10 hover:border-red-500 hover:text-red-500 transition cursor-pointer"
          >
            {t("settings_clear_log") || "Cancella log debug"}
          </button>
        </div>
      </div>

      {/* Reset */}
      <div className="border-t border-(--border) pt-6">
        <button
          type="button"
          onClick={resetSettings}
          className="w-full px-3 py-2 text-sm bg-(--accent) text-white rounded-lg hover:bg-(--accent-hover) transition cursor-pointer"
        >
          {t("settings_reset") || "Ripristina impostazioni predefinite"}
        </button>
      </div>
    </>
  );
}

export default function FloatingFooter() {
  const t = useSafeTranslation().t;
  const {
    hasNewChangelog,
    onMarkChangelogSeen,
  } = useAppContext();

  const [showMenu, setShowMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showChangelog, setShowChangelog] = useState(false);
  const [showDeveloper, setShowDeveloper] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  const submenuRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        footerRef.current &&
        !footerRef.current.contains(event.target as Node) &&
        submenuRef.current &&
        !submenuRef.current.contains(event.target as Node)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChangelogClick = useCallback(() => {
    setShowMenu(false);
    setShowChangelog(true);
    onMarkChangelogSeen();
  }, [onMarkChangelogSeen]);

  const handleBack = useCallback(() => {
    setShowChangelog(false);
    setShowDeveloper(false);
    setShowSettings(false);
    setShowTutorial(false);
  }, []);

  return (
    <>
      <div
        ref={footerRef}
        className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
        data-testid="floating-footer"
      >
        {/* Main FAB */}
        <button
          type="button"
          onClick={() => setShowMenu(!showMenu)}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-(--accent) text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-(--accent)"
          aria-label={showMenu ? t("common.close") || "Chiudi" : t("common.menu") || "Menu"}
          aria-expanded={showMenu}
          data-testid="fob-button"
        >
          {showMenu ? "✕" : "≡"}
        </button>

        {/* Submenu Panel */}
        {showMenu && (
          <div
            ref={submenuRef}
            className="fixed bottom-24 right-6 z-50 w-48 flex flex-col animate-slide-up rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <FooterSubmenuItem
              icon="📋"
              label={t("tab_changelog") || "Changelog"}
              onClick={handleChangelogClick}
              badge={hasNewChangelog}
              testId="fob-changelog-btn"
            />
            <FooterSubmenuItem
              icon="👨‍💻"
              label={t("tab_developer") || "Developer"}
              onClick={() => {
                setShowMenu(false);
                setShowDeveloper(true);
              }}
              testId="fob-developer-btn"
            />
            <FooterSubmenuItem
              icon="⚙️"
              label={t("settings_title") || "Impostazioni"}
              onClick={() => {
                setShowMenu(false);
                setShowSettings(true);
              }}
              testId="fob-settings-btn"
            />
            <FooterSubmenuItem
              icon="📚"
              label={t("tab_tutorial") || "Tutorial"}
              onClick={() => {
                setShowMenu(false);
                setShowTutorial(true);
              }}
              testId="fob-tutorial-btn"
            />
          </div>
        )}

        {/* Modals */}
        {showChangelog && (
          <Modal
            title="📋 Changelog"
            onClose={() => setShowChangelog(false)}
            onBack={handleBack}
            testId="changelog-modal"
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-8 text-(--text)">
                  {t("loading") || "Caricamento..."}
                </div>
              }
            >
              <Changelog showHeader={false} />
            </Suspense>
          </Modal>
        )}

        {showDeveloper && (
          <Modal
            title="👨\u200d💻 Developer"
            onClose={() => setShowDeveloper(false)}
            onBack={handleBack}
            testId="developer-modal"
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-8 text-(--text)">
                  {t("loading") || "Caricamento..."}
                </div>
              }
            >
              <DeveloperCard showHeader={false} />
            </Suspense>
          </Modal>
        )}

        {showSettings && (
          <Modal
            title="⚙️ Impostazioni"
            onClose={() => setShowSettings(false)}
            onBack={handleBack}
            testId="settings-modal"
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-8 text-(--text)">
                  {t("loading") || "Caricamento..."}
                </div>
              }
            >
              <SettingsView onClose={() => setShowSettings(false)} onBack={handleBack} />
            </Suspense>
          </Modal>
        )}

        {showTutorial && (
          <Modal
            title="📚 Tutorial"
            onClose={() => setShowTutorial(false)}
            onBack={handleBack}
            testId="tutorial-modal"
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-8 text-(--text)">
                  {t("loading") || "Caricamento..."}
                </div>
              }
            >
              <TutorialModal
                tutorialId="diet_plan"
                onClose={() => setShowTutorial(false)}
                onTabNavigate={(_tabId) => {
                  setShowTutorial(false);
                  // handle navigation logic if needed
                }}
              />
            </Suspense>
          </Modal>
        )}
      </div>
    </>
  );
}