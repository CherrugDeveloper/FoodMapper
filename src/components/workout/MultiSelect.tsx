import { useState, useRef, useEffect } from 'react';
import { useSafeTranslation } from '../../hooks/useSafeTranslation';
import InfoPopup from '../InfoPopup';
import type { InfoPopupKey } from '../InfoPopup';

interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface MultiSelectProps {
  id: string;
  label: string;
  options: MultiSelectOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  infoKey?: InfoPopupKey;
  className?: string;
  'aria-describedby'?: string;
  dataTestId?: string;
}

export function MultiSelect({
  id,
  label,
  options,
  selected,
  onChange,
  infoKey,
  className = '',
  'aria-describedby': ariaDescribedBy,
  dataTestId
}: MultiSelectProps) {
  const { t } = useSafeTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Helper per protezione t() in React 19 Concurrent Mode
  type SafeTOptions = { defaultValue?: string; returnObjects?: boolean; [key: string]: unknown };
  const safeT = (key: string, options?: SafeTOptions) => {
    if (!t) return options?.defaultValue ?? key;
    // Cast to any to avoid i18next's branded TFunction type issues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  const handleToggle = (value: string, checked: boolean) => {
    const newSelected = checked
      ? [...selected, value]
      : selected.filter(s => s !== value);
    onChange(newSelected);
  };

  const handleSelectAll = () => {
    const enabledOptions = options.filter(opt => !opt.disabled);
    const allEnabledSelected = enabledOptions.every(opt => selected.includes(opt.value));
    
    const newSelected = allEnabledSelected
      ? []  // Deseleziona tutti
      : enabledOptions.map(opt => opt.value);  // Seleziona tutti gli abilitati
    
    onChange(newSelected);
  };

  const enabledOptionsCount = options.filter(opt => !opt.disabled).length;
  const isAllEnabledSelected = enabledOptionsCount > 0 &&
    options.filter(opt => !opt.disabled).every(opt => selected.includes(opt.value));
  const isSelected = (value: string) => (selected ?? []).includes(value);
  const getDisplayLabel = () => {
    // Quando nessuna selezione, mostra un placeholder chiaro
    if (selected.length === 0) {
      return safeT('multi_select_empty', { defaultValue: 'Nessuna selezione' });
    }
    if (selected.length === 1) {
      const opt = options.find(o => o.value === selected[0]);
      return opt ? safeT(opt.label, { defaultValue: opt.label }) : selected[0];
    }
    if (isAllEnabledSelected) {
      return safeT('multi_select_all', { defaultValue: 'Tutti' });
    }
    // Mostra il conteggio delle selezioni quando ce ne sono molte
    if (selected.length > 3) {
      return `${selected.length} selezionati`;
    }
    const selectedLabels = selected.map(val => {
      const opt = options.find(o => o.value === val);
      return opt ? safeT(opt.label, { defaultValue: opt.label }) : val;
    });
    return selectedLabels.join(', ');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  // Chiudi dropdown quando si clicca fuori
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div 
      ref={dropdownRef}
      className={`multi-select ${className}`}
      data-testid={dataTestId}
      onKeyDown={handleKeyDown}
    >
      <label className="flex items-center gap-2 text-sm font-medium text-(--text) min-h-6 mb-1" htmlFor={id}>
        {safeT(label, { defaultValue: label })}
        {infoKey && (
          <InfoPopup 
            infoKey={infoKey as InfoPopupKey}
            className="shrink-0 ml-1" 
            ariaLabel={safeT('info_popup_label', { defaultValue: 'Maggiori informazioni' })}
          />
        )}
      </label>
      
      <div className="relative">
        <button
          type="button"
          id={id}
          onClick={() => setIsOpen(!isOpen)}
          className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) appearance-none pr-10 text-left flex justify-between items-center"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={id}
          aria-describedby={ariaDescribedBy}
        >
          <span className="truncate">{getDisplayLabel()}</span>
          <svg 
            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-(--bg) border border-(--border) rounded-lg shadow-lg max-h-60 overflow-y-auto">
            <div className="p-2 border-b border-(--border) flex justify-between items-center">
              <button
                type="button"
                onClick={handleSelectAll}
                className="text-xs text-(--accent) hover:text-(--accent-hover) font-medium"
              >
                {isAllEnabledSelected ? 'Deseleziona tutti' : 'Seleziona tutti'}
              </button>
            </div>
            <ul role="listbox" aria-multiselectable="true" className="max-h-48 overflow-y-auto">
              {options.map(option => {
                const checked = isSelected(option.value);
                
                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={checked}
                    className={
                      `p-2 cursor-pointer border-b border-(--border)/50 last:border-b-0 flex items-center gap-2 transition-colors ${
                        checked
                          ? 'bg-(--accent-bg) border-(--accent)'
                          : 'hover:bg-(--bg) hover:border-(--accent)'
                      }` + (option.disabled ? ' opacity-50 cursor-not-allowed' : '')
                    }
                    onClick={() => !option.disabled && handleToggle(option.value, !checked)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (!option.disabled) {
                          handleToggle(option.value, !checked);
                        }
                      }
                      if (e.key === 'Escape') {
                        setIsOpen(false);
                      }
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={option.disabled}
                      className="rounded border-(--border) text-(--accent) focus:ring-(--accent) w-4 h-4"
                      aria-label={safeT(option.label, { defaultValue: option.label })}
                    />
                    <span className="text-sm text-(--text-h) truncate">
                      {safeT(option.label, { defaultValue: option.label })}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}