import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import type { InfoPopupKey } from '../InfoPopup';

interface EnableToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  infoKey: InfoPopupKey;
  className?: string;
}

/**
 * Componente Toggle riutilizzabile per abilitare/disabilitare funzionalità (Dieta/Workout).
 */
export const EnableToggle = ({
  checked,
  onChange,
  label,
  infoKey,
  className = ''
}: EnableToggleProps) => {
  const { t } = useSafeTranslation();
  
  // Helper per protezione t() in React 19 Concurrent Mode
  const safeLabel = t ? (t(label, { defaultValue: label }) ?? label) : label;
  
  return (
    <div className={`flex items-center justify-between p-3 rounded-xl border border-(--border) bg-(--bg) ${className}`}>
      <label className="flex items-center gap-3 cursor-pointer flex-1 min-w-0 group">
        <div className="relative inline-flex items-center">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only peer"
            aria-label={safeLabel}
          />
          <div className="w-11 h-6 bg-(--border) peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-(--accent)/30 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-(--accent)"></div>
        </div>
        <span className="text-sm font-semibold text-(--text-h) truncate group-hover:text-(--accent) transition-colors">
          {safeLabel}
        </span>
      </label>
      <InfoPopup infoKey={infoKey} className="shrink-0 ml-2" />
    </div>
  );
};
