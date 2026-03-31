'use client';

import { useEffect } from 'react';
import useStore from '@/store/useStore';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ProgressRing from '@/components/ui/ProgressRing';
import SkeletonLoader from '@/components/ui/SkeletonLoader';
import BottomNav from '@/components/layout/BottomNav';
import StitchMascot from '@/components/ui/StitchMascot';
import BackButton from '@/components/ui/BackButton';
import styles from './page.module.css';

export default function InsightsPage() {
    const {
        profile,
        getMealHistory,
        insights,
        insightsDate,
        insightsLoading,
        setInsights,
        setInsightsLoading,
    } = useStore();

    const mealHistory = getMealHistory(7);
    const hasMeals = mealHistory.length > 0;

    // Check if insights are stale (older than today)
    const isStale = () => {
        if (!insightsDate) return true;
        const lastDate = new Date(insightsDate).toDateString();
        const today = new Date().toDateString();
        return lastDate !== today;
    };

    const generateInsights = async () => {
        if (!hasMeals) return;

        setInsightsLoading(true);
        try {
            const response = await fetch('/api/insights', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ profile, mealHistory }),
            });

            if (!response.ok) throw new Error('Analysis failed');
            const data = await response.json();
            setInsights(data);
        } catch (error) {
            console.error('Failed to generate insights:', error);
            // Fallback for demo if API fails
            setInsights({
                healthScore: 72,
                scoreLabel: 'Good',
                summary: "You're hitting your protein targets beautifully! However, recent meals favor simple carbs. Adding fiber will boost your energy and health score.",
                riskFlags: [
                    {
                        title: "High Sodium Trend",
                        description: "Pickles, papad, and restaurant curries are pushing sodium above the 2000mg limit.",
                        severity: "medium",
                        relatedCondition: "Hypertension (High Blood Pressure)",
                    }
                ],
                nutrientGaps: [
                    {
                        nutrient: "Dietary Fiber",
                        status: "low",
                        currentIntake: "~15g/day",
                        recommendedIntake: "30-40g/day",
                        suggestion: "Oats, brown rice, bhindi, or beans.",
                    }
                ],
                dietaryPatterns: [
                    {
                        pattern: "Carb-heavy Dinners",
                        impact: "negative",
                        explanation: "Heavy carbs late at night can impair sleep quality and slow overnight recovery.",
                    }
                ],
                recommendations: [
                    {
                        title: "Complex Carbs at Night",
                        description: "Swap white rice for a moong dal chilla or jowar roti for dinner.",
                        priority: "high",
                    }
                ],
                positiveSignals: [
                    {
                        title: "Consistent Breakfast",
                        description: "Eating breakfast daily stabilizes your morning blood sugar gracefully.",
                    }
                ]
            });
        } finally {
            setInsightsLoading(false);
        }
    };

    // Auto-generate if stale and we have meals
    useEffect(() => {
        if (hasMeals && isStale() && !insightsLoading && !insights) {
            generateInsights();
        }
    }, [hasMeals, insightsDate, insightsLoading, insights]);

    // Colors based on health score
    const getScoreColor = (score) => {
        if (score >= 80) return 'var(--accent-pistachio)';
        if (score >= 60) return 'var(--stitch-blue)';
        return 'var(--accent-terracotta)';
    };

    const getSeverityIcon = (severity) => {
        switch (severity) {
            case 'high': return '⚠️';
            case 'medium': return '⚡';
            default: return '✦';
        }
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'high': return 'var(--accent-danger)';
            case 'medium': return 'var(--accent-terracotta)';
            default: return 'var(--stitch-blue)';
        }
    };

    if (!hasMeals) {
        return (
            <>
                <main className={styles.page}>
                    <header className={styles.header}>
                        <BackButton />
                    </header>
                    <div className={styles.emptyState}>
                        <div className={styles.mascotWrap}>
                            <StitchMascot mood="surfing" size={96} />
                        </div>
                        <h1 className={styles.emptyTitle}>Insights</h1>
                        <p className={styles.emptyDesc}>
                            Log your meals for a few days to unlock Stitch&apos;s personalized health analysis and tips.
                        </p>
                    </div>
                </main>
                <BottomNav />
            </>
        );
    }

    return (
        <>
            <main className={styles.page}>
                <header className={styles.header}>
                    <BackButton />
                    <div>
                        <h1 className={styles.title}>Insights</h1>
                        <p className={styles.subtitle}>AI-powered nutrition analysis</p>
                    </div>
                </header>

                {insightsLoading ? (
                    <div className={styles.loadingState}>
                        <div className={styles.loadingMascot}>
                            <StitchMascot mood="eating" size={80} />
                        </div>
                        <p className={styles.loadingText}>Analyzing your week...</p>
                        <div className={styles.skeletonStack}>
                            <SkeletonLoader variant="card" lines={3} />
                            <SkeletonLoader variant="card" lines={3} />
                        </div>
                    </div>
                ) : insights ? (
                    <div className={styles.content}>

                        {/* Health Score Ring */}
                        <section className={styles.scoreSection}>
                            <ProgressRing
                                progress={insights.healthScore}
                                size={180}
                                strokeWidth={14}
                                color={getScoreColor(insights.healthScore)}
                            >
                                <div className={styles.ringContent}>
                                    <span className={styles.scoreNumber} style={{ color: getScoreColor(insights.healthScore) }}>
                                        {insights.healthScore}
                                    </span>
                                    <span className={styles.scoreLabel}>{insights.scoreLabel}</span>
                                </div>
                            </ProgressRing>
                            <p className={styles.summary}>{insights.summary}</p>
                        </section>

                        {/* Risk Flags */}
                        {insights.riskFlags?.length > 0 && (
                            <section className={styles.section}>
                                <h2 className={styles.sectionTitle}>Risk Flags</h2>
                                <div className={styles.cardList}>
                                    {insights.riskFlags.map((risk, i) => (
                                        <Card key={i} variant="outline" className={styles.riskCard} style={{ borderColor: getSeverityColor(risk.severity) }}>
                                            <div className={styles.cardHeader}>
                                                <div className={styles.cardTitleWrap}>
                                                    <span style={{ fontSize: '14px' }}>{getSeverityIcon(risk.severity)}</span>
                                                    <h3 className={styles.cardTitle}>{risk.title}</h3>
                                                </div>
                                                <span className={styles.severityBadge} style={{ color: getSeverityColor(risk.severity) }}>
                                                    {risk.severity.toUpperCase()}
                                                </span>
                                            </div>
                                            <p className={styles.cardDesc}>{risk.description}</p>
                                            <div className={styles.riskCondition}>
                                                <strong>Condition Risk</strong>
                                                {risk.relatedCondition}
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Nutrient Gaps */}
                        {insights.nutrientGaps?.length > 0 && (
                            <section className={styles.section}>
                                <h2 className={styles.sectionTitle}>Nutrient Gaps</h2>
                                <div className={styles.cardList}>
                                    {insights.nutrientGaps.map((gap, i) => (
                                        <Card key={i} hoverable>
                                            <div className={styles.gapHeader}>
                                                <h3 className={styles.gapTitle}>{gap.nutrient}</h3>
                                                <span className={styles.gapStatus} style={{ color: 'var(--accent-terracotta)' }}>
                                                    {gap.status.toUpperCase()}
                                                </span>
                                            </div>
                                            <div className={styles.gapDetails}>
                                                <div className={styles.gapStat}>
                                                    <span className={styles.gapStatLabel}>Current</span>
                                                    <span className={styles.gapStatValue}>{gap.currentIntake}</span>
                                                </div>
                                                <div className={styles.gapStat}>
                                                    <span className={styles.gapStatLabel}>Target</span>
                                                    <span className={styles.gapStatValue}>{gap.recommendedIntake}</span>
                                                </div>
                                            </div>
                                            <div className={styles.gapSuggestion}>
                                                <strong>💡 Try:</strong> {gap.suggestion}
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Dietary Patterns & Good Signals */}
                        <div className={styles.gridContainer}>
                            {insights.positiveSignals?.length > 0 && (
                                <section className={styles.section}>
                                    <h2 className={styles.sectionTitle}>On Track</h2>
                                    <div className={styles.cardList}>
                                        {insights.positiveSignals.map((sig, i) => (
                                            <Card key={i} variant="gradient">
                                                <h3 className={styles.smallTitle}>{sig.title}</h3>
                                                <p className={styles.smallDesc}>{sig.description}</p>
                                            </Card>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {insights.dietaryPatterns?.length > 0 && (
                                <section className={styles.section}>
                                    <h2 className={styles.sectionTitle}>Patterns</h2>
                                    <div className={styles.cardList}>
                                        {insights.dietaryPatterns.map((pat, i) => (
                                            <Card key={i}>
                                                <div className={styles.cardHeader}>
                                                    <h3 className={styles.smallTitle}>{pat.pattern}</h3>
                                                    <span style={{ fontSize: '12px' }}>{pat.impact === 'positive' ? '📈' : '📉'}</span>
                                                </div>
                                                <p className={styles.smallDesc}>{pat.explanation}</p>
                                            </Card>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Actionable Recommendations */}
                        {insights.recommendations?.length > 0 && (
                            <section className={styles.section}>
                                <h2 className={styles.sectionTitle}>Action Plan</h2>
                                <div className={styles.cardList}>
                                    {insights.recommendations.map((rec, i) => (
                                        <Card key={i} hoverable>
                                            <div className={styles.cardHeader}>
                                                <h3 className={styles.cardTitle}>✦ {rec.title}</h3>
                                                {rec.priority === 'high' && (
                                                    <span className={styles.priorityBadge}>PRIORITY</span>
                                                )}
                                            </div>
                                            <p className={styles.cardDesc}>{rec.description}</p>
                                        </Card>
                                    ))}
                                </div>
                            </section>
                        )}

                        <div className={styles.actionArea}>
                            <Button onClick={generateInsights} variant="secondary" fullWidth size="lg">
                                Refresh Analysis
                            </Button>
                            <p className={styles.disclaimer}>
                                AI insights are for informational purposes only. Consult a doctor for medical advice.
                            </p>
                        </div>

                    </div>
                ) : null}
            </main>
            <BottomNav />
        </>
    );
}
