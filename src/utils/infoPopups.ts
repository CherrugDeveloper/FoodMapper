import type { TFunction } from 'i18next';

export type InfoTextKey = string;

const INFO_KEYS = [
  // NutritionalCalculator - main fields
  'calc_weight',
  'calc_height',
  'calc_age',
  'calc_sex',
  'calc_activity',
  'calc_ibs',
  'calc_conditions',
  'calc_allergens_title',

  // Conditions
  'condition_diabetes_type1',
  'condition_diabetes_type2',
  'condition_hypertension',
  'condition_hypothyroidism',
  'condition_hyperthyroidism',
  'condition_celiac',
  'condition_crohn',
  'condition_pregnancy',
  'condition_menopause',
  'condition_pcos',

  // Allergens
  'allergen_gluten',
  'allergen_crustaceans',
  'allergen_eggs',
  'allergen_fish',
  'allergen_peanuts',
  'allergen_soy',
  'allergen_milk',
  'allergen_milk_fodmap',
  'allergen_tree_nuts',
  'allergen_celery',
  'allergen_mustard',
  'allergen_sesame',
  'allergen_lupins',
  'allergen_sulphites',

  // Diet goal / medications / bio hacking
  'diet_goal',
  'medications',
  'bio_hacking',

  // FoodFilter
  'filter_category',
  'filter_month',
  'fodmap_Fruttani',
  'fodmap_Lattosio',
  'fodmap_Fruttosio',
  'fodmap_Galattani',
  'fodmap_Polioli',
  'fodmap_high',
  'fodmap_medium',
  'fodmap_low',

  // WorkoutPlan
  'workout_equipment_filter',
  'workout_generate_suggested',
  'workout_exercise_selector',
  'workout_show_settings',
  'workout_hide_settings',
  'workout_compensate_calories',

  // WorkoutSettingsPanel
  'workout_plan_settings',
  'workout_filter_label',
  'workout_activity_level',
  'workout_activity_level_disabled',
  'workout_goal',
  'workout_days_per_week',
  'workout_intensity',
  'workout_preferences',
  'workout_equipment_available',
  'workout_focus_areas',
  'workout_enable_diet',
  'workout_enable_workout',
  'workout_enable_diet_disabled',
  'workout_enable_workout_disabled',

  // Recipes
  'recipe_servings',
  'recipe_ingredients',
  'recipe_compatible_filter',

  // ShoppingList
  'shopping_category',
  'shopping_category_carboidrati',
  'shopping_category_proteine',
  'shopping_category_verdura',
  'shopping_category_frutta',
  'shopping_category_condimenti',
  'shopping_quantity',
  'shopping_estimated_cost',

  // DietPlan / NutritionalCalculator
  'diet_phase',
  'diet_phase_pre_start',
  'diet_meal_count',
  'diet_reintroduced',

  // Diary
  'diary_symptoms',
  'diary_transit',

  // DietPlan - info popups
  'info_meal_plan',
  'info_meal_plan_desc',
  'info_phase_3_intro',
  'info_phase_3_intro_desc',

  // Image attribution
  'image_attribution',
] as const;

export type KnownInfoKey = typeof INFO_KEYS[number];

export function isKnownInfoKey(key: string): key is KnownInfoKey {
  return INFO_KEYS.includes(key as KnownInfoKey);
}

export function getInfoText(
  t: TFunction,
  key: InfoTextKey,
  locale: string
): string {
  const translationKey = `info.${key}`;
  const value = t(translationKey, { defaultValue: '', lng: locale }) as string;
  return value || '';
}

export function getAllInfoKeys(): readonly KnownInfoKey[] {
  return INFO_KEYS;
}