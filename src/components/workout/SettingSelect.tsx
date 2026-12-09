import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import type { InfoPopupKey } from '../InfoPopup';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SettingSelectProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  infoKey?: InfoPopupKey;
  disabled?: boolean;
  fullWidth?: boolean;
  'aria-describedby'?: string;
  dataTestId?: string;
}

export function SettingSelect({
  id,
  label,
  value,
  options,
  onChange,
  infoKey,
  disabled = false,
  fullWidth = true,
  'aria-describedby': ariaDescribedBy,
  dataTestId
}: SettingSelectProps) {
  const { t } = useSafeTranslation();

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="setting-select">
      <label
        htmlFor={id}
        className={`flex items-center gap-2 text-sm font-medium text-(--text) ${!infoKey ? 'min-h-6 mb-1' : ''}`}
        aria-describedby={ariaDescribedBy}
      >
        {safeT(label, { defaultValue: label })}
        {infoKey && (
          <InfoPopup 
            infoKey={infoKey as InfoPopupKey}
            className="shrink-0 ml-1" 
            ariaLabel={safeT('info_popup_label', { defaultValue: 'Maggiori informazioni' })}
          />
        )}
      </label>
      <select
        id={id}
        data-testid={dataTestId}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={`w-full px-3 py-2 rounded-lg border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:ring-2 focus:ring-(--accent) appearance-none pr-10 ${fullWidth ? 'w-full' : ''}`}
        aria-describedby={ariaDescribedBy}
      >
        {options.map(option => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {safeT(option.label, { defaultValue: option.label })}
            {typeof option.label === 'string' && option.label.includes('min') && ' min'}
          </option>
        ))}
      </select>
    </div>
  );
}