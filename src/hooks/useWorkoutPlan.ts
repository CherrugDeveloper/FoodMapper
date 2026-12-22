import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/useAppContext';
import type { NutritionalResults, UserData } from '../utils/nutritionEngine';
import {
  type EquipmentType,
  type EquipmentFilter,
  type WeeklyWorkoutPlan,
  type PlannedExercise,
  calculateWorkoutCalories,
  buildPersonalizedPlan,
  getAllExerciseIds,
  getExerciseById,
} from '../utils/workoutData';
import { type PlanGenerationApproach } from '../constants/workout';
import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { DEFAULT_ACTIVITIES } from '../utils/exerciseGifHelpers';
import { useSafeTranslation } from './useSafeTranslation';

const STORAGE_KEY = 'foodmapper_workout_v3';
const PLAN_STORAGE_KEY = 'foodmapper_workout_plan_v1';
const TOGGLE_STORAGE_KEY = 'foodmapper_toggles';
/** Override dei carichi stimati (kg) per ricorrenza giorno+esercizio.
 *  Chiave: `${day}::${exerciseId}`. Persiste tra le settimane così che il
 *  carico impostato dall'utente si propaghi alle settimane successive. */
const LOAD_OVERRIDES_KEY = 'foodmapper_workout_load_overrides_v1';

type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

interface DayPlan {
  day: DayKey;
  exerciseId: string;
  activity: string;
  duration: string;
  exercises?: PlannedExercise[];
  note?: string;
  excludedExerciseIds?: string[];
}

interface SavedPlan {
  plan: Record<DayKey, DayPlan>;
  filter?: EquipmentFilter;
}

// Helper per normalizzare il filtro dal localStorage (può essere "all", una stringa, o un array)
function normalizeFilter(saved: unknown): EquipmentFilter {
  if (saved === 'all' || saved === null || saved === undefined) {
    return 'all';
  }
  if (typeof saved === 'string') {
    // Singola attrezzatura salvata come stringa - converti in array
    if (isValidEquipmentType(saved)) {
      return [saved];
    }
    return 'all';
  }
  if (Array.isArray(saved)) {
    // Array di attrezzature - filtra solo i tipi validi
    // Un array vuoto è un valore valido: significa "nessun filtro applicato"
    // (l'utente ha usato "Deseleziona tutti"), quindi NON viene convertito in 'all'
    const validTypes = saved.filter((item): item is EquipmentType => isValidEquipmentType(item));
    return validTypes;
  }
  return 'all';
}

// Helper per validare un tipo di attrezzatura
function isValidEquipmentType(value: string): value is EquipmentType {
  const validTypes: EquipmentType[] = [
    'bodyweight', 'dumbbells', 'bands', 'machine', 'barbell',
    'kettlebell', 'pullup_bar', 'bench', 'cardio_machine'
  ];
  return validTypes.includes(value as EquipmentType);
}

// Interface now maps directly to UserData fields
export type WorkoutPlanSettings = {
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  goal: NonNullable<UserData['workoutGoal']>;
  preferences: NonNullable<UserData['workoutPreferences']>;
  equipment: NonNullable<UserData['workoutEquipment']>;
  daysPerWeek: NonNullable<UserData['workoutDaysPerWeek']>;
  sessionDurationMin: NonNullable<UserData['workoutSessionDurationMin']>;
  intensity: NonNullable<UserData['workoutIntensity']>;
  focusAreas: NonNullable<UserData['workoutFocusAreas']>;
  selectedCategories: string[]; // Filtri per categoria esercizi
  selectedMuscles: string[]; // Filtri per muscoli target
  compensateCalories: NonNullable<UserData['workoutCompensateCalories']>;
  planGenerationApproach: PlanGenerationApproach;
  weeks: number;
};

const DAYS: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const DEFAULT_SETTINGS: WorkoutPlanSettings = {
  activityLevel: 'sedentary',
  goal: 'health',
  preferences: [],
  equipment: [] as EquipmentType[],
  daysPerWeek: 3,
  sessionDurationMin: 30,
  intensity: 'moderate',
  focusAreas: [],
  selectedCategories: [],
  selectedMuscles: [],
  compensateCalories: false,
  planGenerationApproach: 'linear',
  weeks: 4,
};

function getExerciseActivity(t: (key: string, options?: Record<string, unknown>) => string, exerciseId: string): string {
  return t(`workout_${exerciseId}_activity`, { defaultValue: DEFAULT_ACTIVITIES[exerciseId] });
}

