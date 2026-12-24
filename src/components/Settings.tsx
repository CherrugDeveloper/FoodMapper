import {
  useCallback,
} from "react";
import { useSafeTranslation } from "../hooks/useSafeTranslation";
import { useAppContext } from "../context/useAppContext";
import { useTutorial } from "../context/TutorialContext";
import {
  ACCENT_COLORS,
  FONT_FAMILIES,
  FONT_SIZES,
} from "../context/AppContextTypes";

interface ToggleItemProps {
  label: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

function ToggleItem({ label, enabled, onChange }: ToggleItemProps) {
  const t = useSafeTranslation().t;
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-(--text)" data-testid={`toggle-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {t(label)}
      </span>
      <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={`w-10 h-5 rounded-full transition-all cursor-pointer ${
          enabled ? 'bg-(--accent) border-(--accent)' : 'bg-(--border)'
        }`}
        aria-pressed={enabled}
        aria-label={enabled ? t("disable") : t("enable")}
      >
        <span className={`block w-8 h-5 rounded-full transition-transform ${
          enabled ? 'translate-x-5 bg-white' : 'translate-x-0 bg-(--text)'
        }`}></span>
      </button>
    </div>
  );
}

interface SettingsViewProps {
  onClose?: () => void;
  onBack?: () => void;
}

