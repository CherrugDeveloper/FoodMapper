import { useMemo } from 'react';
import { useAppContext } from '../context/useAppContext';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import type { UserData } from '../utils/nutritionEngine';
import { detectMedicationsWithBrands } from '../utils/medicationWarnings';
import MedicationSelector from './MedicationSelector';
import MedicationReminder from './MedicationReminder';

interface MedicationsTabSectionProps {
  title: string;
  children: React.ReactNode;
  info?: string;
}

function MedicationsTabSection({ title, children, info }: MedicationsTabSectionProps) {
  const { t } = useSafeTranslation();
  return (
    <section className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-xl font-bold text-(--text-h)">{t(title)}</h2>
        {info && (
          <span className="text-xs bg-blue-500/10 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full">
            {t(info)}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

export default function MedicationsPage() {
  const { t } = useSafeTranslation();
  const { userData, setUserData } = useAppContext();
  
  // Detect medications from the therapy text
  const detectedMeds = useMemo(() => {
    const therapyText = userData?.medications ?? '';
    return detectMedicationsWithBrands(therapyText);
  }, [userData?.medications]);

  const handleMedicationChange = (data: Partial<UserData>) => {
    if (!userData) return;
    const newData = { ...userData, ...data };
    setUserData(newData);
  };

  // Get active reminders
  const activeReminders = userData?.structuredMedications?.filter(m => m.key) ?? [];

  return (
    <div className="space-y-6">
      {/* Header with info banner */}
      <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
        <p className="text-sm text-blue-900 dark:text-blue-200">
          <span className="font-semibold">💊 Farmaci in terapia:</span> l'app segnala possibili interazioni con nutrienti, fibre o micronutrienti (es. assorbimento di ferro e calcio). Non sostituisce il parere del medico.
        </p>
      </div>

      {/* Terapia Farmacologica Section */}
      <MedicationsTabSection 
        title="medications_therapy_label" 
        info="medications_configured"
      >
        <MedicationSelector 
          formData={userData ?? {} as UserData} 
          onChange={handleMedicationChange} 
        />
      </MedicationsTabSection>

      {/* Avvertimenti sui Medicinali */}
      {detectedMeds.length > 0 && (
        <MedicationsTabSection title="calc_medications_warnings_title">
          <div className="space-y-3">
            {detectedMeds.map((med) => {
              const warningKey = `${med.key}_warning` as keyof typeof t;
              const warning = t(warningKey, { defaultValue: '' });
              if (warning) {
                return (
                  <div key={med.key} className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <p className="text-sm text-amber-900 dark:text-amber-200">
                      <strong>⚠️ {t(`medications.${med.key}`)}:</strong> {warning}
                    </p>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </MedicationsTabSection>
      )}

      {/* Promemoria Medicinali Section */}
      <MedicationsTabSection 
        title="med_reminder_title" 
        info="med_reminder_active"
      >
        <MedicationReminder />
      </MedicationsTabSection>

      {/* Active Reminders Summary */}
      {activeReminders.length > 0 && (
        <div className="p-3 rounded-xl bg-green-500/5 border border-green-500/20">
          <p className="text-sm text-green-900 dark:text-green-200">
            <strong>📋 {t('medications_configured')}:</strong> {activeReminders.length} {activeReminders.length === 1 ? 'terapia attiva' : 'terapie attive'}
          </p>
        </div>
      )}
    </div>
  );
}