function getDefaultPlan(t?: (key: string, options?: Record<string, unknown>) => string): Record<DayKey, DayPlan> {
  const getActivity = t
    ? (id: string) => t(`workout_${id}_activity`, { defaultValue: DEFAULT_ACTIVITIES[id] })
    : (id: string) => DEFAULT_ACTIVITIES[id];

  return {
    mon: { day: 'mon', exerciseId: 'walk', activity: getActivity('walk'), duration: '30 min' },
    tue: { day: 'tue', exerciseId: 'squat', activity: getActivity('squat'), duration: '25 min' },
    wed: { day: 'wed', exerciseId: 'yoga', activity: getActivity('yoga'), duration: '30 min' },
    thu: { day: 'thu', exerciseId: 'pushup', activity: getActivity('pushup'), duration: '25 min' },
    fri: { day: 'fri', exerciseId: 'plank', activity: getActivity('plank'), duration: '20 min' },
    sat: { day: 'sat', exerciseId: 'swim', activity: getActivity('swim'), duration: '40 min' },
    sun: { day: 'sun', exerciseId: 'rest', activity: getActivity('rest'), duration: '15 min' }
  };
}

function suggestedDuration(exerciseId: string): string {
  const exercise = getExerciseById(exerciseId);
  if (!exercise) return '30 min';
  return `${exercise.recommendedDurationMin} min`;
}

function parseDuration(durationStr: string): number {
  if (!durationStr) return 30;

  const minMatch = durationStr.match(/(\d+(?:\.\d+)?)\s*min/i);
  if (minMatch) return parseFloat(minMatch[1]);

  const setsRepsMatch = durationStr.match(/(\d+)\s*[x×]\s*(\d+)/i);
  if (setsRepsMatch) {
    const sets = parseInt(setsRepsMatch[1], 10);
    return Math.max(5, sets * 2);
  }

  const secMatch = durationStr.match(/(\d+(?:\.\d+)?)\s*sec/i);
  if (secMatch) return parseFloat(secMatch[1]) / 60;

  const numMatch = durationStr.match(/^\d+(?:\.\d+)?$/);
  if (numMatch) return parseFloat(numMatch[1]);

  return 30;
}

function planToDayPlans(
  plan: WeeklyWorkoutPlan,
  t: (key: string, options?: Record<string, unknown>) => string
): Record<DayKey, DayPlan> {
  const newPlan: Record<DayKey, DayPlan> = {} as Record<DayKey, DayPlan>;
  DAYS.forEach(day => {
    const dayWorkout = plan.days[day];
    if (dayWorkout?.exercises?.length > 0) {
      const mainEx = dayWorkout.exercises[0];
      newPlan[day] = {
        day,
        exerciseId: mainEx.exerciseId,
        activity: getExerciseActivity(t, mainEx.exerciseId),
        duration: mainEx.durationMin ? `${mainEx.durationMin} min` : `${mainEx.sets} x ${mainEx.reps}`,
        exercises: dayWorkout.exercises,
      };
    } else {
      newPlan[day] = { day, exerciseId: 'rest', activity: getExerciseActivity(t, 'rest'), duration: '15 min' };
    }
  });
  return newPlan;
}

function buildSuggestedPlan(
  suggestion: { moreCardio: boolean; moreStrength: boolean; lowImpact: boolean },
  t: (key: string, options?: Record<string, unknown>) => string
): Record<DayKey, DayPlan> {
  const base = getDefaultPlan(t);

  const pick = (candidates: string[], day: DayKey) => {
    const id = candidates.find(ex => getExerciseById(ex)) ?? 'walk';
    const durationMin = parseDuration(suggestedDuration(id));
    return {
      ...base[day],
      exerciseId: id,
      activity: t(`workout_${id}_activity`, { defaultValue: DEFAULT_ACTIVITIES[id] }),
      duration: suggestedDuration(id),
      exercises: [{ exerciseId: id, durationMin, order: 0 }]
    };
  };

  let plan: Record<DayKey, DayPlan>;

  if (suggestion.lowImpact) {
    plan = {
      mon: pick(['walk', 'swim'], 'mon'),
      tue: pick(['yoga', 'plank'], 'tue'),
      wed: pick(['walk', 'free'], 'wed'),
      thu: pick(['yoga', 'plank'], 'thu'),
      fri: pick(['walk', 'swim'], 'fri'),
      sat: pick(['free', 'swim'], 'sat'),
      sun: pick(['rest', 'breathe'], 'sun')
    };
  } else if (suggestion.moreStrength && !suggestion.moreCardio) {
    plan = {
      mon: pick(['squat', 'lunge'], 'mon'),
      tue: pick(['pushup', 'row'], 'tue'),
      wed: pick(['biceps_curl', 'shoulder_press'], 'wed'),
      thu: pick(['squat', 'calf_raise'], 'thu'),
      fri: pick(['pushup', 'row'], 'fri'),
      sat: pick(['free', 'swim'], 'sat'),
      sun: pick(['rest', 'yoga'], 'sun')
    };
  } else if (suggestion.moreCardio && !suggestion.moreStrength) {
    plan = {
      mon: pick(['walk', 'swim'], 'mon'),
      tue: pick(['burpees', 'free'], 'tue'),
      wed: pick(['walk', 'swim'], 'wed'),
      thu: pick(['free', 'burpees'], 'thu'),
      fri: pick(['walk', 'swim'], 'fri'),
      sat: pick(['free', 'swim'], 'sat'),
      sun: pick(['rest', 'yoga'], 'sun')
    };
  } else {
    plan = {
      mon: pick(['walk', 'swim'], 'mon'),
      tue: pick(['squat', 'lunge'], 'tue'),
      wed: pick(['yoga', 'plank'], 'wed'),
      thu: pick(['pushup', 'row'], 'thu'),
      fri: pick(['biceps_curl', 'shoulder_press'], 'fri'),
      sat: pick(['free', 'swim'], 'sat'),
      sun: pick(['rest', 'yoga'], 'sun')
    };
  }

  return plan;
}

