'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '@/store/useStore';
import BottomNav from '@/components/layout/BottomNav';
import ProgressRing from '@/components/ui/ProgressRing';
import MacroBar from '@/components/ui/MacroBar';
import Card from '@/components/ui/Card';
import StitchMascot from '@/components/ui/StitchMascot';
import { MACRO_COLORS } from '@/lib/constants';
import styles from './page.module.css';

export default function DashboardPage() {
    const { profile, nutritionTargets, meals, getDailyTotals, insights } = useStore();
    const totals = getDailyTotals();
    const { targetCalories, macros } = nutritionTargets;
    const [expandedMealId, setExpandedMealId] = useState(null);

    const remaining = targetCalories - totals.calories;
    const calorieProgress = (totals.calories / targetCalories) * 100;

    // Today's meals
    const today = new Date().toDateString();
    const todayMeals = meals.filter(
        (m) => new Date(m.timestamp).toDateString() === today
    );

    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const toggleMealExpand = (mealId) => {
        setExpandedMealId(expandedMealId === mealId ? null : mealId);
    };

    return (
        <>
            <main className={styles.page}>
                {/* Subtle warm paper texture / decorations */}
                <div className={styles.deco}>
                    <span className={styles.hibiscus} style={{ top: '10%', right: '5%' }}>🌺</span>
                    <span className={styles.hibiscus} style={{ top: '40%', left: '8%', fontSize: '18px' }}>🍃</span>
                    <span className={styles.hibiscus} style={{ bottom: '20%', right: '12%', fontSize: '14px' }}>🌸</span>
                </div>

                <header className={styles.header}>
                    <div className={styles.headerInfo}>
                        <div className={styles.greetingWrapper}>
                            <p className={styles.greeting}>{greeting()}</p>
                            <StitchMascot mood="waving" size={24} className={styles.greetingMascot} />
                        </div>
                        <h1 className={styles.name}>{profile.name || 'Foodie'}</h1>
                    </div>
                    <div className={styles.headerActions}>
                        <div className={styles.dateChip}>
                            {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                        </div>
                        <Link href="/settings" className={styles.settingsChip}>
                            <span>⚙️</span>
                            <span>Settings</span>
                        </Link>
                    </div>
                </header>

                <div className={styles.content}>
                    {/* Calorie Budget Ring */}
                    <section className={styles.budgetSection}>
                        <ProgressRing progress={calorieProgress} size={220} strokeWidth={16}>
                            <div className={styles.ringContent}>
                                <span className={styles.ringNumber}>
                                    {remaining > 0 ? remaining : 0}
                                </span>
                                <span className={styles.ringLabel}>kcal left</span>
                            </div>
                        </ProgressRing>

                        <div className={styles.budgetDetails}>
                            <div className={styles.budgetItem}>
                                <span className={styles.budgetValue}>{targetCalories}</span>
                                <span className={styles.budgetLabel}>Goal</span>
                            </div>
                            <div className={styles.budgetDivider} />
                            <div className={styles.budgetItem}>
                                <span className={styles.budgetValue}>{totals.calories}</span>
                                <span className={styles.budgetLabel}>Eaten</span>
                            </div>
                            <div className={styles.budgetDivider} />
                            <div className={styles.budgetItem}>
                                <span className={styles.budgetValue} style={{ color: remaining >= 0 ? 'var(--stitch-blue)' : 'var(--accent-danger)' }}>
                                    {remaining}
                                </span>
                                <span className={styles.budgetLabel}>Left</span>
                            </div>
                        </div>
                    </section>

                    {/* Macro Breakdown Bento */}
                    <section className={styles.macroSection}>
                        <h2 className={styles.sectionTitle}>Macros</h2>
                        <Card className={styles.bentoCard}>
                            <div className={styles.macroStack}>
                                <MacroBar
                                    label="Protein"
                                    current={totals.protein}
                                    target={macros.protein}
                                    color="var(--macro-protein)"
                                />
                                <MacroBar
                                    label="Carbs"
                                    current={totals.carbs}
                                    target={macros.carbs}
                                    color="var(--macro-carbs)"
                                />
                                <MacroBar
                                    label="Fats"
                                    current={totals.fats}
                                    target={macros.fats}
                                    color="var(--macro-fats)"
                                />
                            </div>
                        </Card>
                    </section>

                    {/* AI Health Insights Preview */}
                    <section className={styles.insightsSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Daily Insights</h2>
                        </div>
                        <Link href="/insights" style={{ textDecoration: 'none' }}>
                            <Card hoverable className={styles.bentoCard}>
                                {insights ? (
                                    <div className={styles.insightsPreview}>
                                        <div className={styles.insightsPreviewHeader}>
                                            <div className={styles.previewScoreBlock}>
                                                <span className={styles.previewScoreNum}>{insights.healthScore}</span>
                                                <span className={styles.previewScoreLabel}>Score</span>
                                            </div>
                                            <div className={styles.previewSummary}>
                                                <p className={styles.previewText}>{insights.scoreLabel}</p>
                                                {insights.riskFlags?.length > 0 && (
                                                    <span className={styles.previewBadge}>
                                                        {insights.riskFlags.length} tip{insights.riskFlags.length > 1 ? 's' : ''}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className={styles.previewFooter}>Read journal →</div>
                                    </div>
                                ) : (
                                    <div className={styles.insightsPromo}>
                                        <div className={styles.promoMascot}>
                                            <StitchMascot mood="eating" size={48} />
                                        </div>
                                        <div className={styles.insightsPromoText}>
                                            <p>Nutrition Journal</p>
                                            <p>Log a meal for AI feedback.</p>
                                        </div>
                                        <span className={styles.previewFooter}>Start →</span>
                                    </div>
                                )}
                            </Card>
                        </Link>
                    </section>

                    {/* Today's Meals Journal */}
                    <section className={styles.mealsSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Today&apos;s Logs</h2>
                            <span className={styles.mealCount}>{todayMeals.length} records</span>
                        </div>

                        {todayMeals.length === 0 ? (
                            <Card className={styles.emptyCard}>
                                <div className={styles.emptyState}>
                                    <div className={styles.emptyMascot}>
                                        <StitchMascot mood="sleeping" size={80} />
                                    </div>
                                    <p className={styles.emptyText}>Journal is empty</p>
                                    <p className={styles.emptyHint}>Time to log your first delicious meal.</p>
                                </div>
                            </Card>
                        ) : (
                            <div className={styles.mealList}>
                                {todayMeals.map((meal) => (
                                    <div key={meal.id} onClick={() => toggleMealExpand(meal.id)} style={{ cursor: 'pointer' }}>
                                        <Card hoverable className={styles.mealBento}>
                                            <div className={styles.mealCard}>
                                                <div className={styles.mealInfo}>
                                                    <div className={styles.mealType}>
                                                        {meal.type === 'breakfast' && '🌅'}
                                                        {meal.type === 'lunch' && '☀️'}
                                                        {meal.type === 'snack' && '🍿'}
                                                        {meal.type === 'dinner' && '🌙'}
                                                        {!meal.type && '🍛'}
                                                        <span>{meal.type ? meal.type.charAt(0).toUpperCase() + meal.type.slice(1) : 'Meal'}</span>
                                                    </div>
                                                    <div className={styles.mealItems}>
                                                        {meal.items?.slice(0, 3).map((item, i) => (
                                                            <span key={i} className={styles.mealItemName}>
                                                                {item.name}{i < Math.min(meal.items.length, 3) - 1 ? ', ' : ''}
                                                            </span>
                                                        ))}
                                                        {meal.items?.length > 3 && (
                                                            <span className={styles.mealMore}>+{meal.items.length - 3}</span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className={styles.mealCalories}>
                                                    <span className={styles.mealCalNum}>{meal.totalCalories}</span>
                                                    <span className={styles.mealCalUnit}>kcal</span>
                                                </div>
                                            </div>

                                            {/* Expandable detail section */}
                                            <AnimatePresence>
                                                {expandedMealId === meal.id && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                                        className={styles.mealExpanded}
                                                    >
                                                        <div className={styles.expandedDivider} />
                                                        <div className={styles.expandedHeader}>
                                                            <span>Item</span>
                                                            <span>Cal</span>
                                                            <span>Pro</span>
                                                            <span>Carb</span>
                                                            <span>Fat</span>
                                                        </div>
                                                        {meal.items?.map((item, idx) => (
                                                            <div key={idx} className={styles.expandedRow}>
                                                                <div className={styles.expandedItemInfo}>
                                                                    <span className={styles.expandedItemName}>{item.name}</span>
                                                                    <span className={styles.expandedItemQty}>{item.quantity}</span>
                                                                </div>
                                                                <span className={styles.expandedVal}>{item.calories}</span>
                                                                <span className={styles.expandedVal} style={{ color: 'var(--macro-protein)' }}>{item.protein_g}g</span>
                                                                <span className={styles.expandedVal} style={{ color: 'var(--macro-carbs)' }}>{item.carbs_g}g</span>
                                                                <span className={styles.expandedVal} style={{ color: 'var(--macro-fats)' }}>{item.fats_g}g</span>
                                                            </div>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </Card>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

            </main>
            <BottomNav />
        </>
    );
}
