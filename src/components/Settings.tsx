import {
  useCallback,
} from "react";
import { useSafeTranslation } from "../hooks/useSafeTranslation";
import { useAppContext } from "../context/useAppContext";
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
    <div className="flex items-center justify-between p-3 bg-(--code-bg) rounded-xl border border-(--border)">
      <span className="text-sm font-medium text-(--text-h)" data-testid={`toggle-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {t(label)}
      </span>
      <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-colors duration-200 ease-in-out cursor-pointer ${
          enabled ? 'bg-(--accent)' : 'bg-(--border)'
        }`}
        aria-pressed={enabled}
        aria-label={enabled ? t("disable") : t("enable")}
      >
        <span className={`absolute top-1 left-1 block w-4 h-4 rounded-full bg-white transition-transform duration-200 ease-in-out ${
          enabled ? 'translate-x-6' : 'translate-x-0'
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
    isDiaryEnabled,
    isRecipesEnabled,
    isShoppingEnabled,
    isSleepEnabled,
    isFoodsEnabled,
    isHubEnabled,
    isWaterEnabled,
    handleVisibilityChange,
    handleEnablementChange,
    logs,
    clearLogs,
    logLevelFilter,
    setLogLevelFilter,
    logSearchQuery,
    setLogSearchQuery,
  } = useAppContext();

  // Apply React state filtering: level filter + search query
  const filteredLogs = (logs || []).filter((log) => {
    if (logLevelFilter !== 'all' && log.level !== logLevelFilter) return false;
    if (logSearchQuery) {
      const q = logSearchQuery.toLowerCase();
      const hay = `${log.timestamp} ${log.level} ${log.message}${log.tag ? ' ' + log.tag : ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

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
    const logText = filteredLogs.map(l => `[${l.timestamp}] [${l.level.toUpperCase()}] ${l.message}`).join('\n');
    const blob = new Blob([logText || t("developer.debug_log_content")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `foodmapper-logcat-${new Date().toISOString().split("T")[0]}.log`;
    a.click();
    URL.revokeObjectURL(url);
  }, [filteredLogs, t]);

  const clearDebugLog = useCallback(() => {
    clearLogs?.();
  }, [clearLogs]);

  return (
    <>
      {/* Tab Visibility - Every Single Tab */}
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
            label={t("tab_calc") || "Calcolatore"}
            enabled={isCalculatorEnabled}
            onChange={(checked) => handleEnablementChange('calculator', checked)}
          />
          <ToggleItem
            label={t("tab_diary") || "Diario"}
            enabled={isDiaryEnabled}
            onChange={(checked) => handleVisibilityChange('diary', checked)}
          />
          <ToggleItem
            label={t("tab_diet") || "Dieta"}
            enabled={isDietEnabled}
            onChange={(checked) => handleEnablementChange('diet', checked)}
          />
          <ToggleItem
            label={t("tab_recipes") || "Ricette"}
            enabled={isRecipesEnabled}
            onChange={(checked) => handleVisibilityChange('recipes', checked)}
          />
          <ToggleItem
            label={t("tab_shopping") || "Lista Spesa"}
            enabled={isShoppingEnabled}
            onChange={(checked) => handleVisibilityChange('shopping', checked)}
          />
          <ToggleItem
            label={t("tab_water") || "Acqua"}
            enabled={isWaterEnabled}
            onChange={(checked) => handleVisibilityChange('water', checked)}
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
            label={t("tab_sleep") || "Sonno"}
            enabled={isSleepEnabled}
            onChange={(checked) => handleVisibilityChange('sleep', checked)}
          />
          <ToggleItem
            label={t("tab_foods") || "Alimenti"}
            enabled={isFoodsEnabled}
            onChange={(checked) => handleVisibilityChange('foods', checked)}
          />
          <ToggleItem
            label={t("tab_hub") || "Hub Educativo"}
            enabled={isHubEnabled}
            onChange={(checked) => handleVisibilityChange('hub', checked)}
          />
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
            <div className="flex flex-wrap items-center gap-2">
              {Object.entries(ACCENT_COLORS).map(([key, color]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    if (key === "custom") {
                      setAccentColor("custom");
                    } else {
                      setAccentColor(key as 'default' | 'blue' | 'green' | 'purple' | 'orange' | 'red');
                      // Reset custom color when selecting a preset color
                      setCustomAccentColor(ACCENT_COLORS[key as 'default' | 'blue' | 'green' | 'purple' | 'orange' | 'red']);
                    }
                  }}
                  className={`w-10 h-10 rounded-lg border-2 transition-all cursor-pointer relative ${
                    accentColor === key
                      ? "border-(--text-h) scale-110 shadow-md"
                      : "border-transparent hover:border-(--border)"
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={t(`accent_${key}`)}
                  aria-pressed={accentColor === key}
                >
                  {accentColor === key && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-lg font-bold drop-shadow">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Clearer Custom Accent Color section without overlaps */}
          <div className="mt-3 p-3 bg-(--code-bg) border border-(--border) rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-(--text-h)">{t("settings_custom_color") || "Colore Personalizzato"}</span>
              <span className="text-[10px] text-(--text-m)">HEX format (#RRGGBB)</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customAccentColor && /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(customAccentColor) ? customAccentColor : '#aa3bff'}
                onChange={(e) => handleCustomColorChange(e, true)}
                className="w-12 h-10 rounded-lg border border-(--border) cursor-pointer bg-transparent p-1"
                aria-label={t("settings_custom_color")}
              />
              <input
                type="text"
                value={customAccentColor || ''}
                onChange={(e) => handleCustomColorChange(e)}
                placeholder="#FF5733"
                className="flex-1 px-3 py-2 text-xs bg-(--bg) border border-(--border) rounded-lg text-(--text) outline-none focus:border-(--accent) font-mono"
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
                    setCustomFontUrl("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap");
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
            <div className="mt-3 p-3 bg-(--code-bg) border border-(--border) rounded-xl space-y-2">
              <label className="block text-xs font-semibold text-(--text-h)">
                {t("settings_custom_font_url") || "URL Font Personalizzato (Google Fonts CSS)"}
              </label>
              <input
                type="url"
                value={customFontUrl}
                onChange={(e) => setCustomFontUrl(e.target.value)}
                placeholder="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap"
                className="w-full px-3 py-2 text-xs bg-(--bg) border border-(--border) rounded-lg text-(--text) outline-none focus:border-(--accent) font-mono"
              />
              <p className="text-[10px] text-(--text-m)">Inserisci l'URL completo del foglio di stile di Google Fonts o un link CSS valido.</p>
              <div className="pt-2 border-t border-(--border)">
                <label className="block text-xs font-semibold text-(--text-h) mb-1">
                  {t("settings_import_local_font") || "Importa Font Locale"}
                </label>
                <input
                  type="file"
                  accept=".ttf,.otf,.woff,.woff2"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        const dataUrl = event.target?.result as string;
                        setCustomFontUrl(dataUrl);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="block w-full text-xs text-(--text-m) file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-(--accent)/10 file:text-(--accent) hover:file:bg-(--accent)/20"
                />
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-(--text-m) mb-2">
            {t("settings_font_size")}
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                const currentVal = fontSize === 'custom' ? customFontSizeValue : (FONT_SIZES[fontSize as keyof typeof FONT_SIZES] || 1.0);
                const newVal = Math.max(0.6, Number((currentVal - 0.05).toFixed(2)));
                setFontSize('custom');
                setCustomFontSizeValue(newVal);
              }}
              className="w-8 h-8 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) flex items-center justify-center font-bold hover:bg-(--accent)/10 hover:border-(--accent) transition cursor-pointer"
              aria-label={t("decrease_font_size") || "Diminuisci dimensione font"}
            >
              -
            </button>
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
            <button
              type="button"
              onClick={() => {
                const currentVal = fontSize === 'custom' ? customFontSizeValue : (FONT_SIZES[fontSize as keyof typeof FONT_SIZES] || 1.0);
                const newVal = Math.min(MAX_FONT_SCALE, Number((currentVal + 0.05).toFixed(2)));
                setFontSize('custom');
                setCustomFontSizeValue(newVal);
              }}
              className="w-8 h-8 rounded-lg bg-(--code-bg) border border-(--border) text-(--text-h) flex items-center justify-center font-bold hover:bg-(--accent)/10 hover:border-(--accent) transition cursor-pointer"
              aria-label={t("increase_font_size") || "Aumenta dimensione font"}
            >
              +
            </button>
            <span className="text-xs font-mono text-(--text-m) w-12 text-right">
              {Math.round((fontSize === 'custom' ? customFontSizeValue : (FONT_SIZES[fontSize as keyof typeof FONT_SIZES] || 1.0)) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Logcat Debug Logs */}
      <div className="space-y-4 border-t border-(--border) pt-6">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-(--text-h) uppercase tracking-wide text-(--text-m)">
            {t("settings_debug") || "Logcat & Debug"}
          </h4>
          <span className="text-[10px] font-mono px-2 py-0.5 bg-(--accent)/10 text-(--accent) rounded-full">
            Live Logcat
          </span>
        </div>
        
  // Add one sample log entry to demonstrate the logcat output
  useEffect(() => {
    addLog('Sample log entry', 'info');
  }, [])

        <div className="space-y-3">
          <input
            type="text"
            placeholder={t("settings_filter_logs") || "Filter Logs..."}
            className="w-full px-3 py-2 text-xs bg-(--bg) border border-(--border) rounded-lg text-(--text) outline-none focus:border-(--accent)"
            value={logSearchQuery}
            onChange={(e) => setLogSearchQuery(e.target.value.toLowerCase())}
          />
          {/* Level filter pills */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'debug', 'info', 'warn', 'error'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLogLevelFilter(lvl)}
                className={`px-3 py-1 text-xs rounded-full border transition-all cursor-pointer ${
                  logLevelFilter === lvl
                    ? "bg-(--accent) border-(--accent) text-white"
                    : "bg-(--code-bg) border-(--border) text-(--text) hover:bg-(--accent)/10"
                }`}
                data-testid={`log-level-filter-${lvl}`}
              >
                {t(`log_level_${lvl}`)}
              </button>
            ))}
          </div>
          {/* Logcat output */}
          <div className="bg-black/95 text-green-400 border border-(--border) rounded-xl p-3 h-52 overflow-y-auto font-mono text-xs space-y-1 shadow-inner">
            {filteredLogs && filteredLogs.length > 0 ? (
              filteredLogs.map((log, i) => (
                <div key={log.id || i} className={`log-entry flex gap-2 leading-relaxed cursor-pointer ${log.level === 'error' ? 'text-red-400 font-bold' : log.level === 'warn' ? 'text-yellow-300' : log.level === 'debug' ? 'text-cyan-300' : 'text-green-400'}`} onClick={() => navigator.clipboard.writeText(log.message)}>
                  <span className="opacity-60 select-none">[{log.timestamp ? log.timestamp.split('T')[1]?.split('.')[0] || log.timestamp : '00:00:00'}]</span>
                  <span className="font-bold uppercase w-10 text-center select-none bg-white/10 rounded px-1">{log.level.slice(0, 1)}</span>
                  <span className="break-all" title="Click to copy">{log.message}{log.tag ? ` [${log.tag}]` : ''}</span>
                </div>
              ))
            ) : (
              <div className="text-gray-500 italic">{t("logcat_no_logs")}</div>
            )}
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={saveDebugLog}
              className="px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-(--accent)/10 hover:border-(--accent) transition cursor-pointer font-medium"
            >
              {t("settings_save_log") || "Salva"}
            </button>
            <button
              type="button"
              onClick={() => {
                const logText = filteredLogs.map(l => `[${l.timestamp}] [${l.level.toUpperCase()}] ${l.message}`).join('\n');
                if (navigator.share) {
                  navigator.share({ title: 'FoodMapper Log', text: logText }).catch(console.error);
                } else {
                  alert(t("settings_share_not_supported"));
                }
              }}
              className="px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-(--accent)/10 hover:border-(--accent) transition cursor-pointer font-medium"
            >
              {t("settings_share_log") || "Condividi"}
            </button>
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(filteredLogs.map(l => l.message).join('\n'))}
              className="px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-(--accent)/10 hover:border-(--accent) transition cursor-pointer font-medium"
            >
              {t("settings_copy_all") || "Copia Tutti"}
            </button>
            <button
              type="button"
              onClick={clearDebugLog}
              className="px-3 py-2 text-sm bg-(--code-bg) border border-(--border) rounded-lg text-(--text) hover:bg-red-500/10 hover:border-red-500 hover:text-red-500 transition cursor-pointer font-medium"
            >
              {t("settings_clear_log") || "Pulisci"}
            </button>
          </div>
        </div>
      </div>

      {/* Reset */}
      <div className="border-t border-(--border) pt-6">
        <button
          type="button"
          onClick={resetSettings}
          className="w-full px-3 py-2 text-sm bg-(--accent) text-white rounded-lg hover:bg-(--accent-hover) transition cursor-pointer font-medium shadow-md"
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