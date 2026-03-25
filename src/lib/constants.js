/**
 * Constants and mappings for Indian dietary tracking
 */

// Diet types supported in onboarding
export const DIET_TYPES = [
    { id: 'veg', label: 'Vegetarian', emoji: '🌺', color: '#00c853' },
    { id: 'nonveg', label: 'Non-Vegetarian', emoji: '🍖', color: '#ff6b35' },
    { id: 'vegan', label: 'Vegan', emoji: '🥥', color: '#69f0ae' },
    { id: 'eggetarian', label: 'Eggetarian', emoji: '🥚', color: '#ffc107' },
    { id: 'jain', label: 'Jain', emoji: '🌴', color: '#e1bee7' },
];

// Activity levels
export const ACTIVITY_LEVELS = [
    { id: 'sedentary', label: 'Sedentary', desc: 'Little or no exercise', emoji: '🏖️' },
    { id: 'light', label: 'Lightly Active', desc: 'Light exercise 1-3 days/week', emoji: '🚶' },
    { id: 'moderate', label: 'Moderately Active', desc: 'Moderate exercise 3-5 days/week', emoji: '🏄' },
    { id: 'active', label: 'Very Active', desc: 'Hard exercise 6-7 days/week', emoji: '🏊' },
    { id: 'athlete', label: 'Athlete', desc: 'Very intense daily training', emoji: '🌋' },
];

// Goals
export const GOALS = [
    { id: 'lose', label: 'Lose Weight', desc: 'Create a caloric deficit', emoji: '🍍', color: '#4fc3f7' },
    { id: 'maintain', label: 'Maintain Weight', desc: 'Keep your current weight', emoji: '⚖️', color: '#69f0ae' },
    { id: 'gain', label: 'Gain Weight', desc: 'Build muscle & gain mass', emoji: '🏋️', color: '#ff6b35' },
];

// Gender options
export const GENDERS = [
    { id: 'male', label: 'Male', emoji: '🏄‍♂️' },
    { id: 'female', label: 'Female', emoji: '🌺' },
];

// Meal types for logging
export const MEAL_TYPES = [
    { id: 'breakfast', label: 'Breakfast', emoji: '🌅', timeRange: '6:00 - 10:00' },
    { id: 'lunch', label: 'Lunch', emoji: '☀️', timeRange: '12:00 - 15:00' },
    { id: 'snack', label: 'Snack', emoji: '🍿', timeRange: 'Anytime' },
    { id: 'dinner', label: 'Dinner', emoji: '🌙', timeRange: '19:00 - 22:00' },
];

// Common Indian food categories for search/swap
export const FOOD_CATEGORIES = [
    'Roti & Breads',
    'Rice & Biryani',
    'Dal & Lentils',
    'Sabzi & Curries',
    'Paneer Dishes',
    'Chicken & Meat',
    'Seafood',
    'Snacks & Chaat',
    'Sweets & Desserts',
    'Beverages',
    'Chutneys & Sides',
    'Breakfast Items',
];

// Macro colors for chart consistency — earthy palette
export const MACRO_COLORS = {
    protein: '#A8B89C',
    carbs: '#E8D5A3',
    fats: '#C4856A',
    fiber: '#8FA387',
    calories: '#3B3FC7',
};
