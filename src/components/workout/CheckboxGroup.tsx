import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import type { InfoPopupKey } from '../InfoPopup';

interface CheckboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface CheckboxGroupProps {
  id: string;
  label: string;
  options: CheckboxOption[];
  selected: string[];
  onChange: (value: string, checked: boolean) => void;
  infoKey?: InfoPopupKey;
  className?: string;
  gridCols?: number;
  'aria-describedby'?: string;
  dataTestId?: string;
}

export function CheckboxGroup({
  id,
  label,
  options,
  selected,
  onChange,
  infoKey,
  className = '',
  gridCols = 4,
  'aria-describedby': ariaDescribedBy,
  dataTestId
}: CheckboxGroupProps) {
  const { t } = useSafeTranslation();

  const handleChange = (value: string, checked: boolean) => {
    onChange(value, checked);
  };

  const isSelected = (value: string) => (selected ?? []).includes(value);

  return (
    <div className={`checkbox-group ${className}`}>
      <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1" htmlFor={id}>
        {t(label, { defaultValue: label })}
        {infoKey && (
          <InfoPopup 
            infoKey={infoKey as InfoPopupKey}
            className="shrink-0 ml-1" 
            ariaLabel={t('info_popup_label', { defaultValue: 'Maggiori informazioni' })}
          />
        )}
      </label>
      <div 
        className={`flex flex-wrap gap-2 ${gridCols === 2 ? 'grid grid-cols-2' : gridCols >= 3 ? `grid ${gridCols > 4 ? `grid-cols-${gridCols}` : `grid-cols-${gridCols}`}` : ''}`}
        data-testid={dataTestId}
        aria-describedby={ariaDescribedBy}
      >
        {options.map(option => {
          const checked = isSelected(option.value);
          
          return (
            <label 
              key={option.value} 
              className="flex items-center gap-1.5 cursor-pointer"
              aria-label={t(option.label, { defaultValue: option.label })}
            >
              <input
                type="checkbox"
                checked={checked}
                disabled={option.disabled}
                onChange={(e) => handleChange(option.value, e.target.checked)}
                className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
                aria-describedby={ariaDescribedBy}
              />
              <span className="text-sm text-(--text)">
                {t(option.label, { defaultValue: option.label })}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}