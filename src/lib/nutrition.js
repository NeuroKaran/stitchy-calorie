/**
 * TDEE & Macronutrient calculation engine
 * Uses the Mifflin–St Jeor equation (gold standard for BMR estimation)
 */

// Activity multipliers for TDEE calculation
const ACTIVITY_MULTIPLIERS = {
    sedentary: 1.2,       // Little or no exercise
    light: 1.375,         // Light exercise 1-3 days/week
    moderate: 1.55,       // Moderate exercise 3-5 days/week
    active: 1.725,        // Hard exercise 6-7 days/week
    athlete: 1.9,         // Very hard exercise, physical job
};

// Goal calorie adjustments
const GOAL_ADJUSTMENTS = {
    lose: -500,     // ~0.45 kg/week loss
    maintain: 0,
    gain: 400,      // ~0.36 kg/week gain
};

// Default macro ratios (percentage of total calories)
const MACRO_RATIOS = {
    lose: { protein: 0.35, carbs: 0.35, fats: 0.30 },
    maintain: { protein: 0.30, carbs: 0.40, fats: 0.30 },
    gain: { protein: 0.30, carbs: 0.45, fats: 0.25 },
};

/**
 * Calculate Basal Metabolic Rate using Mifflin–St Jeor equation
 * @param {number} weightKg - Weight in kilograms
 * @param {number} heightCm - Height in centimeters
 * @param {number} age - Age in years
 * @param {'male'|'female'} gender
 * @returns {number} BMR in kcal/day
 */
export function calculateBMR(weightKg, heightCm, age, gender) {
    const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
    return gender === 'male' ? base + 5 : base - 161;
}

/**
 * Calculate Total Daily Energy Expenditure
 * @param {number} bmr - Basal Metabolic Rate
 * @param {string} activityLevel - One of: sedentary, light, moderate, active, athlete
 * @returns {number} TDEE in kcal/day
 */
export function calculateTDEE(bmr, activityLevel) {
    const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || ACTIVITY_MULTIPLIERS.moderate;
    return Math.round(bmr * multiplier);
}

/**
 * Calculate goal-adjusted daily calorie target
 * @param {number} tdee - Total Daily Energy Expenditure
 * @param {'lose'|'maintain'|'gain'} goal
 * @returns {number} Target calories per day
 */
export function calculateTargetCalories(tdee, goal) {
    const adjustment = GOAL_ADJUSTMENTS[goal] || 0;
    return Math.max(1200, Math.round(tdee + adjustment)); // Floor at 1200 kcal for safety
}

/**
 * Calculate macronutrient targets in grams
 * @param {number} targetCalories - Daily calorie target
 * @param {'lose'|'maintain'|'gain'} goal
 * @returns {{ protein: number, carbs: number, fats: number }}
 */
export function calculateMacros(targetCalories, goal) {
    const ratios = MACRO_RATIOS[goal] || MACRO_RATIOS.maintain;
    return {
        protein: Math.round((targetCalories * ratios.protein) / 4),   // 4 kcal per gram
        carbs: Math.round((targetCalories * ratios.carbs) / 4),       // 4 kcal per gram
        fats: Math.round((targetCalories * ratios.fats) / 9),         // 9 kcal per gram
    };
}

/**
 * Full nutrition profile calculation from user data
 * @param {Object} profile - User profile data
 * @returns {Object} Complete nutrition targets
 */
export function calculateNutritionProfile(profile) {
    const { weight, height, age, gender, activityLevel, goal } = profile;
    const bmr = calculateBMR(weight, height, age, gender);
    const tdee = calculateTDEE(bmr, activityLevel);
    const targetCalories = calculateTargetCalories(tdee, goal);
    const macros = calculateMacros(targetCalories, goal);

    return {
        bmr: Math.round(bmr),
        tdee,
        targetCalories,
        macros,
        goal,
    };
}
