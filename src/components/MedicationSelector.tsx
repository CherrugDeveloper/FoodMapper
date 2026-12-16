import { useState, useMemo, useCallback } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import type { UserData } from '../utils/nutritionEngine';
import { MEDICATION_KEYWORDS, MEDICATION_KEYWORD_TO_BRAND, MEDICATION_ORDER, type MedicationKey, type StructuredMedication, detectMedicationsWithBrands } from '../utils/medicationWarnings';
import InfoPopup from './InfoPopup';

interface MedicationSelectorProps {
  formData: UserData;
  onChange: (data: Partial<UserData>) => void;
}

interface RecognizedMedication {
  key: MedicationKey;
  brand: string;
  matchedKeyword: string;
}

type SafeTOptions = { defaultValue?: string; [key: string]: unknown };
const safeT = (t: ((key: string, options?: SafeTOptions) => string) | undefined, key: string, options?: SafeTOptions) => {
  if (!t) return options?.defaultValue ?? key;
  return t(key, options);
};

export default function MedicationSelector({ formData, onChange }: MedicationSelectorProps) {
  const { t } = useSafeTranslation();

  const FREQUENCY_OPTIONS = useMemo(() => [
    { value: 'once_daily', label: 'med_freq_once_daily', defaultValue: '1 volta al giorno' },
    { value: 'twice_daily', label: 'med_freq_twice_daily', defaultValue: '2 volte al giorno' },
    { value: 'three_times_daily', label: 'med_freq_three_times_daily', defaultValue: '3 volte al giorno' },
    { value: 'four_times_daily', label: 'med_freq_four_times_daily', defaultValue: '4 volte al giorno' },
    { value: 'as_needed', label: 'med_freq_as_needed', defaultValue: 'quando necessario' },
  ], []);

  const UNIT_OPTIONS = useMemo(() => [
    { value: 'mg', label: 'unit_mg', defaultValue: 'mg' },
    { value: 'mcg', label: 'unit_mcg', defaultValue: 'mcg' },
    { value: 'UI', label: 'unit_ui', defaultValue: 'UI' },
  ], []);

  const [therapyText, setTherapyText] = useState(formData.medications ?? '');
  const [structuredMeds, setStructuredMeds] = useState<StructuredMedication[]>(formData.structuredMedications ?? []);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [showRecognitionModal, setShowRecognitionModal] = useState(false);
  const [recognizedMeds, setRecognizedMeds] = useState<RecognizedMedication[]>([]);
  const [currentRecognitionIndex, setCurrentRecognitionIndex] = useState(0);

  // Form state for adding/editing medication
  const [selectedMedKey, setSelectedMedKey] = useState<MedicationKey | null>(null);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [dose, setDose] = useState('');
  const [unit, setUnit] = useState<'mg' | 'mcg' | 'UI'>('mg');
  const [frequency, setFrequency] = useState<'once_daily' | 'twice_daily' | 'three_times_daily' | 'four_times_daily' | 'as_needed'>('once_daily');
  const [time, setTime] = useState('08:00');

  // Detect recognized medications from therapy text
  const detectedMeds = useMemo(() => {
    return detectMedicationsWithBrands(therapyText);
  }, [therapyText]);

  const brandsForSelected = useMemo(() => {
    if (!selectedMedKey || selectedMedKey === 'other') return [];
    const keywords = MEDICATION_KEYWORDS[selectedMedKey as Exclude<MedicationKey, 'other'>];
    if (!keywords) return [];
    const brands = new Set<string>();
    keywords.forEach(kw => {
      const brand = MEDICATION_KEYWORD_TO_BRAND.get(kw.toLowerCase());
      if (brand) brands.add(brand);
    });
    return Array.from(brands);
  }, [selectedMedKey]);

  const handleAddMedication = useCallback(() => {
    if (!selectedMedKey || !selectedBrand || !dose) return;

    const newMed: StructuredMedication = {
      key: selectedMedKey,
      brand: selectedBrand,
      dose: Number(dose),
      unit,
      frequency,
      time,
    };

    if (editingIndex !== null) {
      const updated = [...structuredMeds];
      updated[editingIndex] = newMed;
      setStructuredMeds(updated);
      onChange({ structuredMedications: updated });
      setEditingIndex(null);
    } else {
      const updated = [...structuredMeds, newMed];
      setStructuredMeds(updated);
      onChange({ structuredMedications: updated });
    }

    // Reset form
    setSelectedMedKey(null);
    setSelectedBrand('');
    setDose('');
    setUnit('mg');
    setFrequency('once_daily');
    setTime('08:00');
  }, [selectedMedKey, selectedBrand, dose, unit, frequency, time, editingIndex, structuredMeds, onChange]);

  const handleEditMedication = useCallback((index: number, med: StructuredMedication) => {
    setEditingIndex(index);
    setSelectedMedKey(med.key);
    setSelectedBrand(med.brand);
    setDose(String(med.dose));
    setUnit(med.unit);
    setFrequency(med.frequency);
    setTime(med.time);
  }, []);

  const handleRemoveMedication = useCallback((index: number) => {
    const updated = structuredMeds.filter((_, i) => i !== index);
    setStructuredMeds(updated);
    onChange({ structuredMedications: updated });
    if (editingIndex === index) {
      setEditingIndex(null);
      setSelectedMedKey(null);
      setSelectedBrand('');
      setDose('');
      setUnit('mg');
      setFrequency('once_daily');
      setTime('08:00');
    }
  }, [structuredMeds, editingIndex, onChange]);

  // Clear the therapy text box (used after the recognition flow completes)
  const clearTherapyText = useCallback(() => {
    setTherapyText('');
    onChange({ medications: '' });
  }, [onChange]);

  const handleRecognitionSave = useCallback(() => {
    const med = recognizedMeds[currentRecognitionIndex];
    if (!med) return;

    // Pre-fill form with recognized medication
    setSelectedMedKey(med.key);
    setSelectedBrand(med.brand);
    setDose(''); // User needs to enter dose
    setUnit('mg');
    setFrequency('once_daily');
    setTime('08:00');
    setEditingIndex(null);
    setShowRecognitionModal(false);
  }, [recognizedMeds, currentRecognitionIndex]);

  const handleRecognitionSaveAndAdd = useCallback(() => {
    const med = recognizedMeds[currentRecognitionIndex];
    if (!med) return;

    // Ask for notification permission
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }

    // Add medication directly with default values
    const newMed: StructuredMedication = {
      key: med.key,
      brand: med.brand,
      dose: 0, // User needs to set the dose
      unit: 'mg',
      frequency: 'once_daily',
      time: '08:00'
    };

    const updated = [...structuredMeds, newMed];
    setStructuredMeds(updated);
    onChange({ structuredMedications: updated });

    // Reset form for next medication
    setSelectedMedKey(null);
    setSelectedBrand('');
    setDose('');
    setUnit('mg');
    setFrequency('once_daily');
    setTime('08:00');
    setEditingIndex(null);

    // Move to next medication in recognition flow
    if (currentRecognitionIndex < recognizedMeds.length - 1) {
      setCurrentRecognitionIndex(prev => prev + 1);
    } else {
      setShowRecognitionModal(false);
      setRecognizedMeds([]);
      setCurrentRecognitionIndex(0);
      clearTherapyText();
    }
  }, [recognizedMeds, currentRecognitionIndex, structuredMeds, onChange, clearTherapyText]);

  const handleRecognitionSkip = useCallback(() => {
    if (recognizedMeds.length > 0 && currentRecognitionIndex < recognizedMeds.length - 1) {
      setCurrentRecognitionIndex(prev => prev + 1);
    } else {
      setShowRecognitionModal(false);
      setRecognizedMeds([]);
      setCurrentRecognitionIndex(0);
      clearTherapyText();
    }
  }, [currentRecognitionIndex, recognizedMeds.length, clearTherapyText]);

  const handleTherapyTextChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setTherapyText(value);
    onChange({ medications: value });
  }, [onChange]);

  // Initialize the recognition modal flow with detected medications
  const handleStartRecognition = useCallback(() => {
    const fromDetection = detectedMeds
      .filter(m => m.key !== 'other')
      .map(m => ({
        key: m.key,
        brand: m.matchedBrands.length > 0 ? m.matchedBrands[0] : '',
        matchedKeyword: m.key
      }));

    if (fromDetection.length === 0) return;

    setRecognizedMeds(fromDetection);
    setCurrentRecognitionIndex(0);
    setShowRecognitionModal(true);
  }, [detectedMeds]);

  const renderUnitOptions = () => UNIT_OPTIONS.map(u => (
    <option key={u.value} value={u.value}>
      {safeT(t, u.label, { defaultValue: u.defaultValue })}
    </option>
  ));

  const renderMedicationKeyOptions = () => MEDICATION_ORDER.filter(k => k !== 'other').map(key => (
    <option key={key} value={key}>
      {safeT(t, `medications.${key}`)}
    </option>
  ));

  const renderDetectedMedsList = () => {
    if ((detectedMeds?.length ?? 0) === 0 || !detectedMeds?.some(m => m.key !== 'other')) return null;

    const medsToShow = detectedMeds.filter(m => m.key !== 'other');

    return (
      <div className="mt-2 p-3 rounded-xl bg-blue-500/5 border border-blue-500/20">
        <h4 className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">
          {safeT(t, 'medications_detected')}
        </h4>
        <ul className="space-y-1">
          {medsToShow.map(med => (
            <li key={med.key} className="text-xs text-(--text)">
              <strong className="text-(--text-h)">
                {safeT(t, `medications.${med.key}`)}
              </strong>
              {med.matchedBrands?.length > 0 && (
                <span className="ml-1 text-(--text)">
                  ({med.matchedBrands.join(', ')})
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const renderStructuredMedsList = () => {
    if ((structuredMeds?.length ?? 0) === 0) return null;

    return (
      <div className="shrink-0 mt-2">
        <h4 className="text-sm font-bold text-(--text-h) mb-2">
          {safeT(t, 'medications_configured')}
        </h4>
        <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {structuredMeds.map((med, index) => (
            <li key={index} className="p-3 rounded-xl bg-(--code-bg) border border-(--border) flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-(--text-h)">
                    {safeT(t, `medications.${med.key}`)}
                  </span>
                  <span className="text-xs text-(--text) bg-(--bg) px-2 py-0.5 rounded">{med.brand}</span>
                  <span className="text-xs text-(--text) bg-(--bg) px-2 py-0.5 rounded">{med.dose} {med.unit}</span>
                  <span className="text-xs text-(--text) bg-(--bg) px-2 py-0.5 rounded">
                    {safeT(t, `med_freq_${med.frequency}`)}
                  </span>
                  <span className="text-xs text-(--text) bg-(--bg) px-2 py-0.5 rounded">🕐 {med.time}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleEditMedication(index, med)}
                  className="px-3 py-2 rounded-lg bg-(--accent-bg) border border-(--accent) text-(--accent) text-xs font-medium hover:bg-(--accent) hover:text-white transition-all cursor-pointer min-h-11"
                >
                  {safeT(t, 'medication_edit')}
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveMedication(index)}
                  aria-label={safeT(t, 'medication_remove')}
                  title={safeT(t, 'medication_remove')}
                  className="w-11 h-11 flex items-center justify-center rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-lg font-bold leading-none hover:bg-red-500/20 transition-all cursor-pointer"
                >
                  ×
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const renderEditMedForm = () => {
    if (!editingIndex && !selectedMedKey) return null;

    return (
      <div className="shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-3 bg-(--code-bg) rounded-xl border border-(--border)">
        <div>
          <label className="block text-xs font-medium text-(--text) mb-1">
            {safeT(t, 'medication_key')}
          </label>
          <select
            value={selectedMedKey || ''}
            onChange={(e) => {
              const key = e.target.value as MedicationKey;
              setSelectedMedKey(key || null);
              setSelectedBrand('');
            }}
            className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none"
          >
            <option value="">
              {safeT(t, 'medication_select')}
            </option>
            {renderMedicationKeyOptions()}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-(--text) mb-1">
            {safeT(t, 'medication_brand')}
          </label>
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none"
          >
            <option value="">
              {safeT(t, 'medication_brand_select')}
            </option>
            {brandsForSelected.map((brand, i) => (
              <option key={i} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-(--text) mb-1">
            {safeT(t, 'medication_dose')}
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={dose}
              onChange={(e) => setDose(e.target.value)}
              placeholder={safeT(t, 'medication_dose_placeholder', { defaultValue: 'Inserisci la dose' })}
              className="flex-1 min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base"
              min="0"
              step="0.1"
            />
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as 'mg' | 'mcg' | 'UI')}
              className="w-24 min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none"
            >
              {renderUnitOptions()}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-(--text) mb-1">
            {safeT(t, 'medication_frequency')}
          </label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as typeof frequency)}
            className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none"
          >
            {FREQUENCY_OPTIONS.map(f => (
              <option key={f.value} value={f.value}>
                {safeT(t, f.label, { defaultValue: f.defaultValue })}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <label className="block text-xs font-medium text-(--text) mb-1">
            {safeT(t, 'medication_time')}
          </label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base"
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-3 flex gap-2 pt-2">
          <button
            type="button"
            onClick={handleAddMedication}
            className="flex-1 px-4 py-3 rounded-xl bg-(--accent) text-white font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer min-h-11"
          >
            {editingIndex !== null ? safeT(t, 'medication_update') : safeT(t, 'medication_add')}
          </button>
          {editingIndex !== null && (
            <button
              type="button"
              onClick={() => {
                setEditingIndex(null);
                setSelectedMedKey(null);
                setSelectedBrand('');
                setDose('');
                setUnit('mg');
                setFrequency('once_daily');
                setTime('08:00');
              }}
              className="px-4 py-3 rounded-xl bg-(--code-bg) border border-(--border) text-(--text) font-semibold text-sm hover:border-(--accent) hover:text-(--accent) active:scale-[0.99] transition-all cursor-pointer min-h-11"
            >
              {safeT(t, 'medication_cancel')}
            </button>
          )}
        </div>
      </div>
    );
  };

  // Helper to get currently recognized medication for modal
  const currentDetectedMed = recognizedMeds[currentRecognitionIndex];

  return (
    <div className="space-y-4">
      {/* Therapy text input with guided help */}
      <div className="shrink-0">
        <label className="flex items-center text-sm font-medium text-(--text) mb-1">
          <span>
            {safeT(t, 'medications_therapy_label', { defaultValue: 'Terapia da descrivere' })}
          </span>
          <span
            onClick={(e) => { e.stopPropagation(); }}
            onPointerDown={(e) => { e.stopPropagation(); }}
            className="inline-flex shrink-0"
          >
            <InfoPopup infoKey="medications" className="shrink-0" buttonClassName="text-(--text) hover:text-(--accent)" />
          </span>
        </label>
        <textarea
          name="medications"
          value={therapyText}
          onChange={handleTherapyTextChange}
          rows={3}
          placeholder={safeT(t, 'medications_therapy_placeholder', { defaultValue: 'Inserisci la tua terapia...' })}
          className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--code-bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base resize-none"
        />
      </div>

      {/* Simple recognition button - large touch target */}
      <div className="mt-2 flex justify-start">
        <button
          type="button"
          onClick={handleStartRecognition}
          disabled={detectedMeds.filter(m => m.key !== 'other').length === 0}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer min-h-11 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {safeT(t, 'medication_recognition_button', { defaultValue: 'Riconosci farmaci' })}
        </button>
      </div>

      {/* Recognition Modal - simplified for usability */}
      {showRecognitionModal && recognizedMeds.length > 0 && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => handleRecognitionSkip()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="recognition-modal-title"
        >
          <div
            className="relative max-w-md w-full p-6 rounded-2xl bg-(--bg) border border-(--border) shadow-2xl text-left text-(--text-h)"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="recognition-modal-title" className="text-lg font-bold text-(--text-h) mb-4">
              {safeT(t, 'medication_recognition_title', { defaultValue: 'Riconoscimento farmaci' })}
            </h3>
            <div className="space-y-3 mb-4">
              <p className="text-sm text-(--text)">
                {safeT(t, 'medication_recognition_text', {
                  medication: safeT(t, `medications.${currentDetectedMed.key}`, { defaultValue: 'Farmaco' }),
                  brand: currentDetectedMed.brand ?? ''
                })}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-(--code-bg) rounded-xl border border-(--border)">
                <div>
                  <label className="block text-xs font-medium text-(--text) mb-1">
                    {safeT(t, 'medication_dose', { defaultValue: 'Dose' })}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={dose}
                      onChange={(e) => setDose(e.target.value)}
                      placeholder={safeT(t, 'medication_dose_placeholder', { defaultValue: 'Inserisci la dose' })}
                      className="flex-1 min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base"
                      min="0"
                      step="0.1"
                    />
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value as 'mg' | 'mcg' | 'UI')}
                      className="w-24 min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none"
                    >
                      {renderUnitOptions()}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-(--text) mb-1">
                    {safeT(t, 'medication_frequency', { defaultValue: 'Frequenza' })}
                  </label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as typeof frequency)}
                    className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base appearance-none"
                  >
                    {FREQUENCY_OPTIONS.map(f => (
                      <option key={f.value} value={f.value}>
                        {safeT(t, f.label, { defaultValue: f.defaultValue })}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-(--text) mb-1">
                    {safeT(t, 'medication_time', { defaultValue: 'Ora' })}
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full min-h-11 p-3 rounded-xl border border-(--border) bg-(--bg) text-(--text-h) focus:outline-none focus:border-(--accent) text-base"
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                type="button"
                onClick={handleRecognitionSave}
                className="flex-1 px-4 py-3 rounded-xl bg-(--accent) text-white font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer min-h-11"
              >
                {safeT(t, 'medication_save', { defaultValue: 'Salva' })}
              </button>
              <button
                type="button"
                onClick={handleRecognitionSaveAndAdd}
                className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer min-h-11"
              >
                {safeT(t, 'medication_save_and_notify', { defaultValue: 'Salva e notifica' })}
              </button>
              <button
                type="button"
                onClick={handleRecognitionSkip}
                className="px-4 py-3 rounded-xl bg-(--code-bg) border border-(--border) text-(--text) font-semibold text-sm hover:border-(--accent) hover:text-(--accent) active:scale-[0.99] transition-all cursor-pointer min-h-11"
              >
                {safeT(t, 'medication_skip', { defaultValue: 'Salta' })}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit/Add medication form */}
      {renderEditMedForm()}

      {/* List of configured medications */}
      {renderStructuredMedsList()}

      {/* Detected medications info (read-only) */}
      {renderDetectedMedsList()}
    </div>
  );
}