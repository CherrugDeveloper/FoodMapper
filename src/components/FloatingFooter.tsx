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
  MIN_FONT_SCALE,
  MAX_FONT_SCALE,
} from "../context/AppContextTypes";
import type { FontSize } from "../context/AppContextTypes";

// Lazy load components that are also dynamically imported in App.tsx
const Changelog = lazy(() => import("./Changelog"));
const DeveloperCard = lazy(() => import("./DeveloperCard"));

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

function Modal({
  title,
  children,
  onClose,
  testId,
  showHeader = true,
}: ModalProps) {
  const { t } = useSafeTranslation();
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
            <h3 className="text-lg sm:text-xl font-bold text-(--text-h)">
              {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent)/10 transition-all cursor-pointer"
              aria-label={t("modal_close") || "Chiudi"}
            >
              ✕
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

interface SettingsViewProps {
  // onClose is not used - Modal handles closing via backdrop click
  onClose?: () => void;
}

function SettingsView(_props: SettingsViewProps) {
  const { t } = useSafeTranslation();
  const {
    isCalculatorEnabled,
    isDietEnabled,
    setDietEnabled,
    isWorkoutEnabled,
    setWorkoutEnabled,
    isMedicationEnabled,
    setMedicationEnabled,
    handleEnablementChange,
    isDiaryEnabled,
    setDiaryEnabled,
    isRecipesEnabled,
    setRecipesEnabled,
    isShoppingEnabled,
    setShoppingEnabled,
    isSleepEnabled,
    setSleepEnabled,
    isFoodsEnabled,
    setFoodsEnabled,
    isHubEnabled,
    setHubEnabled,
    isWaterEnabled,
    setWaterEnabled,
    handleVisibilityChange,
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
  } = useAppContext();

  // Handler per il cambiamento del colore custom
  const handleCustomColorChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const newColor = event.target.value;
    setCustomAccentColor(newColor);
    setAccentColor("custom");
  };

  // Handler per resettare il colore custom al valore default
  const handleResetCustomColor = () => {
    setCustomAccentColor(ACCENT_COLORS.default);
  };

  const [debugLog, setDebugLog] = useState<string[]>([]);
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [showTabSection, setShowTabSection] = useState(false);

  const toggleTab = useCallback(
    (tab: string) => {
      const timestamp = new Date().toISOString();
      const currentState =
        tab === "calculator"
          ? isCalculatorEnabled
          : tab === "diet"
            ? isDietEnabled
            : tab === "workout"
              ? isWorkoutEnabled
              : tab === "meds"
                ? isMedicationEnabled
                : tab === "diary"
                  ? isDiaryEnabled
                  : tab === "recipes"
                    ? isRecipesEnabled
                    : tab === "shopping"
                      ? isShoppingEnabled
                      : tab === "sleep"
                        ? isSleepEnabled
                        : tab === "foods"
                          ? isFoodsEnabled
                          : tab === "hub"
                            ? isHubEnabled
                            : false;
      const newState = !currentState;
      const newEntry = `[${timestamp}] [Toggle] ${tab}: ${newState ? t("settings_tab_enabled") : t("settings_tab_disabled")} (state prima: ${currentState})`;
      setDebugLog((prev) => [...prev.slice(-20), newEntry]);
    },
    [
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
    ],
  );

  const saveDebugLog = useCallback(() => {
    const header = `
=== FoodMapper Debug Log ===
Timestamp: ${new Date().toISOString()}
Version: ${import.meta.env.MODE}
Environment: ${import.meta.env.MODE === "production" ? "Production" : "Development"}
User-Agent: ${typeof navigator !== "undefined" ? navigator.userAgent : "N/A"}
Platform: ${typeof navigator !== "undefined" ? navigator.platform : "N/A"}
=============================

`;
    const logContent = header + debugLog.join("\n");
    navigator.clipboard.writeText(logContent).then(() => {
      alert(t("settings_log_copied") || "Log copiato negli appunti!");
    });
  }, [debugLog, t]);

  const clearDebugLog = useCallback(() => {
    setDebugLog([]);
  }, []);

  const handleThemeChange = useCallback(
    (newTheme: "light" | "dark" | "system") => {
      setTheme(newTheme);
      const root = document.documentElement;
      if (newTheme === "light") {
        root.classList.remove("dark");
        localStorage.setItem("foodmapper_theme", "light");
      } else if (newTheme === "dark") {
        root.classList.add("dark");
        localStorage.setItem("foodmapper_theme", "dark");
      } else {
        localStorage.removeItem("foodmapper_theme");
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
          root.classList.add("dark");
        } else {
          root.classList.remove("dark");
        }
      }
    },
    [],
  );

  // Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("foodmapper_theme") as
      "light" | "dark" | "system" | null;
    if (savedTheme && typeof window !== "undefined") {
      setTheme(savedTheme);
      handleThemeChange(savedTheme);
    }
  }, [handleThemeChange]);


  return (
    <div className="space-y-5 max-h-[85vh] overflow-y-auto">
      {/* Visibilità Tab - Accordion */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <button
          type="button"
          onClick={() => setShowTabSection(!showTabSection)}
          className="flex items-center justify-between w-full mb-3 text-left"
          aria-expanded={showTabSection}
        >
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>👁️</span> {t("settings_tab_visibility") || "Visibilità Tab"}
          </h5>
          <span
            className="text-xl transition-transform duration-300"
            style={{
              transform: showTabSection ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            ▼
          </span>
        </button>
        {showTabSection && (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_calculator") || "Calcolatore"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={isCalculatorEnabled}
                  onChange={() => {
                    handleEnablementChange("calculator", !isCalculatorEnabled);
                    toggleTab("calculator");
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isCalculatorEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isCalculatorEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_diet") || "Dieta"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDietEnabled}
                  onChange={() => {
                    setDietEnabled(!isDietEnabled);
                    toggleTab("diet");
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isDietEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isDietEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_workout") || "Allenamento"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isWorkoutEnabled}
                  onChange={() => {
                    setWorkoutEnabled(!isWorkoutEnabled);
                    toggleTab("workout");
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isWorkoutEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isWorkoutEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_meds") || "Farmaci"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isMedicationEnabled}
                  onChange={() => {
                    setMedicationEnabled(!isMedicationEnabled);
                    toggleTab("meds");
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isMedicationEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isMedicationEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_diary") || "Diario"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDiaryEnabled}
                  onChange={() => {
                    setDiaryEnabled(!isDiaryEnabled);
                    handleVisibilityChange("diary", !isDiaryEnabled);
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isDiaryEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isDiaryEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_recipes") || "Ricette"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isRecipesEnabled}
                  onChange={() => {
                    setRecipesEnabled(!isRecipesEnabled);
                    handleVisibilityChange("recipes", !isRecipesEnabled);
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isRecipesEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isRecipesEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_shopping") || "Spesa"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isShoppingEnabled}
                  onChange={() => {
                    setShoppingEnabled(!isShoppingEnabled);
                    handleVisibilityChange("shopping", !isShoppingEnabled);
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isShoppingEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isShoppingEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_sleep") || "Sonno"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSleepEnabled}
                  onChange={() => {
                    setSleepEnabled(!isSleepEnabled);
                    handleVisibilityChange("sleep", !isSleepEnabled);
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isSleepEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isSleepEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_foods") || "Cibi"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFoodsEnabled}
                  onChange={() => {
                    setFoodsEnabled(!isFoodsEnabled);
                    handleVisibilityChange("foods", !isFoodsEnabled);
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isFoodsEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isFoodsEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_hub") || "Hub"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isHubEnabled}
                  onChange={() => {
                    setHubEnabled(!isHubEnabled);
                    handleVisibilityChange("hub", !isHubEnabled);
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isHubEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isHubEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg)">
              <span className="text-sm font-medium text-(--text-h)">
                {t("tab_water") || "Acqua"}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isWaterEnabled}
                  onChange={() => {
                    setWaterEnabled(!isWaterEnabled);
                    handleVisibilityChange("water", !isWaterEnabled);
                  }}
                  className="sr-only peer"
                />
                <div
                  className={`w-11 h-6 rounded-full transition-colors ${isWaterEnabled ? "bg-(--accent)" : "bg-(--border)"} peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-lg transform transition-transform ${isWaterEnabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </div>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Log Debug */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>📝</span> {t("settings_debug_log") || "Log Debug"}
          </h5>
        </div>
        <div className="bg-(--code-bg) border border-(--border) rounded-lg p-3 mb-3 max-h-40 overflow-y-auto font-mono text-xs text-(--text)">
          {debugLog.length > 0 ? (
            debugLog.map((entry, idx) => (
              <div key={idx} className="whitespace-pre-wrap">
                {entry}
              </div>
            ))
          ) : (
            <p className="text-(--text) italic">
              {t("settings_no_events") || "Nessun evento da mostrare"}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={saveDebugLog}
            className="flex-1 px-3 py-2 rounded-xl bg-(--accent) text-white font-medium text-sm hover:opacity-90 transition-all cursor-pointer"
          >
            {t("settings_copy_log") || "Copia Log"}
          </button>
          <button
            type="button"
            onClick={clearDebugLog}
            className="flex-1 px-3 py-2 rounded-xl bg-(--code-bg) border border-(--border) text-(--text) font-medium text-sm hover:bg-(--accent)/10 transition-all cursor-pointer"
          >
            {t("settings_clear") || "Pulisci"}
          </button>
        </div>
      </div>

      {/* Tema */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>🎨</span> {t("settings_theme") || "Tema"}
          </h5>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {["light", "dark", "system"].map((tItem) => (
            <button
              key={tItem}
              type="button"
              onClick={() =>
                handleThemeChange(tItem as "light" | "dark" | "system")
              }
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                theme === tItem
                  ? "border-(--accent) bg-(--accent)/10"
                  : "border-(--border) bg-(--bg) hover:border-(--accent)"
              }`}
            >
              <span className="text-lg">
                {tItem === "light" ? "☀️" : tItem === "dark" ? "🌙" : "🔄"}
              </span>
              <span className="text-xs font-medium text-(--text-h) capitalize">
                {tItem}
              </span>
              {theme === tItem && (
                <span className="w-2 h-2 rounded-full bg-(--accent)"></span>
              )}
            </button>
          ))}
        </div>
        <p className="text-xs text-(--text) opacity-60 mt-3">
          {theme === "system"
            ? t("settings_theme_system_desc") ||
              "Seguici le impostazioni di sistema"
            : theme === "light"
              ? t("settings_theme_light_desc") || "Tema chiaro attivo"
              : t("settings_theme_dark_desc") || "Tema scuro attivo"}
        </p>
      </div>

      {/* Personalizzazione colore d'accento */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>🎯</span> {t("settings_accent_color") || "Colore d'accento"}
          </h5>
        </div>
        <p className="text-xs text-(--text) opacity-60 mb-3">
          {t("settings_accent_color_desc") ||
            "Scegli un colore per personalizzare gli elementi attivi dell'app."}
        </p>
        <div className="space-y-3">
          {/* Pulsanti colori preset */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Object.entries(ACCENT_COLORS)
              .filter(([key]) => key !== "custom")
              .map(([key, color]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    setAccentColor(key as keyof typeof ACCENT_COLORS)
                  }
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                    accentColor === key
                      ? "border-(--accent) bg-(--accent)/10 shadow-sm"
                      : "border-transparent bg-(--code-bg) hover:border-(--border)"
                  }`}
                  title={
                    t(`settings_color_${key}`) ||
                    `${key.charAt(0).toUpperCase() + key.slice(1)}`
                  }
                >
                  <div
                    className={`w-5 h-5 rounded-full border border-(--border) ${accentColor === key ? 'ring-2 ring-(--accent) ring-offset-2 ring-offset-(--code-bg)' : ''}`}
                    style={{ backgroundColor: color }}
                    aria-label={`${key} color`}
                  />
                  <span className="text-xs font-medium text-(--text-h) truncate">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </span>
                  {accentColor === key && (
                    <span className="ml-auto w-4 h-4 rounded-full bg-(--accent) text-white flex items-center justify-center text-[10px]">
                      ✓
                    </span>
                  )}
                </button>
              ))}
          </div>

          {/* Color picker personalizzato (sempre visibile per chiarezza) */}
          <div className={`p-4 rounded-xl border-2 transition-all ${
            accentColor === "custom"
              ? "border-(--accent) bg-(--accent)/10 shadow-sm"
              : "border-(--border) bg-(--code-bg)"
          }`}>
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={() => setAccentColor("custom")}
                className="flex items-center gap-2"
              >
                <div
                  className={`w-5 h-5 rounded-full border border-(--border) ${accentColor === "custom" ? 'ring-2 ring-(--accent) ring-offset-2 ring-offset-(--code-bg)' : ''}`}
                  style={{ backgroundColor: customAccentColor }}
                  aria-label="custom color"
                />
                <span className="text-xs font-medium text-(--text-h)">
                  {t("settings_color_custom") || "Colore personalizzato"}
                </span>
                {accentColor === "custom" && (
                  <span className="w-4 h-4 rounded-full bg-(--accent) text-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                )}
              </button>
              {accentColor === "custom" && (
                <button
                  type="button"
                  onClick={handleResetCustomColor}
                  className="text-xs text-(--text) opacity-60 hover:opacity-100 transition-colors"
                >
                  {t("settings_reset_action") || "Reset"}
                </button>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customAccentColor}
                onChange={handleCustomColorChange}
                className="w-10 h-10 rounded-lg cursor-pointer border-2 border-(--border) hover:border-(--accent) bg-transparent"
                aria-label="Seleziona colore personalizzato"
              />
              <div className="flex flex-col">
                <span className="text-xs text-(--text) font-mono">
                  {customAccentColor.toUpperCase()}
                </span>
                <span className="text-[10px] text-(--text) opacity-60">
                  {t("settings_custom_color_hint") || "Clicca per scegliere"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personalizzazione font */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>🔤</span> {t("settings_font") || "Font"}
          </h5>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-40 overflow-y-auto">
            {Object.entries(FONT_FAMILIES)
              .filter(([key]) => key !== "custom")
              .map(([key, font]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    setFontFamily(key as keyof typeof FONT_FAMILIES)
                  }
                  className={`flex flex-col items-start gap-1 p-3 rounded-xl border transition-all ${
                    fontFamily === key
                      ? "border-(--accent) bg-(--accent)/10"
                      : "border-(--border) bg-(--bg) hover:border-(--accent)"
                  }`}
                >
                  <span className="text-xs font-medium text-(--text-h) capitalize mb-1">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </span>
                  <style>{`
                  .font-preview-${key} { font-family: ${font}; }
                `}</style>
                  <span
                    className={`font-preview-${key} text-xs text-(--text) truncate w-full`}
                    style={{ fontFamily: font }}
                  >
                    {t("settings_font_preview") || "Anteprima font"}
                  </span>
                  {fontFamily === key && (
                    <span className="w-2 h-2 rounded-full bg-(--accent) mt-1"></span>
                  )}
                </button>
              ))}
          </div>
          {/* Font URL input per font custom */}
          <div className="pt-2 border-t border-(--border)">
            <label className="block text-xs font-medium text-(--text) mb-2">
              {t("settings_custom_font_url") || "URL Font Custom"}
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={customFontUrl}
                onChange={(e) => setCustomFontUrl(e.target.value)}
                placeholder={
                  t("settings_custom_font_url_placeholder") ||
                  "https://fonts.googleapis.com/css2?family=..."
                }
                className="flex-1 px-3 py-2 rounded-xl border border-(--border) bg-(--bg) text-(--text) text-xs focus:outline-none focus:ring-2 focus:ring-(--accent)"
              />
              <button
                type="button"
                onClick={() => setFontFamily("custom")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                  fontFamily === "custom"
                    ? "border-(--accent) bg-(--accent)/10"
                    : "border-(--border) bg-(--bg) hover:border-(--accent)"
                }`}
              >
                {t("settings_custom_font") || "Custom"}
                {fontFamily === "custom" && (
                  <span className="w-2 h-2 rounded-full bg-(--accent)"></span>
                )}
              </button>
            </div>
            {customFontUrl && (
              <p className="text-xs text-(--text) opacity-60 mt-1">
                {t("settings_custom_font_note") ||
                  "Inserisci l'URL CSS del font Google Fonts o URL @import"}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Dimensione font */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>🔎</span> {t("settings_font_size") || "Dimensione testo"}
          </h5>
          <span className="text-xs font-mono bg-(--bg) px-2 py-1 rounded border border-(--border) text-(--accent)">
            {customFontSizeValue.toFixed(2)}×
          </span>
        </div>

        <div className="space-y-6">
          {/* Slider granulare (Sempre visibile per "più libertà") */}
          <div className="p-4 rounded-xl border-2 border-(--accent) bg-(--accent)/5 shadow-sm space-y-4">
            <div className="flex justify-between items-center text-[10px] text-(--text) uppercase tracking-wider font-bold opacity-70">
              <span>{t("settings_font_size_smaller") || "Più piccolo"}</span>
              <span>{t("settings_font_size_larger") || "Più grande"}</span>
            </div>
            <input
              type="range"
              min={MIN_FONT_SCALE}
              max={MAX_FONT_SCALE}
              step={0.01}
              value={customFontSizeValue}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setCustomFontSizeValue(val);
                if (fontSize !== "custom") {
                  setFontSize("custom");
                }
              }}
              className="w-full h-3 bg-(--bg) rounded-lg appearance-none cursor-pointer accent-(--accent) border border-(--border) shadow-inner"
              aria-label={t("settings_font_size_custom_label") || "Regola dimensione testo"}
            />
            <div className="flex justify-center pt-1">
               <span className="text-xs font-bold text-(--accent) bg-white dark:bg-black px-3 py-1 rounded-full border border-(--accent)/30">
                  {customFontSizeValue.toFixed(2)}×
               </span>
            </div>
          </div>

          {/* Preset rapidi */}
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(FONT_SIZES)
              .filter(([key]) => key !== "custom")
              .map(([key, scale]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFontSize(key as FontSize);
                    setCustomFontSizeValue(scale);
                  }}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
                    fontSize === key
                      ? "border-(--accent) bg-(--accent)/10 shadow-sm ring-1 ring-(--accent)"
                      : "border-(--border) bg-(--bg) hover:border-(--border)"
                  }`}
                >
                  <span
                    className="text-(--text-h) font-bold leading-none"
                    style={{ fontSize: `${Math.max(0.8, scale * 1.2)}rem` }}
                    aria-hidden="true"
                  >
                    A
                  </span>
                  <span className="text-[10px] font-medium text-(--text) capitalize">
                    {key === "small"
                      ? t("settings_font_size_small") || "Piccolo"
                      : key === "medium"
                        ? t("settings_font_size_medium") || "Medio"
                        : t("settings_font_size_large") || "Grande"}
                  </span>
                </button>
              ))}
          </div>
        </div>

        <p className="text-xs text-(--text) opacity-60 mt-4 leading-relaxed">
          {t("settings_font_size_desc") ||
            "Regola la dimensione del testo in tutta l'app. Il valore viene salvato automaticamente."}
        </p>
      </div>

      {/* Ripristina impostazioni predefinite */}
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-sm font-semibold text-(--text-h) flex items-center gap-2">
            <span>↩️</span> {t("settings_reset") || "Ripristina impostazioni"}
          </h5>
        </div>
        <p className="text-xs text-(--text) opacity-70 mb-3">
          {t("settings_reset_desc") ||
            "Riporta tema, colore d'accento, font, dimensione del testo e visibilità delle tab ai valori predefiniti. I tuoi dati e il piano dieta non vengono modificati."}
        </p>
        <button
          type="button"
          onClick={() => {
            if (
              window.confirm(
                t("settings_reset_confirm") ||
                  "Ripristinare tutte le impostazioni ai valori predefiniti?",
              )
            ) {
              resetSettings();
            }
          }}
          className="w-full px-4 py-2.5 rounded-xl bg-(--accent) text-white font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
        >
          {t("settings_reset_button") || "Ripristina impostazioni predefinite"}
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
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  const handleChangelogClick = useCallback(() => {
    setShowMenu(false);
    setShowChangelog(true);
    onMarkChangelogSeen();
  }, [onMarkChangelogSeen]);

  const toggleMenu = useCallback(() => {
    setShowMenu((prev) => !prev);
  }, []);

  return (
    <>
      {/* FOB - Single Floating Action Button */}
      <div
        ref={fobRef}
        className="fixed bottom-6 right-6 z-50"
        data-testid="fob-button"
      >
        <button
          type="button"
          onClick={toggleMenu}
          className="w-16 h-16 rounded-full bg-(--accent) text-white flex items-center justify-center shadow-2xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer z-50"
          aria-label={
            showMenu
              ? t("menu_close") || "Chiudi menu"
              : t("menu_open") || "Apri menu"
          }
        >
          <span className="text-2xl font-bold transition-transform duration-300">
            {showMenu ? "✕" : "☰"}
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
        </div>
      )}

      {/* Modals */}
      {showChangelog && (
        <Modal
          title="📋 Changelog"
          onClose={() => setShowChangelog(false)}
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
          title="👨‍💻 Developer"
          onClose={() => setShowDeveloper(false)}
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
          title={`⚙️ ${t("settings_title") || "Impostazioni"}`}
          onClose={() => setShowSettings(false)}
          testId="settings-modal"
        >
          <SettingsView />
        </Modal>
      )}
    </>
  );
}
