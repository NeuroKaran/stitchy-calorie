import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Stichy Global State Store (Zustand)
 * Manages user profile, daily log, meals, and onboarding state
 * Persisted to localStorage via zustand/middleware
 */

const useStore = create(
    persist(
        (set, get) => ({
            // ==========================================
            // USER PROFILE
            // ==========================================
            user: null,
            profile: {
                name: '',
                age: 25,
                gender: 'male',
                height: 170,
                weight: 70,
                activityLevel: 'moderate',
                dietType: 'nonveg',
                goal: 'maintain',
            },
            nutritionTargets: {
                targetCalories: 2000,
                macros: { protein: 150, carbs: 200, fats: 67 },
                bmr: 0,
                tdee: 0,
            },

            setUser: (user) => set({ user }),
            setProfile: (updates) =>
                set((state) => ({
                    profile: { ...state.profile, ...updates },
                })),
            setNutritionTargets: (targets) => set({ nutritionTargets: targets }),

            // ==========================================
            // ONBOARDING
            // ==========================================
            onboardingComplete: false,
            onboardingStep: 0,

            setOnboardingStep: (step) => set({ onboardingStep: step }),
            completeOnboarding: () => set({ onboardingComplete: true }),

            // ==========================================
            // DAILY MEAL LOG
            // ==========================================
            meals: [],
            // Each meal: { id, type, items[], totalCalories, totalProtein, totalCarbs, totalFats, timestamp, imageUrl }

            addMeal: (meal) =>
                set((state) => ({
                    meals: [
                        ...state.meals,
                        {
                            ...meal,
                            id: Date.now().toString(),
                            timestamp: new Date().toISOString(),
                        },
                    ],
                })),

            removeMeal: (mealId) =>
                set((state) => ({
                    meals: state.meals.filter((m) => m.id !== mealId),
                })),

            updateMealItem: (mealId, itemIndex, updates) =>
                set((state) => ({
                    meals: state.meals.map((meal) => {
                        if (meal.id !== mealId) return meal;
                        const newItems = [...meal.items];
                        newItems[itemIndex] = { ...newItems[itemIndex], ...updates };
                        // Recalculate totals
                        const totals = newItems.reduce(
                            (acc, item) => ({
                                totalCalories: acc.totalCalories + (item.calories || 0),
                                totalProtein: acc.totalProtein + (item.protein_g || 0),
                                totalCarbs: acc.totalCarbs + (item.carbs_g || 0),
                                totalFats: acc.totalFats + (item.fats_g || 0),
                            }),
                            { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFats: 0 }
                        );
                        return { ...meal, items: newItems, ...totals };
                    }),
                })),

            // ==========================================
            // DAILY TOTALS (computed)
            // ==========================================
            getDailyTotals: () => {
                const { meals } = get();
                const today = new Date().toDateString();
                const todayMeals = meals.filter(
                    (m) => new Date(m.timestamp).toDateString() === today
                );
                return todayMeals.reduce(
                    (acc, meal) => ({
                        calories: acc.calories + (meal.totalCalories || 0),
                        protein: acc.protein + (meal.totalProtein || 0),
                        carbs: acc.carbs + (meal.totalCarbs || 0),
                        fats: acc.fats + (meal.totalFats || 0),
                        mealCount: acc.mealCount + 1,
                    }),
                    { calories: 0, protein: 0, carbs: 0, fats: 0, mealCount: 0 }
                );
            },

            // ==========================================
            // SCAN STATE
            // ==========================================
            isScanning: false,
            scanResult: null,

            setScanning: (isScanning) => set({ isScanning }),
            setScanResult: (result) => set({ scanResult: result }),
            clearScanResult: () => set({ scanResult: null }),

            // ==========================================
            // HEALTH INSIGHTS
            // ==========================================
            insights: null,
            insightsDate: null, // ISO date string of last analysis
            insightsLoading: false,

            setInsights: (data) =>
                set({
                    insights: data,
                    insightsDate: new Date().toISOString(),
                }),
            clearInsights: () => set({ insights: null, insightsDate: null }),
            setInsightsLoading: (loading) => set({ insightsLoading: loading }),

            /**
             * Get meal history for last N days
             * @param {number} days - Number of days to look back
             * @returns {Array} Meals from the last N days
             */
            getMealHistory: (days = 7) => {
                const { meals } = get();
                const cutoff = new Date();
                cutoff.setDate(cutoff.getDate() - days);
                return meals.filter((m) => new Date(m.timestamp) >= cutoff);
            },

            // ==========================================
            // AUTH
            // ==========================================
            logout: () => set({
                user: null,
                meals: [],
                insights: null,
                insightsDate: null,
            }),

            // ==========================================
            // UI STATE
            // ==========================================
            isLoading: false,
            setLoading: (isLoading) => set({ isLoading }),
        }),
        {
            name: 'stichy-storage',
            // Only persist essential state, exclude transient UI state
            partialize: (state) => ({
                user: state.user,
                profile: state.profile,
                nutritionTargets: state.nutritionTargets,
                onboardingComplete: state.onboardingComplete,
                meals: state.meals.map((meal) => ({
                    ...meal,
                    // Don't persist large base64 image data to keep storage lean
                    imageUrl: undefined,
                })),
                insights: state.insights,
                insightsDate: state.insightsDate,
            }),
        }
    )
);

export default useStore;
