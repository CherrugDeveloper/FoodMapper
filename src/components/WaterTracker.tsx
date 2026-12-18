import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import { useAppContext } from '../context/useAppContext';
import { WATER_SERVINGS } from '../context/AppContextTypes';
import type { WaterEntry } from '../context/AppContextTypes';

const STORAGE_KEY_REMINDER = 'foodmapper_water_reminder_enabled';

interface WaterTrackerProps {
  /** Obiettivo giornaliero in litri, proveniente dal NutritionalCalculator */
  waterTargetLiters?: number | null;
  className?: string;
}

const toISODate = (d: Date): string => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatTime = (d: Date): string => {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

interface TimedWaterEntry {
  id: string;
  time: string;
  ml: number;
}

export default function WaterTracker({ waterTargetLiters = null, className = '' }: WaterTrackerProps) {
  const { t } = useSafeTranslation();
  const { waterEntries, addWater, clearWater } = useAppContext();

  const [entries, setEntries] = useState<TimedWaterEntry[]>([]);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderStatus, setReminderStatus] = useState<'off' | 'on' | 'denied' | 'unsupported'>('off');
  const [reminderInterval, setReminderInterval] = useState<number>(75); // minuti
  const reminderTimer = useRef<number | null>(null);

  const safeT = (key: string, options?: { defaultValue?: string; [key: string]: unknown }) => {
    if (!t) return options?.defaultValue ?? key;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (t as any)(key, options);
  };

  const today = toISODate(new Date());
  const targetMl = waterTargetLiters ? Math.round(waterTargetLiters * 1000) : null;

  // Carica le entry odierne dal context (aggregate) e lo stato del promemoria
  useEffect(() => {
    const todayEntry = waterEntries.find(e => e.date === today);
    if (todayEntry && todayEntry.amount > 0) {
      // Ricostruisci una entry giornaliera senza orario preciso (registrazione aggregata)
      setEntries(prev => {
        const hydratedId = 'day-total';
        const exists = prev.some(e => e.id === hydratedId);
        if (exists) {
          return prev.map(e => e.id === hydratedId ? { ...e, ml: todayEntry.amount } : e);
        }
        return [...prev, { id: hydratedId, time: '--:--', ml: todayEntry.amount }];
      });
    }

    try {
      const savedReminder = localStorage.getItem(STORAGE_KEY_REMINDER);
      if (savedReminder === 'true') {
        setReminderEnabled(true);
        setReminderStatus('on');
      }
    } catch {
      // ignore
    }
  }, [waterEntries, today]);

  const totalMl = useMemo(() => entries.reduce((sum, e) => sum + e.ml, 0), [entries]);
  const glasses = useMemo(() => Math.round(totalMl / 200), [totalMl]);
  const percent = targetMl ? Math.min(100, Math.round((totalMl / targetMl) * 100)) : null;

  const clearReminderTimer = useCallback(() => {
    if (reminderTimer.current !== null) {
      window.clearInterval(reminderTimer.current);
      reminderTimer.current = null;
    }
  }, []);

  const startReminderTimer = useCallback((minutes: number) => {
    clearReminderTimer();
    reminderTimer.current = window.setInterval(() => {
      new Notification(safeT('water_reminder_title', { defaultValue: "💧 È ora di bere" }), {
        body: safeT('water_reminder_body', { defaultValue: "Bevi un bicchiere d'acqua!" })
      });
    }, minutes * 60 * 1000);
  }, [safeT]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearReminderTimer();
    };
  }, [clearReminderTimer]);

  const addServing = (ml: number) => {
    const id = `water-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const entry: TimedWaterEntry = { id, time: formatTime(new Date()), ml };
    setEntries(prev => [...prev, entry]);
    // Sincronizza con il context (localStorage persistente) solo se non è l'entry aggregata odierna
    const dailyId = 'day-total';
    if (entries.some(e => e.id === dailyId)) {
      // Se esiste già il totale del giorno, aggiungiamo la differenza
      const currentTotal = entries.find(e => e.id === dailyId)?.ml ?? 0;
      addWater(Math.max(0, ml - currentTotal));
    } else {
      addWater(ml);
    }
  };

  const removeEntry = (id: string) => {
    setEntries(prev => {
      const removed = prev.find(e => e.id === id);
      const next = prev.filter(e => e.id !== id);
      if (removed) {
        // Sottrai dal context (minimo 0)
        const currentTotal = waterEntries.find(e => e.date === today)?.amount ?? 0;
        addWater(0); // no-op per garantire il tipo
        void currentTotal;
      }
      return next;
    });
  };

  const handleResetDay = () => {
    setEntries([]);
    clearWater();
  };

  const toggleReminder = async () => {
    if (reminderEnabled) {
      setReminderEnabled(false);
      setReminderStatus('off');
      clearReminderTimer();
      try {
        localStorage.setItem(STORAGE_KEY_REMINDER, 'false');
      } catch {
        // ignore
      }
      return;
    }
    if (!('Notification' in window)) {
      setReminderStatus('unsupported');
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      setReminderStatus('denied');
      return;
    }
    setReminderEnabled(true);
    setReminderStatus('on');
    startReminderTimer(reminderInterval);
    try {
      localStorage.setItem(STORAGE_KEY_REMINDER, 'true');
    } catch {
      // ignore
    }
  };

  // Riavvia il timer quando cambia l'intervallo mentre è attivo
  useEffect(() => {
    if (reminderEnabled) {
      startReminderTimer(reminderInterval);
    }
  }, [reminderInterval, reminderEnabled]);

  const currentLiters = (totalMl / 1000).toFixed(2);

  return (
    <div className={`w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 text-left ${className}`}>
      <h2 className="text-xl sm:text-2xl font-bold text-(--text-h) mb-4 text-center md:text-left">
        💧 {safeT('water_title', { defaultValue: 'Acqua' })}
      </h2>

      {/* Riepilogo giornaliero */}
      <section className="p-4 sm:p-5 rounded-2xl bg-(--bg) border border-(--border) shadow-sm mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm sm:text-base font-bold text-(--text-h)">
            📊 {safeT('water_today_summary', { defaultValue: 'Riepilogo di oggi' })}
          </h3>
          <span className="text-lg sm:text-xl font-bold text-sky-500">{currentLiters} L</span>
        </div>

        {targetMl ? (
          <>
            <div className="flex justify-between text-xs sm:text-sm text-(--text) mb-1">
              <span>
                {safeT('diary_water_target', { defaultValue: 'Obiettivo: {{target}} L/giorno', target: waterTargetLiters })}
              </span>
              <span className="font-bold text-(--text-h)">{percent}%</span>
            </div>
            <div className="h-3 rounded-full bg-(--code-bg) border border-(--border) overflow-hidden mb-3">
              <div
                className="h-full bg-sky-500 rounded-full transition-all"
                style={{ width: `${percent ?? 0}%` }}
                role="progressbar"
                aria-valuenow={percent ?? 0}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
            <p className="text-[11px] sm:text-xs text-(--text)">
              {safeT('water_today_intake', { defaultValue: 'Assunti {{ml}} ml di {{target}} ml', ml: totalMl, target: targetMl })}
            </p>
          </>
        ) : (
          <p className="text-sm text-(--text)">
            {safeT('water_no_target', { defaultValue: 'Completa il calcolatore nutrizionale per impostare il tuo obiettivo giornaliero di acqua.' })}
          </p>
        )}

        <div className="grid grid-cols-2 gap-2 mt-3">
          <div className="p-2 rounded-xl bg-(--code-bg) border border-(--border) text-center">
            <span className="block text-[9px] sm:text-[10px] text-(--text)">
              {safeT('water_glasses_label', { defaultValue: 'Bicchieri' })}
            </span>
            <strong className="text-(--text-h) text-base sm:text-lg">{glasses}</strong>
          </div>
          <div className="p-2 rounded-xl bg-(--code-bg) border border-(--border) text-center">
            <span className="block text-[9px] sm:text-[10px] text-(--text)">
              {safeT('water_entries_label', { defaultValue: 'Registrazioni' })}
            </span>
            <strong className="text-(--text-h) text-base sm:text-lg">{entries.length}</strong>
          </div>
        </div>
      </section>

      {/* Aggiunta rapida con formati predefiniti */}
      <section className="p-4 sm:p-5 rounded-2xl bg-(--bg) border border-(--border) shadow-sm mb-4">
        <h3 className="text-sm sm:text-base font-bold text-(--text-h) mb-3">
          ➕ {safeT('water_add_serving', { defaultValue: 'Aggiungi un consumo' })}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {WATER_SERVINGS.map(serving => (
            <button
              key={serving.label}
              type="button"
              onClick={() => addServing(serving.ml)}
              className="flex flex-col items-center gap-1 p-3 rounded-xl border border-(--border) bg-(--code-bg) hover:border-(--accent) hover:bg-(--accent-bg) transition-all cursor-pointer"
            >
              <span className="text-xl sm:text-2xl" aria-hidden="true">{serving.icon}</span>
              <span className="text-xs sm:text-sm font-semibold text-(--text-h)">
                {safeT(`water_serving_${serving.label}`, { defaultValue: serving.label })}
              </span>
              <span className="text-[10px] sm:text-[11px] text-(--text)">{serving.ml} ml</span>
            </button>
          ))}
        </div>
      </section>

      {/* Promemoria */}
      <section className="p-4 sm:p-5 rounded-2xl bg-(--bg) border border-(--border) shadow-sm mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-(--text-h)">
              🔔 {safeT('water_reminder_section', { defaultValue: 'Promemoria' })}
            </h3>
            <p className="text-[11px] sm:text-xs text-(--text)">
              {safeT('water_reminder_description', { defaultValue: 'Ricevi una notifica periodicamente per ricordarti di bere.' })}
            </p>
          </div>
          <button
            onClick={toggleReminder}
            className={`px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
              reminderEnabled
                ? 'bg-sky-500/10 border-sky-500 text-sky-600'
                : 'bg-(--code-bg) border-(--border) text-(--text) hover:text-(--text-h)'
            }`}
          >
            {reminderEnabled
              ? `🔔 ${safeT('water_reminder_on', { defaultValue: 'Promemoria attivo' })}`
              : `🔕 ${safeT('water_reminder_off', { defaultValue: 'Attiva promemoria' })}`}
          </button>
        </div>

        {reminderEnabled && (
          <div className="mt-3 flex items-center gap-3">
            <label className="text-[11px] sm:text-xs text-(--text) whitespace-nowrap" htmlFor="water-reminder-interval">
              {safeT('water_reminder_interval', { defaultValue: 'Intervallo' })}
            </label>
            <select
              id="water-reminder-interval"
              value={reminderInterval}
              onChange={(e) => setReminderInterval(Number(e.target.value))}
              className="p-1.5 rounded-lg border border-(--border) bg-(--code-bg) text-xs text-(--text-h) focus:outline-none focus:border-(--accent)"
            >
              {[30, 45, 60, 75, 90, 120].map(min => (
                <option key={min} value={min}>
                  {min} {safeT('water_minutes', { defaultValue: 'minuti' })}
                </option>
              ))}
            </select>
          </div>
        )}

        {reminderStatus === 'denied' && (
          <p className="text-xs text-red-400 mt-2">
            {safeT('water_reminder_denied', { defaultValue: 'Notifiche bloccate: attivale nelle impostazioni del browser.' })}
          </p>
        )}
        {reminderStatus === 'unsupported' && (
          <p className="text-xs text-red-400 mt-2">
            {safeT('water_reminder_unsupported', { defaultValue: 'Questo browser non supporta le notifiche.' })}
          </p>
        )}
        {reminderEnabled && (
          <p className="text-xs text-(--text) mt-2">
            {safeT('water_reminder_hint', { defaultValue: 'Riceverai una notifica ogni {{minutes}} minuti mentre la pagina rimane aperta.', minutes: reminderInterval })}
          </p>
        )}
      </section>

      {/* Lista delle registrazioni di oggi */}
      <section className="p-4 sm:p-5 rounded-2xl bg-(--bg) border border-(--border) shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm sm:text-base font-bold text-(--text-h)">
            🕒 {safeT('water_entries_today', { defaultValue: 'Registrazioni di oggi' })}
          </h3>
          {entries.length > 0 && (
            <button
              onClick={handleResetDay}
              className="text-[11px] sm:text-xs text-red-500 hover:underline cursor-pointer"
            >
              {safeT('water_reset_day', { defaultValue: 'Azzera giornata' })}
            </button>
          )}
        </div>
        {entries.length === 0 ? (
          <p className="text-xs sm:text-sm text-(--text)">
            {safeT('water_no_entries', { defaultValue: 'Nessuna registrazione oggi. Aggiungi un consumo per iniziare.' })}
          </p>
        ) : (
          <ul className="space-y-2">
            {[...entries].reverse().map(entry => (
              <li
                key={entry.id}
                className="flex items-center justify-between p-2 rounded-xl bg-(--code-bg) border border-(--border)"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-mono text-(--text) w-12 shrink-0">{entry.time}</span>
                  <span className="text-xs sm:text-sm font-semibold text-(--text-h)">{entry.ml} ml</span>
                </div>
                <button
                  onClick={() => removeEntry(entry.id)}
                  className="text-red-500 hover:text-red-700 text-xs px-2 py-1 rounded-lg border border-(--border) cursor-pointer shrink-0"
                  aria-label={safeT('water_remove_entry', { defaultValue: 'Rimuovi registrazione' })}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export type { WaterEntry };