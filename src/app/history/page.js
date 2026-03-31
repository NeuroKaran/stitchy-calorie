'use client';

import useStore from '@/store/useStore';
import Card from '@/components/ui/Card';
import BottomNav from '@/components/layout/BottomNav';
import StitchMascot from '@/components/ui/StitchMascot';
import BackButton from '@/components/ui/BackButton';
import styles from './page.module.css';

export default function HistoryPage() {
    const meals = useStore((s) => s.meals);

    // Group meals by date
    const groupedMeals = [...meals].reverse().reduce((groups, meal) => {
        const date = new Date(meal.timestamp).toDateString();
        if (!groups[date]) groups[date] = [];
        groups[date].push(meal);
        return groups;
    }, {});

    const dateKeys = Object.keys(groupedMeals);

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        const today = new Date().toDateString();
        const y = new Date();
        y.setDate(y.getDate() - 1);
        const yesterday = y.toDateString();

        if (dateStr === today) return 'Today';
        if (dateStr === yesterday) return 'Yesterday';
        return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    };

    const getDayTotal = (dayMeals) =>
        dayMeals.reduce((sum, m) => sum + (m.totalCalories || 0), 0);

    return (
        <>
            <main className={styles.page}>
                <header className={styles.header}>
                    <BackButton />
                    <div>
                        <h1 className={styles.title}>History</h1>
                        <p className={styles.subtitle}>{meals.length} record{meals.length !== 1 ? 's' : ''} in journal</p>
                    </div>
                </header>

                {dateKeys.length === 0 ? (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyMascot}>
                            <StitchMascot mood="sleeping" size={72} />
                        </div>
                        <p className={styles.emptyText}>Journal is empty</p>
                        <p className={styles.emptyHint}>Start logging meals to build your history.</p>
                    </div>
                ) : (
                    <div className={styles.timeline}>
                        {dateKeys.map((dateKey) => (
                            <div key={dateKey} className={styles.dayGroup}>
                                <div className={styles.dayHeader}>
                                    <span className={styles.dayLabel}>{formatDate(dateKey)}</span>
                                    <span className={styles.dayTotal}>{getDayTotal(groupedMeals[dateKey])} kcal</span>
                                </div>

                                <div className={styles.mealList}>
                                    {groupedMeals[dateKey].map((meal) => (
                                        <Card key={meal.id} hoverable>
                                            <div className={styles.mealCard}>
                                                <div className={styles.mealTime}>
                                                    {new Date(meal.timestamp).toLocaleTimeString('en-IN', {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}
                                                </div>
                                                <div className={styles.mealInfo}>
                                                    <div className={styles.mealType}>
                                                        {meal.type === 'breakfast' && '🌅 Breakfast'}
                                                        {meal.type === 'lunch' && '☀️ Lunch'}
                                                        {meal.type === 'snack' && '🍿 Snack'}
                                                        {meal.type === 'dinner' && '🌙 Dinner'}
                                                        {!meal.type && '🍛 Meal'}
                                                    </div>
                                                    <div className={styles.mealItems}>
                                                        {meal.items?.map((item) => item.name).join(', ') || 'No items'}
                                                    </div>
                                                </div>
                                                <div className={styles.mealCal}>
                                                    <strong>{meal.totalCalories}</strong>
                                                    <small>kcal</small>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <BottomNav />
        </>
    );
}