export function SettingsView({ onClose: _onClose, onBack: _onBack }: SettingsViewProps) {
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
    isCalculatorEnabled,
    isDietEnabled,
    isWorkoutEnabled,
    isMedicationEnabled,
    handleEnablementChange,
    logs,
    clearLogs,
  } = useAppContext();

  const {
    isTutorialEnabled,
    toggleTutorial,
    tutorials,
  } = useTutorial();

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
    const blob = new Blob([t("developer.debug_log_content")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `foodmapper-debug-${new Date().toISOString().split("T")[0]}.log`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const clearDebugLog = useCallback(() => {
    clearLogs?.();
  }, [clearLogs]);

  return (
    <>
      {/* Tab Visibility */}
      <div className="space-y-4">
        <h5
          className="flex items-center justify-between text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m) cursor-pointer hover:bg-(--accent)/10 rounded-lg p-2 transition-all"
          onClick={(event) => {
            const accordion = event.currentTarget.parentElement?.querySelector('.tab-visibility-content');
            if (accordion) {
              accordion.classList.toggle('hidden');
              event.currentTarget.querySelector('svg')?.classList.toggle('rotate-180');
            }
          }}
        >
          {t("settings_tab_visibility")}
          <svg className="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </h5>
          <div className="tab-visibility-content space-y-3 hidden">
            <ToggleItem
              label={t("tab_calculator")}
              enabled={isCalculatorEnabled}
              onChange={(checked) => handleEnablementChange('calculator', checked)}
            />
            <ToggleItem
              label={t("tab_diet")}
              enabled={isDietEnabled}
              onChange={(checked) => handleEnablementChange('diet', checked)}
            />
            <ToggleItem
              label={t("tab_workout")}
              enabled={isWorkoutEnabled}
              onChange={(checked) => handleEnablementChange('workout', checked)}
            />
            <ToggleItem
              label={t("tab_meds")}
              enabled={isMedicationEnabled}
              onChange={(checked) => handleEnablementChange('meds', checked)}
            />
          </div>
        </div>

        {/* Tutorial Toggles */}
        <div className="space-y-4 border-t border-(--border) pt-6">
          <h5
            className="flex items-center justify-between text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m) cursor-pointer hover:bg-(--accent)/10 rounded-lg p-2 transition-all"
            onClick={(event) => {
              const accordion = event.currentTarget.parentElement?.querySelector('.tutorial-content');
              if (accordion) {
                accordion.classList.toggle('hidden');
                event.currentTarget.querySelector('svg')?.classList.toggle('rotate-180');
              }
            }}
          >
            {t("settings_tutorials")}
            <svg className="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </h5>
          <div className="tutorial-content space-y-3 hidden" data-testid="tutorial-toggles">
            {tutorials.map((tutorial) => (
              <ToggleItem
                key={tutorial.id}
                label={tutorial.title}
                enabled={isTutorialEnabled(tutorial.id)}
                onChange={() => toggleTutorial(tutorial.id)}
              />
            ))}
          </div>
        </div>

      {/* Appearance */}
      <div className="space-y-4 border-t border-(--border) pt-6">
        <h4 className="text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m)">
          {t("settings_appearance")}
        </h4>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_theme")}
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
                  {t(`theme_${tItem}`)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_accent_color")}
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
                  aria-label={t(`accent_${key}`)}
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
                  value={customAccentColor ?? '#000000'}
                  onChange={(e) => handleCustomColorChange(e, true)}
                  className="w-10 h-10 rounded-lg border-2 cursor-pointer appearance-none bg-transparent"
                  aria-label={t("settings_custom_color")}
                  aria-pressed={accentColor === "custom"}
                />
                <input
                  type="text"
                  value={customAccentColor ?? ''}
                  onChange={(e) => handleCustomColorChange(e)}
                  placeholder={t("settings_custom_color_hex")}
                  className="absolute bottom-full left-0 right-0 mb-1 px-2 py-1 text-xs bg-(--code-bg) border border-(--border) rounded text-(--text) outline-none focus:border-(--accent)"
                  aria-label={t("settings_custom_color_hex")}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_font")}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(FONT_FAMILIES).map(([key, font]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFontFamily(key as 'inter' | 'roboto' | 'system' | 'mono' | 'custom');
                    if (key === "custom" && !customFontUrl) {
                      setCustomFontUrl(t("font_google_placeholder"));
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
                  {t("settings_custom_font_url")}
                </label>
                <input
                  type="url"
                  value={customFontUrl}
                  onChange={(e) => setCustomFontUrl(e.target.value)}
                  placeholder={t("font_inter_default")}
                  className="w-full px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) outline-none focus:border-(--accent)"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-(--text-m) mb-2">
              {t("settings_font_size")}
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={0.6}
                max={MAX_FONT_SCALE}
                step={0.05}
                value={fontSize === 'custom' ? customFontSizeValue : (FONT_SIZES[fontSize as keyof typeof FONT_SIZES] || 1.0)}
                onChange={(e) => {
                  setFontSize('custom');
                  setCustomFontSizeValue(Number(e.target.value));
                }}
                className="flex-1 h-2 bg-(--code-bg) rounded-lg appearance-none accent-(--accent) cursor-pointer"
                aria-label={t("settings_font_size")}
              />
              <span className="text-xs font-mono text-(--text-m) w-12 text-right">
                {Math.round((fontSize === 'custom' ? customFontSizeValue : (FONT_SIZES[fontSize as keyof typeof FONT_SIZES] || 1.0)) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Debug */}
      <div className="space-y-4 border-t border-(--border) pt-6">
        <h4 className="text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m)">
          {t("settings_debug")}
        </h4>
        
        <div className="space-y-3">
          <div className="bg-(--code-bg) border border-(--border) rounded-lg p-3 h-48 overflow-y-auto font-mono text-[10px] space-y-1">
            {logs && logs.length > 0 ? (
              logs.map((log, i) => (
                <div key={i} className={`flex gap-2 ${log.level === 'error' ? 'text-red-500' : log.level === 'warn' ? 'text-orange-500' : 'text-(--text-m)'}`}>
                  <span className="opacity-50">[{log.timestamp.split('T')[1].split('.')[0]}]</span>
                  <span className="font-bold uppercase w-8">[{log.level}]</span>
                  <span>{log.message}</span>
                </div>
              ))
            ) : (
              <div className="text-(--text-m) opacity-50 italic">{t("no_logs_available")}</div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={saveDebugLog}
              className="px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-(--accent)/10 hover:border-(--accent) transition cursor-pointer"
            >
              {t("settings_save_log")}
            </button>
            <button
              type="button"
              onClick={clearDebugLog}
              className="px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-red-500/10 hover:border-red-500 hover:text-red-500 transition cursor-pointer"
            >
              {t("settings_clear_log")}
            </button>
          </div>
        </div>
      </div>

      {/* Reset */}
      <div className="border-t border-(--border) pt-6">
        <button
          type="button"
          onClick={resetSettings}
          className="w-full px-3 py-2 text-sm bg-(--accent) text-white rounded-lg hover:bg-(--accent-hover) transition cursor-pointer"
        >
          {t("settings_reset")}
        </button>
      </div>
    </>
  );
}

export default function Settings() {
  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto" data-testid="settings-page">
      <SettingsView />
    </div>
  );
}