interface UseWorkoutPlanOptions {
  onNavigateToDiet?: () => void;
  onNavigateToCalculator?: () => void;
}

interface UseWorkoutPlanReturn {
  // State
  settings: WorkoutPlanSettings;
  filter: EquipmentFilter;
  workoutPlan: Record<DayKey, DayPlan>;
  currentDay: DayKey;
  showSettings: boolean;
  showFitnessApps: boolean;
  generatedPlan: WeeklyWorkoutPlan | null;
  suggestion: {
    moreCardio: boolean;
    moreStrength: boolean;
    lowImpact: boolean;
    reasonKey: string;
  };
  filteredExerciseIds: string[];
  weeklyCaloriesBurned: number;
  /** Indice settimana corrente (0-based). Navigazione tra le settimane del piano */
  weekIndex: number;
  /** Numero totale di settimane del piano (es. 4) */
  totalWeeks: number;
  /** Passa alla settimana precedente (torna all'ultima se sei sulla prima) */
  goToPreviousWeek: () => void;
  /** Passa alla settimana successiva (torna alla prima se sei sull'ultima) */
  goToNextWeek: () => void;
  /** Vai direttamente a una settimana specifica (0-based) */
  goToWeek: (index: number) => void;
  // Derived
  dayLabel: (day: DayKey) => string;
  equipmentOptions: { value: EquipmentType; label: string }[];
  // Toggle stati per abilitare/disabilitare
  isDietEnabled: boolean;
  setIsDietEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  isWorkoutEnabled: boolean;
  setIsWorkoutEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  // Actions
  setSettings: React.Dispatch<React.SetStateAction<WorkoutPlanSettings>>;
  setFilter: React.Dispatch<React.SetStateAction<EquipmentFilter>>;
  setWorkoutPlan: React.Dispatch<React.SetStateAction<Record<DayKey, DayPlan>>>;
  setCurrentDay: React.Dispatch<React.SetStateAction<DayKey>>;
  setShowSettings: React.Dispatch<React.SetStateAction<boolean>>;
  setShowFitnessApps: React.Dispatch<React.SetStateAction<boolean>>;
  setGeneratedPlan: React.Dispatch<React.SetStateAction<WeeklyWorkoutPlan | null>>;
  handleSettingChange: <K extends keyof WorkoutPlanSettings>(key: K, value: WorkoutPlanSettings[K]) => void;
  handleFilterChange: (nextFilter: EquipmentFilter) => void;
  handleExerciseChange: (day: DayKey, exerciseId: string) => void;
  handleAddExercise: (day: DayKey, exerciseId: string, prescription?: Partial<PlannedExercise>) => void;
  handleRemoveExercise: (day: DayKey, exerciseId: string) => void;
  handleDurationChange: (day: DayKey, duration: string) => void;
  handleNoteChange: (day: DayKey, note: string) => void;
  /** Aggiorna il carico stimato di un esercizio e lo propaga alle settimane successive */
  handleLoadChange: (day: DayKey, exerciseId: string, loadKg?: number) => void;
  handleExcludeExercise: (day: DayKey, exerciseId: string) => void;
  handleGoToDiet: () => void;
  handleGoToCalculator: () => void;
  generatePersonalizedPlan: () => void;
  computePersonalizedPlan: () => { dayPlans: Record<DayKey, DayPlan>; weeklyCaloriesBurned: number } | null;
  calcResults: NutritionalResults | null;
  userData: UserData | null;
}

