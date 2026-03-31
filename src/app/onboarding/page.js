'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '@/store/useStore';
import { calculateNutritionProfile } from '@/lib/nutrition';
import { DIET_TYPES, ACTIVITY_LEVELS, GOALS, GENDERS } from '@/lib/constants';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import StitchMascot from '@/components/ui/StitchMascot';
import BackButton from '@/components/ui/BackButton';
import styles from './page.module.css';

const TOTAL_STEPS = 6;

const slideVariants = {
    enter: (direction) => ({ x: direction > 0 ? 30 : -30, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction < 0 ? 30 : -30, opacity: 0 }),
};

export default function OnboardingPage() {
    const router = useRouter();
    const {
        profile,
        setProfile,
        setNutritionTargets,
        completeOnboarding,
        onboardingStep,
        setOnboardingStep,
    } = useStore();

    const [direction, setDirection] = useState(1);
    const step = onboardingStep;

    const nextStep = () => {
        if (step < TOTAL_STEPS - 1) {
            setDirection(1);
            setOnboardingStep(step + 1);
        }
    };

    const prevStep = () => {
        if (step > 0) {
            setDirection(-1);
            setOnboardingStep(step - 1);
        }
    };

    const handleComplete = () => {
        const nutritionProfile = calculateNutritionProfile(profile);
        setNutritionTargets(nutritionProfile);
        completeOnboarding();
        router.push('/login');
    };

    const renderStep = () => {
        switch (step) {
            case 0:
                return <StepBasics profile={profile} setProfile={setProfile} />;
            case 1:
                return <StepBody profile={profile} setProfile={setProfile} />;
            case 2:
                return <StepActivity profile={profile} setProfile={setProfile} />;
            case 3:
                return <StepDiet profile={profile} setProfile={setProfile} />;
            case 4:
                return <StepGoal profile={profile} setProfile={setProfile} />;
            case 5:
                return <StepSummary profile={profile} />;
            default:
                return null;
        }
    };

    return (
        <main className={styles.page}>
            {/* Progress bar */}
            <div className={styles.progressContainer}>
                {step === 0 && <BackButton />}
                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
                    />
                </div>
                <span className={styles.stepCounter}>
                    {step + 1} / {TOTAL_STEPS}
                </span>
            </div>

            {/* Content area */}
            <div className={styles.content}>
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className={styles.stepWrapper}
                    >
                        {renderStep()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation buttons */}
            <div className={styles.actions}>
                {step > 0 && (
                    <Button variant="secondary" onClick={prevStep} size="md">
                        Back
                    </Button>
                )}
                <div style={{ flex: 1 }} />
                {step < TOTAL_STEPS - 1 ? (
                    <Button variant="primary" onClick={nextStep} size="lg">
                        Continue
                    </Button>
                ) : (
                    <Button variant="primary" onClick={handleComplete} size="lg">
                        Start Tracking
                    </Button>
                )}
            </div>
        </main>
    );
}

/* ==========================================
   STEP COMPONENTS
   ========================================== */

