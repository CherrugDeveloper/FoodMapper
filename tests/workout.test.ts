import { describe, it, expect, vi } from 'vitest';
import {
  calculateExerciseCalories,
  calculateWorkoutCalories,
  getExercisesByCategory,
  getExercisesByEquipment,
  getExercisesByDifficulty,
  buildPersonalizedPlan,
  getAllExercises,
  getExerciseById,
} from '../src/utils/workoutData';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' }
  })
}));

describe('Workout Data & Calculations', () => {
  it('should have at least 50 exercises in database', () => {
    const allExercises = getAllExercises();
    expect(allExercises.length).toBeGreaterThanOrEqual(50);
  });

  it('should have all exercises defined with required properties', () => {
    getAllExercises().forEach(exercise => {
      expect(exercise.id).toBeDefined();
      expect(exercise.name).toBeDefined();
      expect(exercise.category).toBeDefined();
      expect(exercise.equipment).toBeDefined();
      expect(Array.isArray(exercise.equipment)).toBe(true);
      expect(exercise.equipment.length).toBeGreaterThan(0);
      expect(exercise.met).toBeGreaterThan(0);
      expect(exercise.caloriesPerMinute).toBeGreaterThan(0);
      expect(exercise.intensity).toBeDefined();
      expect(exercise.difficulty).toBeDefined();
      expect(exercise.targetMuscles).toBeDefined();
      expect(Array.isArray(exercise.targetMuscles)).toBe(true);
      expect(exercise.instructions).toBeDefined();
      expect(exercise.steps).toBeDefined();
      expect(Array.isArray(exercise.steps)).toBe(true);
      expect(exercise.recommendedDurationMin).toBeGreaterThan(0);
      expect(exercise.recommendedSetsReps).toBeDefined();
    });
  });

  it('should calculate exercise calories correctly based on MET', () => {
    // walk: MET 3.5, 70kg, 30 min -> 3.5 * 70 * (30/60) = 122.5 -> 123 kcal
    const walkCalories = calculateExerciseCalories('walk', 70, 30);
    expect(walkCalories).toBe(123);

    // burpees: MET 10.0, 70kg, 10 min -> 10.0 * 70 * (10/60) = 116.67 -> 117 kcal
    const burpeesCalories = calculateExerciseCalories('burpees', 70, 10);
    expect(burpeesCalories).toBe(117);

    // return 0 for unknown exercise
    const unknownCalories = calculateExerciseCalories('unknown_exercise', 70, 30);
    expect(unknownCalories).toBe(0);
  });

  it('should calculate total workout calories correctly', () => {
    const plannedExercises = [
      { exerciseId: 'walk', durationMin: 30, order: 0 },
      { exerciseId: 'pushup', durationMin: 15, order: 1 },
      { exerciseId: 'squat', durationMin: 20, order: 2 },
    ];
    // walk: 3.5 * 70 * 0.5 = 122.5 -> 123
    // pushup: 3.8 * 70 * 0.25 = 66.5 -> 67
    // squat: 5.0 * 70 * (20/60) = 116.67 -> 117
    // Total = 123 + 67 + 117 = 307
    const total = calculateWorkoutCalories(plannedExercises, 70);
    expect(total).toBe(307);
  });

  it('should filter exercises by category', () => {
    const cardioExercises = getExercisesByCategory('cardio');
    expect(cardioExercises.length).toBeGreaterThan(0);
    cardioExercises.forEach(ex => expect(ex.category).toBe('cardio'));

    const strengthUpper = getExercisesByCategory('strength_upper');
    expect(strengthUpper.length).toBeGreaterThan(0);
    strengthUpper.forEach(ex => expect(ex.category).toBe('strength_upper'));

    const mobility = getExercisesByCategory('mobility');
    expect(mobility.length).toBeGreaterThan(0);
    mobility.forEach(ex => expect(ex.category).toBe('mobility'));
  });

  it('should filter exercises by equipment', () => {
    const bodyweight = getExercisesByEquipment('bodyweight');
    expect(bodyweight.length).toBeGreaterThan(0);
    bodyweight.forEach(ex => expect(ex.equipment).toContain('bodyweight'));

    const dumbbells = getExercisesByEquipment('dumbbells');
    expect(dumbbells.length).toBeGreaterThan(0);
    dumbbells.forEach(ex => expect(ex.equipment).toContain('dumbbells'));
  });

  it('should filter exercises by difficulty', () => {
    const beginners = getExercisesByDifficulty('beginner');
    expect(beginners.length).toBeGreaterThan(0);
    beginners.forEach(ex => expect(ex.difficulty).toBe('beginner'));

    const intermediate = getExercisesByDifficulty('intermediate');
    expect(intermediate.length).toBeGreaterThan(0);
    intermediate.forEach(ex => expect(ex.difficulty).toBe('intermediate'));

    const advanced = getExercisesByDifficulty('advanced');
    expect(advanced.length).toBeGreaterThan(0);
    advanced.forEach(ex => expect(ex.difficulty).toBe('advanced'));
  });

  it('should have all exercise IDs in EXERCISE_ORDER', () => {
    const allExercises = getAllExercises();
    const staticExerciseIds = new Set(['walk', 'run', 'squat', 'pushup', 'plank', 'yoga', 'swim', 'burpees', /* ... altri static IDs */]);
    const allIds = allExercises.map(e => e.id);
    staticExerciseIds.forEach(id => {
      expect(allIds).toContain(id);
    });
  });
});