export function useWorkoutPlan(options: UseWorkoutPlanOptions = {}): UseWorkoutPlanReturn {
  const { t } = useSafeTranslation();
  const navigate = useNavigate();
  const { calcResults, userData } = useAppContext();

  const handleGoToDiet = options.onNavigateToDiet ?? (() => navigate('/diet'));
  const handleGoToCalculator = options.onNavigateToCalculator ?? (() => navigate('/calc'));

  // Load settings from localStorage
  const [settings, setSettings] = useState<WorkoutPlanSettings>(() => {
    try {
      const saved = localStorage.getItem(PLAN_STORAGE_KEY);
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    if (userData) {
      return {
        ...DEFAULT_SETTINGS,
        activityLevel: userData.activityLevel ?? 'sedentary',
        goal: userData.workoutGoal ?? 'health',
        preferences: userData.workoutPreferences ?? [],
        equipment: userData.workoutEquipment ?? [],
        daysPerWeek: userData.workoutDaysPerWeek ?? 3,
        sessionDurationMin: userData.workoutSessionDurationMin ?? 30,
        intensity: userData.workoutIntensity ?? 'moderate',
        focusAreas: userData.workoutFocusAreas ?? [],
        compensateCalories: userData.workoutCompensateCalories ?? false,
        selectedCategories: userData.selectedCategories ?? [],
        selectedMuscles: userData.selectedMuscles ?? [],
        planGenerationApproach: userData.planGenerationApproach ?? DEFAULT_SETTINGS.planGenerationApproach,
        weeks: userData.workoutWeeks ?? DEFAULT_SETTINGS.weeks,
      };
    }
    return DEFAULT_SETTINGS;
  });

  // Sincronizza settings da userData
  useEffect(() => {
    if (userData) {
      setSettings(prev => ({
        ...prev,
        activityLevel: userData.activityLevel ?? prev.activityLevel,
        goal: userData.workoutGoal ?? prev.goal,
        preferences: userData.workoutPreferences ?? prev.preferences,
        equipment: userData.workoutEquipment ?? prev.equipment,
        daysPerWeek: userData.workoutDaysPerWeek ?? prev.daysPerWeek,
        sessionDurationMin: userData.workoutSessionDurationMin ?? prev.sessionDurationMin,
        intensity: userData.workoutIntensity ?? prev.intensity,
        focusAreas: userData.workoutFocusAreas ?? prev.focusAreas,
        compensateCalories: userData.workoutCompensateCalories ?? prev.compensateCalories,
        weeks: userData.workoutWeeks ?? prev.weeks,
        selectedCategories: userData.selectedCategories ?? prev.selectedCategories,
        selectedMuscles: userData.selectedMuscles ?? prev.selectedMuscles,
      }));
    }
  }, [userData]);

  // State for generated workout plan (for personalized/suggested plans)
  const [generatedPlan, setGeneratedPlan] = useState<WeeklyWorkoutPlan | null>(null);

  /** Override dei carichi stimati (kg), chiave `${day}::${exerciseId}`.
   *  Persiste tra le settimane così che il carico impostato dall'utente si
   *  propaghi alle ricorrenze future dello stesso giorno (es. lunedì → lunedì). */
  const [loadOverrides, setLoadOverrides] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(LOAD_OVERRIDES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed as Record<string, number>;
        }
      }
    } catch {
      // ignore
    }
    return {};
  });

  // Persiste gli override dei carichi in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOAD_OVERRIDES_KEY, JSON.stringify(loadOverrides));
    } catch (error) {
      console.error('Failed to save workout load overrides:', error);
    }
  }, [loadOverrides]);

  // Ref per leggere loadOverrides dentro il useEffect di rigenerazione
  // senza doverlo inserire nelle dipendenze (eviterebbe rigenerazioni a catena)
  const loadOverridesRef = useRef(loadOverrides);
  loadOverridesRef.current = loadOverrides;

  /** Applica gli override dei carichi ai dayPlans generati (copia immutabile). */
  const applyLoadOverrides = useCallback((plans: Record<DayKey, DayPlan>): Record<DayKey, DayPlan> => {
    const overrides = loadOverridesRef.current;
    if (!overrides || Object.keys(overrides).length === 0) return plans;
    const next: Record<DayKey, DayPlan> = { ...plans };
    DAYS.forEach(day => {
      const dayPlan = plans[day];
      const key = `${day}::${dayPlan.exerciseId}`;
      const load = overrides[key];
      if (load === undefined || !dayPlan.exercises) return;
      next[day] = {
        ...dayPlan,
        exercises: dayPlan.exercises.map(ex =>
          ex.exerciseId === dayPlan.exerciseId ? { ...ex, estimatedLoadKg: load } : ex
        ),
      };
    });
    return next;
  }, []);

  // Stato per la navigazione tra settimane del piano
  const [weekIndex, setWeekIndex] = useState(0);

  // Deriva il numero totale di settimane da settings.weeks (default 4)
  const totalWeeks = Math.max(1, settings.weeks);

  // Funzioni di navigazione settimana
  const goToPreviousWeek = useCallback(() => {
    setWeekIndex(prev => (prev - 1 + totalWeeks) % totalWeeks);
  }, [totalWeeks]);

  const goToNextWeek = useCallback(() => {
    setWeekIndex(prev => (prev + 1) % totalWeeks);
  }, [totalWeeks]);

  const goToWeek = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, totalWeeks - 1));
    setWeekIndex(clamped);
  }, [totalWeeks]);

  // Initialize workoutPlan with safe defaults, handling t being undefined during hydration
  // This prevents "Cannot read properties of undefined (reading 'length')" errors in React 19 Concurrent Mode
  const [workoutPlan, setWorkoutPlan] = useState<Record<DayKey, DayPlan>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SavedPlan;
        if (parsed.plan && DAYS.every(d => parsed.plan[d])) {
          return parsed.plan;
        }
      }
    } catch {
      // ignore
    }
    // Safe fallback: use untranslated defaults if t is undefined during hydration
    if (!t) {
      return getDefaultPlan((key) => key);
    }
    // Return default plan with translations
    return getDefaultPlan(t);
  });

  // Flag to track initial mount for avoiding unnecessary regenerations
  const isWorkoutInitialMountRef = useRef(true);

  // Rigenera il piano quando cambiano calcResults, userData o weekIndex
  // Usa direttamente i valori da userData per coerenza con il form
  useEffect(() => {
    if (isWorkoutInitialMountRef.current) {
      isWorkoutInitialMountRef.current = false;
      return;
    }
    if (!userData?.weightKg) return;
    
    const options = {
      activityLevel: userData.activityLevel ?? DEFAULT_SETTINGS.activityLevel,
      goal: userData.dietGoal === 'deficit' ? 'weight_loss' : userData.dietGoal === 'surplus' ? 'muscle_gain' : settings.goal,
      preferences: settings.preferences,
      equipment: settings.equipment,
      daysPerWeek: userData.workoutDaysPerWeek ?? settings.daysPerWeek,
      sessionDurationMin: userData.workoutSessionDurationMin ?? settings.sessionDurationMin,
      intensity: userData.workoutIntensity ?? settings.intensity,
      focusAreas: settings.focusAreas,
      weeks: userData.workoutWeeks ?? settings.weeks,
      weekIndex,
      selectedCategories: settings.selectedCategories,
      selectedMuscles: settings.selectedMuscles,
      planGenerationApproach: settings.planGenerationApproach,
    };
    const plan = buildPersonalizedPlan(options, t ?? ((key: string) => key), userData.weightKg);
    setGeneratedPlan(plan);
    setWorkoutPlan(() => planToDayPlans(plan, t ?? ((key: string) => key)));
  }, [calcResults, userData, t, settings, weekIndex]);

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save workout settings:', error);
    }
  }, [settings]);

  const [filter, setFilter] = useState<EquipmentFilter>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SavedPlan;
        if (parsed.filter !== undefined) {
          return normalizeFilter(parsed.filter);
        }
      }
    } catch {
      // ignore
    }
    return 'all';
  });

  const [currentDay, setCurrentDay] = useState<DayKey>('mon');
  const [showSettings, setShowSettings] = useState(false);
  const [showFitnessApps, setShowFitnessApps] = useState(true);

  // Nuovi stati per toggle abilitazione diet/workout
  const [isDietEnabled, setIsDietEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(TOGGLE_STORAGE_KEY);
      if (saved) return JSON.parse(saved).isDietEnabled;
    } catch (e) {
      console.warn('Failed to load diet toggle state', e);
    }
    return true;
  });
  const [isWorkoutEnabled, setIsWorkoutEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(TOGGLE_STORAGE_KEY);
      if (saved) return JSON.parse(saved).isWorkoutEnabled;
    } catch (e) {
      console.warn('Failed to load workout toggle state', e);
    }
    return true;
  });

  // Persist toggles
  useEffect(() => {
    try {
      localStorage.setItem(TOGGLE_STORAGE_KEY, JSON.stringify({ isDietEnabled, isWorkoutEnabled }));
    } catch (error) {
      console.error('Failed to save toggles:', error);
    }
  }, [isDietEnabled, isWorkoutEnabled]);


  const suggestion = useMemo(() => {
    if (!calcResults || !userData) {
      return {
        moreCardio: false,
        moreStrength: false,
        lowImpact: false,
        reasonKey: 'workout_suggestion_no_data'
      };
    }

    const goal = userData.dietGoal ?? 'maintenance';
    const activity = userData.activityLevel ?? 'sedentary';
    const bmi = userData.weightKg / ((userData.heightCm / 100) ** 2);

    if (goal === 'deficit') {
      return {
        moreCardio: true,
        moreStrength: false,
        lowImpact: bmi >= 30 || activity === 'sedentary',
        reasonKey: 'workout_suggestion_deficit'
      };
    }

    if (goal === 'surplus') {
      return {
        moreCardio: false,
        moreStrength: true,
        lowImpact: false,
        reasonKey: 'workout_suggestion_surplus'
      };
    }

    if (activity === 'sedentary') {
      return {
        moreCardio: true,
        moreStrength: false,
        lowImpact: true,
        reasonKey: 'workout_suggestion_sedentary'
      };
    }

    if (activity === 'very_active') {
      return {
        moreCardio: false,
        moreStrength: true,
        lowImpact: false,
        reasonKey: 'workout_suggestion_active'
      };
    }

    return {
      moreCardio: true,
      moreStrength: true,
      lowImpact: false,
      reasonKey: 'workout_suggestion_balanced'
    };
  }, [calcResults, userData]);

  const filteredExerciseIds = useMemo(() => {
    // Un array vuoto o 'all' significa nessun filtro (mostra tutti gli esercizi)
    const allIds = getAllExerciseIds();
    if (filter === 'all') return allIds;
    const equipmentArray = filter as EquipmentType[];
    // Se l'array è vuoto, mostriamo tutti gli esercizi (nessun filtro)
    if (equipmentArray.length === 0) return allIds;
    return allIds.filter(id =>
      getExerciseById(id)?.equipment.some(eq => equipmentArray.includes(eq))
    );
  }, [filter]);

  // Calculate calories burned for current plan - using ALL exercises in the plan
  const weeklyCaloriesBurned = useMemo(() => {
    if (!userData) return 0;
    const exercises: PlannedExercise[] = DAYS.flatMap(day => {
      const dayPlan = workoutPlan?.[day];
      if (!dayPlan) return [];
      // Include all exercises for this day, not just the main one
      const dayExercises = (dayPlan.exercises || [{ exerciseId: dayPlan.exerciseId, durationMin: parseDuration(dayPlan.duration), order: 0 }]);
      return dayExercises.map((ex, idx) => ({
        exerciseId: ex.exerciseId,
        durationMin: ex.durationMin ?? parseDuration(dayPlan.duration),
        order: ex.order ?? idx
      }));
    });
    return calculateWorkoutCalories(exercises, userData.weightKg);
  }, [workoutPlan, userData]);

  const filterRef = useRef(filter);
  filterRef.current = filter;

  const savePlan = useCallback((nextPlan: Record<DayKey, DayPlan>) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan: nextPlan, filter: filterRef.current }));
    } catch (error) {
      console.error('Failed to save workout plan:', error);
    }
  }, []);

  // Persist the filter when it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        plan: workoutPlan,
        filter
      }));
    } catch (error) {
      console.error('Failed to save workout filter:', error);
    }
  }, [filter, workoutPlan]);

  const updatePlan = useCallback((updater: (prev: Record<DayKey, DayPlan>) => Record<DayKey, DayPlan>) => {
    setWorkoutPlan(prev => updater(prev));
  }, []);

  useEffect(() => {
    savePlan(workoutPlan);
  }, [workoutPlan, savePlan]);

  const handleFilterChange = (nextFilter: EquipmentFilter) => {
    setFilter(nextFilter);
  };

  // Safe helper for translation functions in React 19 Concurrent Mode
  const safeGetExerciseActivity = (exerciseId: string): string => {
    if (!t) return DEFAULT_ACTIVITIES[exerciseId] ?? exerciseId;
    return getExerciseActivity(t, exerciseId);
  };

  const handleExerciseChange = (day: DayKey, exerciseId: string) => {
    updatePlan(prev => {
      const dayPlan = prev[day];
      const newExercises = dayPlan.exercises ? [...dayPlan.exercises] : [];
      const durationMin = parseDuration(suggestedDuration(exerciseId));

      // Update or create the main exercise (first in array)
      if (newExercises.length > 0) {
        newExercises[0] = { ...newExercises[0], exerciseId, durationMin };
      } else {
        newExercises.push({ exerciseId, durationMin, order: 0 });
      }

      return {
        ...prev,
        [day]: {
          ...dayPlan,
          exerciseId,
          activity: safeGetExerciseActivity(exerciseId),
          duration: suggestedDuration(exerciseId),
          exercises: newExercises
        }
      };
    });
  };

  // Aggiungi un esercizio alla giornata (aggiorna prescrizione se esiste già)
  const handleAddExercise = (day: DayKey, exerciseId: string, prescription?: Partial<PlannedExercise>) => {
    updatePlan(prev => {
      const currentPlan = prev[day];
      const existingExercises = currentPlan.exercises || [];
      
      // Check if exercise already exists
      const exists = existingExercises.some(ex => ex.exerciseId === exerciseId);
      
      if (exists) {
        // Update prescription if exists
        const updatedExercises = existingExercises.map(ex =>
          ex.exerciseId === exerciseId ? { ...ex, ...prescription } : ex
        );
        
        return {
          ...prev,
          [day]: {
            ...currentPlan,
            exercises: updatedExercises
          }
        };
      }
      
      // Add new exercise with prescription
      const newExercises = [...existingExercises, {
        exerciseId,
        order: existingExercises.length,
        durationMin: prescription?.durationMin,
        sets: prescription?.sets,
        reps: prescription?.reps,
        restSec: prescription?.restSec,
        holdSec: prescription?.holdSec,
        estimatedLoadKg: prescription?.estimatedLoadKg
      }];
      
      return {
        ...prev,
        [day]: {
          ...currentPlan,
          exercises: newExercises,
          // Ensure main exerciseId is synced with first exercise
          exerciseId: newExercises[0].exerciseId
        }
      };
    });
  };

  // Rimuovi un esercizio dalla giornata
  const handleRemoveExercise = (day: DayKey, exerciseId: string) => {
    updatePlan(prev => {
      const currentPlan = prev[day];
      const newExercises = (currentPlan.exercises || []).filter(ex => ex.exerciseId !== exerciseId);
      
      // Update the main exerciseId to first exercise or 'rest'
      const newMainExerciseId = newExercises.length > 0 ? newExercises[0]!.exerciseId : 'rest';
      
      return {
        ...prev,
        [day]: {
          ...currentPlan,
          exerciseId: newMainExerciseId,
          activity: newMainExerciseId === 'rest'
            ? safeGetExerciseActivity('rest')
            : safeGetExerciseActivity(newMainExerciseId),
          duration: newMainExerciseId === 'rest' ? '15 min' : suggestedDuration(newMainExerciseId),
          exercises: newExercises.length > 0
            ? [...newExercises.map((e, index) => ({ ...e, order: index }))]
            : [{ exerciseId: 'rest', durationMin: 15, order: 0 }]
        }
      };
    });
  };

  const handleDurationChange = (day: DayKey, duration: string) => {
    updatePlan(prev => ({
      ...prev,
      [day]: { ...prev[day], duration }
    }));
  };

  const handleNoteChange = (day: DayKey, note: string) => {
    updatePlan(prev => ({
      ...prev,
      [day]: { ...prev[day], note: note.trim() }
    }));
  };

  /** Aggiorna il carico stimato (kg) di un esercizio nella giornata corrente
   *  e lo registra nella mappa override così che si propaghi automaticamente
   *  alle ricorrenze future dello stesso giorno (es. lunedì → lunedì).
   *  Passare `undefined` rimuove l'override e ripristina il valore generato. */
  const handleLoadChange = (day: DayKey, exerciseId: string, loadKg: number | undefined) => {
    const key = `${day}::${exerciseId}`;

    setLoadOverrides(prev => {
      if (loadKg === undefined || Number.isNaN(loadKg)) {
        const rest = { ...prev };
        delete rest[key];
        return rest;
      }
      return { ...prev, [key]: loadKg };
    });

    updatePlan(prev => {
      const dayPlan = prev[day];
      if (!dayPlan?.exercises?.some(ex => ex.exerciseId === exerciseId)) return prev;
      const exercises = dayPlan.exercises.map(ex =>
        ex.exerciseId === exerciseId ? { ...ex, estimatedLoadKg: loadKg } : ex
      );
      return {
        ...prev,
        [day]: { ...dayPlan, exercises },
      };
    });
  };

  const handleExcludeExercise = (day: DayKey, exerciseId: string) => {
    updatePlan(prev => {
      const currentPlan = prev[day];
      const excluded = currentPlan.excludedExerciseIds || [];
      const isExcluded = excluded.includes(exerciseId);
      
      return {
        ...prev,
        [day]: {
          ...currentPlan,
          excludedExerciseIds: isExcluded
            ? excluded.filter(id => id !== exerciseId)
            : [...excluded, exerciseId]
        }
      };
    });
  };

  const handleSettingChange = <K extends keyof WorkoutPlanSettings>(key: K, value: WorkoutPlanSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  // Calcola (in modo sincrono) il piano personalizzato dalle impostazioni correnti
  // e le calorie bruciate associate — usato dal calcolo requisiti per evitare valori stale
  const computePersonalizedPlan = useCallback((): { dayPlans: Record<DayKey, DayPlan>; weeklyCaloriesBurned: number } | null => {
    if (!userData?.weightKg) return null;
    const options = {
      activityLevel: settings.activityLevel,
      goal: settings.goal,
      preferences: settings.preferences,
      equipment: settings.equipment,
      daysPerWeek: settings.daysPerWeek,
      sessionDurationMin: settings.sessionDurationMin,
      intensity: settings.intensity,
      focusAreas: settings.focusAreas,
      weeks: settings.weeks,
      weekIndex, // Usa lo stato weekIndex per la navigazione
      selectedCategories: settings.selectedCategories,
      selectedMuscles: settings.selectedMuscles,
      planGenerationApproach: settings.planGenerationApproach,
    };

    const plan = buildPersonalizedPlan(options, t ?? ((key: string) => key), userData.weightKg);
    const dayPlans = applyLoadOverrides(planToDayPlans(plan, t ?? ((key: string) => key)));

    const exercises: PlannedExercise[] = DAYS.flatMap(day => {
      const dayPlan = dayPlans[day];
      if (!dayPlan) return [];
      const dayExercises = (dayPlan.exercises || [{ exerciseId: dayPlan.exerciseId, durationMin: parseDuration(dayPlan.duration), order: 0 }]);
      return dayExercises.map((ex, idx) => ({
        exerciseId: ex.exerciseId,
        durationMin: ex.durationMin ?? parseDuration(dayPlan.duration),
        order: ex.order ?? idx
      }));
    });

    return {
      dayPlans,
      weeklyCaloriesBurned: calculateWorkoutCalories(exercises, userData.weightKg),
    };
  }, [settings, t, userData?.weightKg, weekIndex, applyLoadOverrides]);

  const generatePersonalizedPlan = () => {
    const result = computePersonalizedPlan();
    if (result) {
      setGeneratedPlan(null);
      updatePlan(() => result.dayPlans);
    }
  };

  // Safe dayLabel function for React 19 Concurrent Mode
  const dayLabel = (day: DayKey): string => t ? t(`days.${day}`, { defaultValue: day }) : day;

  const equipmentOptions: { value: EquipmentType; label: string }[] = useMemo(() => {
    // Safe fallback when t is undefined during React 19 Concurrent Mode rerenders
    if (!t) {
      return [
        { value: 'bodyweight', label: 'Bodyweight' },
        { value: 'dumbbells', label: 'Dumbbells' },
        { value: 'bands', label: 'Bands' },
        { value: 'barbell', label: 'Barbell' },
        { value: 'kettlebell', label: 'Kettlebell' },
        { value: 'pullup_bar', label: 'Pull-up bar' },
        { value: 'bench', label: 'Bench' },
        { value: 'machine', label: 'Machine' },
        { value: 'cardio_machine', label: 'Cardio machine' },
      ];
    }
    return [
      { value: 'bodyweight', label: t('workout_equip_bodyweight') },
      { value: 'dumbbells', label: t('workout_equip_dumbbells') },
      { value: 'bands', label: t('workout_equip_bands') },
      { value: 'barbell', label: t('workout_equip_barbell') },
      { value: 'kettlebell', label: t('workout_equip_kettlebell') },
      { value: 'pullup_bar', label: t('workout_equip_pullup_bar') },
      { value: 'bench', label: t('workout_equip_bench') },
      { value: 'machine', label: t('workout_equip_machine') },
      { value: 'cardio_machine', label: t('workout_equip_cardio_machine') },
    ];
  }, [t]);

  return {
    settings,
    filter,
    workoutPlan,
    currentDay,
    showSettings,
    showFitnessApps,
    generatedPlan,
    suggestion,
    filteredExerciseIds,
    weeklyCaloriesBurned,
    weekIndex,
    totalWeeks,
    goToPreviousWeek,
    goToNextWeek,
    goToWeek,
    dayLabel,
    equipmentOptions,
    setSettings,
    setFilter,
    setWorkoutPlan,
    setCurrentDay,
    setShowSettings,
    setShowFitnessApps,
    setGeneratedPlan,
    handleSettingChange,
    handleFilterChange,
    handleExerciseChange,
    handleAddExercise,
    handleRemoveExercise,
    handleDurationChange,
    handleNoteChange,
    handleLoadChange,
    handleExcludeExercise,
    handleGoToDiet,
    handleGoToCalculator,
    generatePersonalizedPlan,
    computePersonalizedPlan,
    calcResults,
    userData,
    // Nuovi valori esportati
    isDietEnabled,
    setIsDietEnabled,
    isWorkoutEnabled,
    setIsWorkoutEnabled,
  };
}

export type { DayKey, DayPlan, EquipmentFilter };
export { DEFAULT_SETTINGS, DAYS, getDefaultPlan, suggestedDuration, parseDuration, planToDayPlans, buildSuggestedPlan };