const MascotHeader = ({ title, desc, mood = 'happy' }) => (
    <div className={styles.mascotHeader}>
        <motion.div
            initial={{ rotate: -10, opacity: 0, scale: 0.9 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className={styles.mascotImgWrap}
        >
            <StitchMascot mood={mood} size={64} className={styles.mascotImage} />
        </motion.div>
        <div>
            <h1 className={styles.stepTitle}>{title}</h1>
            <p className={styles.stepDesc}>{desc}</p>
        </div>
    </div>
);

function StepBasics({ profile, setProfile }) {
    return (
        <div className={styles.step}>
            <MascotHeader title="Aloha!" desc="Tell us a bit about yourself to personalize your journal." mood="waving" />

            <div className={styles.field}>
                <label className={styles.label}>Your Name</label>
                <input
                    className={styles.input}
                    type="text"
                    placeholder="Enter your name"
                    value={profile.name}
                    onChange={(e) => setProfile({ name: e.target.value })}
                />
            </div>

            <div className={styles.field}>
                <label className={styles.label}>Age</label>
                <div className={styles.sliderGroup}>
                    <input
                        type="range"
                        min="14"
                        max="80"
                        value={profile.age}
                        onChange={(e) => setProfile({ age: parseInt(e.target.value) })}
                        className={styles.slider}
                    />
                    <span className={styles.sliderValue}>{profile.age} yrs</span>
                </div>
            </div>

            <div className={styles.field}>
                <label className={styles.label}>Gender</label>
                <div className={styles.pillGroup}>
                    {GENDERS.map((g) => (
                        <button
                            key={g.id}
                            className={`${styles.pill} ${profile.gender === g.id ? styles.pillActive : ''}`}
                            onClick={() => setProfile({ gender: g.id })}
                        >
                            <span>{g.emoji}</span> {g.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

function StepBody({ profile, setProfile }) {
    return (
        <div className={styles.step}>
            <MascotHeader title="Body Metrics" desc="We use this to calculate your daily energy needs." mood="sleeping" />

            <div className={styles.field}>
                <label className={styles.label}>Height</label>
                <div className={styles.sliderGroup}>
                    <input
                        type="range"
                        min="120"
                        max="220"
                        value={profile.height}
                        onChange={(e) => setProfile({ height: parseInt(e.target.value) })}
                        className={styles.slider}
                    />
                    <span className={styles.sliderValue}>{profile.height} cm</span>
                </div>
            </div>

            <div className={styles.field}>
                <label className={styles.label}>Weight</label>
                <div className={styles.sliderGroup}>
                    <input
                        type="range"
                        min="30"
                        max="200"
                        value={profile.weight}
                        onChange={(e) => setProfile({ weight: parseInt(e.target.value) })}
                        className={styles.slider}
                    />
                    <span className={styles.sliderValue}>{profile.weight} kg</span>
                </div>
            </div>

            <Card variant="gradient" className={styles.infoCard}>
                <p className={styles.infoText}>
                    🌿 Your BMI is <strong>{(profile.weight / ((profile.height / 100) ** 2)).toFixed(1)}</strong>
                </p>
            </Card>
        </div>
    );
}

function StepActivity({ profile, setProfile }) {
    return (
        <div className={styles.step}>
            <MascotHeader title="Daily Activity" desc="How active are you on a typical day?" mood="surfing" />

            <div className={styles.cardGrid}>
                {ACTIVITY_LEVELS.map((level) => (
                    <Card
                        key={level.id}
                        variant={profile.activityLevel === level.id ? 'gradient' : 'outline'}
                        hoverable
                        clickable
                        onClick={() => setProfile({ activityLevel: level.id })}
                    >
                        <div className={styles.optionCard}>
                            <span className={styles.optionEmoji}>{level.emoji}</span>
                            <div>
                                <div className={styles.optionLabel}>{level.label}</div>
                                <div className={styles.optionDesc}>{level.desc}</div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}

function StepDiet({ profile, setProfile }) {
    return (
        <div className={styles.step}>
            <MascotHeader title="Dietary Vibe" desc="This helps us tailor food suggestions just for you." mood="eating" />

            <div className={styles.cardGrid}>
                {DIET_TYPES.map((diet) => (
                    <Card
                        key={diet.id}
                        variant={profile.dietType === diet.id ? 'gradient' : 'outline'}
                        hoverable
                        clickable
                        onClick={() => setProfile({ dietType: diet.id })}
                        style={profile.dietType === diet.id ? { borderColor: 'var(--stitch-blue)', boxShadow: 'var(--shadow-md)' } : {}}
                    >
                        <div className={styles.optionCard}>
                            <span className={styles.optionEmoji}>{diet.emoji}</span>
                            <span className={styles.optionLabel}>{diet.label}</span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}

function StepGoal({ profile, setProfile }) {
    return (
        <div className={styles.step}>
            <MascotHeader title="Your Journey" desc="We'll calculate the perfect calorie target for your goal." mood="happy" />

            <div className={styles.goalGrid}>
                {GOALS.map((goal) => (
                    <Card
                        key={goal.id}
                        variant={profile.goal === goal.id ? 'gradient' : 'outline'}
                        hoverable
                        clickable
                        onClick={() => setProfile({ goal: goal.id })}
                        style={profile.goal === goal.id ? { borderColor: 'var(--stitch-blue)' } : {}}
                    >
                        <div className={styles.goalCard}>
                            <span className={styles.goalEmoji}>{goal.emoji}</span>
                            <div className={styles.goalLabel}>{goal.label}</div>
                            <div className={styles.goalDesc}>{goal.desc}</div>
                        </div>
                    </Card>
                ))}
            </div>

            <Card variant="outline" className={styles.infoCard}>
                <p className={styles.infoText}>
                    ✨ You can freely change your goal later in settings.
                </p>
            </Card>
        </div>
    );
}

function StepSummary({ profile }) {
    const nutrition = calculateNutritionProfile(profile);

    return (
        <div className={styles.step}>
            <MascotHeader title="Your Journal Setup" desc="Here's what we've calculated based on your profile." mood="happy" />

            <Card variant="gradient" className={styles.summaryCard}>
                <div className={styles.bigNumber}>
                    <span className={styles.calorieNumber}>{nutrition.targetCalories}</span>
                    <span className={styles.calorieUnit}>kcal/day</span>
                </div>
                <p className={styles.summaryLabel}>Daily Nutrition Target</p>
            </Card>

            <div className={styles.macroGrid}>
                <div className={styles.macroItem} style={{ borderColor: 'var(--macro-protein)' }}>
                    <div className={styles.macroValue} style={{ color: 'var(--macro-protein)' }}>
                        {nutrition.macros.protein}g
                    </div>
                    <div className={styles.macroLabel}>Protein</div>
                </div>
                <div className={styles.macroItem} style={{ borderColor: 'var(--macro-carbs)' }}>
                    <div className={styles.macroValue} style={{ color: 'var(--macro-carbs)' }}>
                        {nutrition.macros.carbs}g
                    </div>
                    <div className={styles.macroLabel}>Carbs</div>
                </div>
                <div className={styles.macroItem} style={{ borderColor: 'var(--macro-fats)' }}>
                    <div className={styles.macroValue} style={{ color: 'var(--macro-fats)' }}>
                        {nutrition.macros.fats}g
                    </div>
                    <div className={styles.macroLabel}>Fats</div>
                </div>
            </div>

            <Card variant="outline" className={styles.detailCard}>
                <div className={styles.detailRow}>
                    <span>BMR</span><span>{nutrition.bmr} kcal</span>
                </div>
                <div className={styles.detailRow}>
                    <span>TDEE</span><span>{nutrition.tdee} kcal</span>
                </div>
                <div className={styles.detailRow}>
                    <span>Goal</span><span style={{ textTransform: 'capitalize' }}>{profile.goal} weight</span>
                </div>
            </Card>
        </div>
    );
}