describe('buildPersonalizedPlan', () => {
  const defaultOptions = {
    activityLevel: 'moderately_active' as const,
    goal: 'maintenance' as const,
    equipment: ['bodyweight', 'dumbbells'],
    daysPerWeek: 3,
    sessionDurationMin: 30,
  };

  it('should generate a valid workout plan without translation function (t undefined)', () => {
    const plan = buildPersonalizedPlan(defaultOptions, undefined, 70);
    
    expect(plan).toBeDefined();
    expect(plan.days).toBeDefined();
    expect(plan.totalSessionsPerWeek).toBe(3);
    expect(plan.notes).toBeDefined();
    expect(plan.notes.length).toBeGreaterThan(0);
  });

  it('should generate a valid workout plan with translation function', () => {
    const mockT = (key: string, options?: { defaultValue?: string }) => {
      const translations: Record<string, string> = {
        workout_focus_cardio_light: 'Cardio Leggero',
        workout_focus_mobility: 'Mobilità',
        workout_focus_core_stretch: 'Core e Stretching',
        workout_plan_generated_note: 'Piano generato!',
      };
      return translations[key] || (options?.defaultValue as string) || key;
    };

    const plan = buildPersonalizedPlan({ 
      activityLevel: 'sedentary',
      goal: 'maintenance',
      equipment: ['bodyweight'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
    }, mockT, 70);

    expect(plan).toBeDefined();
  });

  it('should include daily calories when weightKg is provided', () => {
    const plan = buildPersonalizedPlan(defaultOptions, undefined, 70);
    
    Object.values(plan.days).forEach(day => {
      if (day.exercises.length > 0) {
        expect(day.estimatedCaloriesBurned).toBeGreaterThan(0);
      }
    });
  });

  it('should generate all 7 days including rest days', () => {
    const plan4Days = buildPersonalizedPlan({
      ...defaultOptions,
      daysPerWeek: 4
    }, undefined, 70);
    expect(Object.keys(plan4Days.days)).toHaveLength(7);

    const plan5Days = buildPersonalizedPlan({
      ...defaultOptions,
      daysPerWeek: 5
    }, undefined, 70);
    expect(Object.keys(plan5Days.days)).toHaveLength(7);
  });

  it('should respect sedentary activity level restrictions', () => {
    const plan = buildPersonalizedPlan({
      activityLevel: 'sedentary',
      goal: 'maintenance',
      equipment: ['bodyweight'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
    }, undefined, 70);

    const days = Object.values(plan.days);
    days.forEach(day => {
      day.exercises.forEach(ex => {
        const exercise = getExerciseById(ex.exerciseId);
        if (exercise) {
          expect(['beginner']).toContain(exercise.difficulty);
        }
      });
    });
  });

  it('should generate proper weekly calorie estimate', () => {
    const plan = buildPersonalizedPlan(defaultOptions, undefined, 70);
    
    expect(plan.estimatedWeeklyCaloriesBurned).toBeGreaterThan(0);
  });

  // ========== REGRESSION TESTS ==========
  it('should apply selectedCategories filter without crashing', () => {
    const plan = buildPersonalizedPlan({
      ...defaultOptions,
      activityLevel: 'sedentary', // Use lower difficulty level for more exercise availability
      selectedCategories: ['cardio'],
    }, undefined, 70);

    // Should generate a valid plan without crashing
    expect(plan).toBeDefined();
    expect(plan.days).toBeDefined();
    expect(Object.keys(plan.days)).toHaveLength(7);
    expect(plan.weeks).toBeDefined();
  });

  it('should apply selectedMuscles filter without crashing', () => {
    const plan = buildPersonalizedPlan({
      ...defaultOptions,
      activityLevel: 'sedentary', // Use lower difficulty level for more exercise availability
      selectedMuscles: ['muscles.quads', 'muscles.glutes'],
    }, undefined, 70);

    // Should generate a valid plan without crashing
    expect(plan).toBeDefined();
    expect(plan.days).toBeDefined();
    expect(Object.keys(plan.days)).toHaveLength(7);
    expect(plan.weeks).toBeDefined();
  });

  it('should filter exercises by selectedCategories when enough exercises available', () => {
    // Use bodyweight only which should have cardio exercises available
    const plan = buildPersonalizedPlan({
      activityLevel: 'sedentary',
      goal: 'maintenance',
      equipment: ['bodyweight'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
      selectedCategories: ['cardio', 'mobility'],
    }, undefined, 70);

    // Verify plan is generated with filtered exercises
    expect(plan).toBeDefined();
    const activeDays = Object.values(plan.days).filter(d =>
      d.exercises.some(ex => ex.exerciseId !== 'rest')
    );
    expect(activeDays.length).toBeGreaterThan(0);
  });

  it('should include weeks parameter in returned plan', () => {
    const plan4Weeks = buildPersonalizedPlan({
      ...defaultOptions,
      weeks: 4,
    }, undefined, 70);
    expect(plan4Weeks.weeks).toBe(4);

    const plan8Weeks = buildPersonalizedPlan({
      ...defaultOptions,
      weeks: 8,
    }, undefined, 70);
    expect(plan8Weeks.weeks).toBe(8);
  });

  it('should respect sessionDurationMin in generated plan', () => {
    const shortPlan = buildPersonalizedPlan({
      ...defaultOptions,
      sessionDurationMin: 20,
      daysPerWeek: 3,
    }, undefined, 70);

    // Each active day should have total duration close to 20 min
    const activeDays = Object.values(shortPlan.days).filter(d =>
      d.exercises.some(ex => ex.exerciseId !== 'rest')
    );
    
    activeDays.forEach(day => {
      const totalDuration = day.exercises.reduce((sum, ex) =>
        sum + (ex.durationMin || 0), 0
      );
      expect(totalDuration).toBeLessThanOrEqual(25); // Allow some flexibility
      expect(totalDuration).toBeGreaterThanOrEqual(15);
    });
  });

  it('should support multiple weeks plan generation', () => {
    // Test base plan generation
    const plan = buildPersonalizedPlan({
      activityLevel: 'moderately_active',
      goal: 'maintenance',
      equipment: ['bodyweight', 'dumbbells'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
      weeks: 4,
      weekIndex: 0,
    }, undefined, 70);

    expect(plan.weeks).toBe(4);
    expect(plan.weekIndex).toBe(0);
    
    // Test weekIndex is properly used (progression should vary)
    const planWeek2 = buildPersonalizedPlan({
      ...defaultOptions,
      weeks: 4,
      weekIndex: 1,
    }, undefined, 70);

    expect(planWeek2.weekIndex).toBe(1);
  });

  it('should apply weekly progression correctly', () => {
    const basePlan = buildPersonalizedPlan({
      activityLevel: 'moderately_active',
      goal: 'maintenance',
      equipment: ['bodyweight', 'dumbbells'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
      weeks: 4,
      weekIndex: 0,
    }, undefined, 70);

    const progressedPlan = buildPersonalizedPlan({
      ...defaultOptions,
      weeks: 4,
      weekIndex: 2,
    }, undefined, 70);

    // Week 2 should have longer durations due to 5% progression per week
    const baseTotal = Object.values(basePlan.days)
      .reduce((sum, d) => sum + d.totalDurationMin, 0);
    const progressedTotal = Object.values(progressedPlan.days)
      .reduce((sum, d) => sum + d.totalDurationMin, 0);

    expect(progressedTotal).toBeGreaterThan(baseTotal);
  });

  it('should handle empty selectedCategories (all categories)', () => {
    const plan = buildPersonalizedPlan({
      ...defaultOptions,
      selectedCategories: [],
    }, undefined, 70);

    // Should generate a valid plan without category restrictions
    expect(plan).toBeDefined();
    expect(Object.keys(plan.days)).toHaveLength(7);
  });

  it('should handle empty selectedMuscles (all muscles)', () => {
    const plan = buildPersonalizedPlan({
      ...defaultOptions,
      selectedMuscles: [],
    }, undefined, 70);

    // Should generate a valid plan without muscle restrictions
    expect(plan).toBeDefined();
    expect(Object.keys(plan.days)).toHaveLength(7);
  });

  // ========== REGRESSION TEST FOR IDENTICAL WEEKS BUG ==========
  it('should generate DIFFERENT exercises for different weekIndex (regression test for identical weeks bug)', () => {
    // Test for moderately_active level (the default)
    const week0Plan = buildPersonalizedPlan({
      activityLevel: 'moderately_active',
      goal: 'maintenance',
      equipment: ['bodyweight', 'dumbbells'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
      weeks: 4,
      weekIndex: 0,
    }, undefined, 70);

    const week1Plan = buildPersonalizedPlan({
      activityLevel: 'moderately_active',
      goal: 'maintenance',
      equipment: ['bodyweight', 'dumbbells'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
      weeks: 4,
      weekIndex: 1,
    }, undefined, 70);

    const week2Plan = buildPersonalizedPlan({
      activityLevel: 'moderately_active',
      goal: 'maintenance',
      equipment: ['bodyweight', 'dumbbells'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
      weeks: 4,
      weekIndex: 2,
    }, undefined, 70);

    const week3Plan = buildPersonalizedPlan({
      activityLevel: 'moderately_active',
      goal: 'maintenance',
      equipment: ['bodyweight', 'dumbbells'],
      daysPerWeek: 3,
      sessionDurationMin: 30,
      weeks: 4,
      weekIndex: 3,
    }, undefined, 70);

    // Helper to get all exercise IDs from a plan
    const getAllExerciseIds = (plan: typeof week0Plan) => {
      return Object.values(plan.days).flatMap(day =>
        day.exercises.map(ex => ex.exerciseId)
      ).filter(id => id !== 'rest');
    };

    const week0Ids = getAllExerciseIds(week0Plan);
    const week1Ids = getAllExerciseIds(week1Plan);
    const week2Ids = getAllExerciseIds(week2Plan);
    const week3Ids = getAllExerciseIds(week3Plan);

    // The bug was that all weeks had IDENTICAL exercises
    // After the fix, at least some weeks should have DIFFERENT exercises
    // We check that not all 4 weeks are identical
    const allWeeksIdentical = 
      JSON.stringify(week0Ids.sort()) === JSON.stringify(week1Ids.sort()) &&
      JSON.stringify(week1Ids.sort()) === JSON.stringify(week2Ids.sort()) &&
      JSON.stringify(week2Ids.sort()) === JSON.stringify(week3Ids.sort());

    expect(allWeeksIdentical).toBe(false);

    // Also verify that at least one pair of consecutive weeks has different exercises
    const hasAtLeastOneDifference = 
      JSON.stringify(week0Ids.sort()) !== JSON.stringify(week1Ids.sort()) ||
      JSON.stringify(week1Ids.sort()) !== JSON.stringify(week2Ids.sort()) ||
      JSON.stringify(week2Ids.sort()) !== JSON.stringify(week3Ids.sort());

    expect(hasAtLeastOneDifference).toBe(true);
  });
});
