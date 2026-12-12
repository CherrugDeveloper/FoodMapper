import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import type { InfoPopupKey } from '../InfoPopup';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  displayLabel?: string;
}

interface SettingSelectProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  infoKey?: InfoPopupKey;
  disabled?: boolean;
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

  // Filtra le opzioni escludendo il placeholder quando value non è vuoto
  const nonPlaceholderOptions = options.filter(opt => !(opt.disabled && !opt.value));
  const hasPlaceholder = options.some(opt => opt.disabled && !opt.value);
  const placeholderOption = options.find(opt => opt.disabled && !opt.value);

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
        className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none pr-10"
        aria-describedby={ariaDescribedBy}
      >
        {hasPlaceholder && value === '' && (
          <option key="placeholder" value="" disabled>
            {placeholderOption?.displayLabel 
              ?? safeT('common.select_option', { defaultValue: 'Seleziona...' })}
          </option>
        )}
        {nonPlaceholderOptions.map(option => (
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