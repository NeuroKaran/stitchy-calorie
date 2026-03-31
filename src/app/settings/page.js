'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import useStore from '@/store/useStore';
import { supabase } from '@/lib/supabase';
import { calculateNutritionProfile } from '@/lib/nutrition';

/** Map local camelCase profile to Supabase snake_case columns */
const toDbRow = (id, profile, targets) => ({
    id,
    name: profile.name,
    age: profile.age,
    gender: profile.gender,
    height: profile.height,
    weight: profile.weight,
    activity_level: profile.activityLevel,
    diet_type: profile.dietType,
    goal: profile.goal,
    target_calories: targets?.targetCalories ?? null,
    updated_at: new Date().toISOString(),
});
import { ACTIVITY_LEVELS, DIET_TYPES, GOALS, GENDERS } from '@/lib/constants';
import BottomNav from '@/components/layout/BottomNav';
import BackButton from '@/components/ui/BackButton';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import StitchMascot from '@/components/ui/StitchMascot';
import styles from './page.module.css';

const DEFAULTS = {
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    activityLevel: 'moderate',
    dietType: 'nonveg',
    goal: 'maintain',
};

const clampNumber = (value, min, max, fallback) => {
    const parsed = Number(value);
    if (Number.isNaN(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
};

const buildFormState = (profile, user) => ({
    name: profile?.name || user?.name || '',
    age: profile?.age ?? DEFAULTS.age,
    gender: profile?.gender ?? DEFAULTS.gender,
    height: profile?.height ?? DEFAULTS.height,
    weight: profile?.weight ?? DEFAULTS.weight,
    activityLevel: profile?.activityLevel ?? DEFAULTS.activityLevel,
    dietType: profile?.dietType ?? DEFAULTS.dietType,
    goal: profile?.goal ?? DEFAULTS.goal,
});

export default function SettingsPage() {
    const router = useRouter();
    const { user, profile, setUser, setProfile, setNutritionTargets, logout } = useStore();
    const [form, setForm] = useState(() => buildFormState(profile, user));
    const [saving, setSaving] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    useEffect(() => {
        setForm(buildFormState(profile, user));
    }, [profile, user]);

    const hasChanges = useMemo(() => {
        const currentName = (profile?.name || user?.name || '').trim();
        return (
            form.name.trim() !== currentName ||
            form.age !== (profile?.age ?? DEFAULTS.age) ||
            form.gender !== (profile?.gender ?? DEFAULTS.gender) ||
            form.height !== (profile?.height ?? DEFAULTS.height) ||
            form.weight !== (profile?.weight ?? DEFAULTS.weight) ||
            form.activityLevel !== (profile?.activityLevel ?? DEFAULTS.activityLevel) ||
            form.dietType !== (profile?.dietType ?? DEFAULTS.dietType) ||
            form.goal !== (profile?.goal ?? DEFAULTS.goal)
        );
    }, [form, profile, user]);

    const updateField = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!hasChanges || saving) return;

        setSaving(true);
        setStatus({ type: '', message: '' });

        const name = form.name.trim() || user?.name || 'Foodie';
        const nextProfile = {
            ...profile,
            name,
            age: clampNumber(form.age, 14, 80, DEFAULTS.age),
            gender: form.gender,
            height: clampNumber(form.height, 120, 220, DEFAULTS.height),
            weight: clampNumber(form.weight, 30, 220, DEFAULTS.weight),
            activityLevel: form.activityLevel,
            dietType: form.dietType,
            goal: form.goal,
        };

        try {
            setProfile(nextProfile);
            setNutritionTargets(calculateNutritionProfile(nextProfile));
            const nextUser = user ? { ...user, name } : null;

            if (nextUser) {
                setUser(nextUser);
            }

            let syncFailed = false;
            if (nextUser?.id && nextUser.id !== 'guest') {
                const { error } = await supabase.auth.updateUser({
                    data: { name },
                });

                const targets = calculateNutritionProfile(nextProfile);
                const row = toDbRow(nextUser.id, nextProfile, targets);
                console.log('[Stichy] Upserting profile row:', row);
                const { error: profileError, data: upsertData } = await supabase
                    .from('profiles')
                    .upsert(row)
                    .select();
                console.log('[Stichy] Upsert result:', { upsertData, profileError });

                if (error || profileError) {
                    console.error('[Stichy] Sync errors:', { authError: error, profileError });
                    syncFailed = true;
                }
            } else {
                console.log('[Stichy] Skipping Supabase sync – user is guest or not logged in. User ID:', nextUser?.id);
            }

            setForm(buildFormState(nextProfile, nextUser));
            setStatus({
                type: syncFailed ? 'warning' : 'success',
                message: syncFailed
                    ? 'Saved locally, but we could not sync your account name right now.'
                    : 'Settings saved successfully.',
            });
        } catch (err) {
            setStatus({
                type: 'warning',
                message: 'Could not save settings. Please try again.',
            });
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = async () => {
        try {
            await supabase.auth.signOut();
            logout(); // Clear Zustand store
            router.push('/login');
        } catch (err) {
            setStatus({
                type: 'warning',
                message: 'Could not log out. Please try again.',
            });
        }
    };

    return (
        <>
            <main className={styles.page}>
                <header className={styles.header}>
                    <BackButton />
                    <div>
                        <h1 className={styles.title}>Settings</h1>
                        <p className={styles.subtitle}>Update your profile, preferences, and nutrition goals</p>
                    </div>
                </header>

                <Card variant="gradient" className={styles.hero}>
                    <div className={styles.heroMascot}>
                        <StitchMascot mood="happy" size={58} />
                    </div>
                    <div>
                        <p className={styles.heroTitle}>Tune your experience</p>
                        <p className={styles.heroText}>Changes here update your calorie and macro targets instantly.</p>
                    </div>
                </Card>

                <form className={styles.form} onSubmit={handleSave}>
                    <Card className={styles.section}>
                        <h2 className={styles.sectionTitle}>Personal Information</h2>

                        <div className={styles.field}>
                            <label className={styles.label}>Name</label>
                            <input
                                className={styles.input}
                                type="text"
                                placeholder="Your name"
                                value={form.name}
                                onChange={(e) => updateField('name', e.target.value)}
                            />
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>Email</label>
                            <div className={styles.readOnly}>{user?.email || 'Guest account'}</div>
                        </div>

                        <div className={styles.metricsGrid}>
                            <div className={styles.field}>
                                <label className={styles.label}>Age</label>
                                <input
                                    className={styles.input}
                                    type="number"
                                    min={14}
                                    max={80}
                                    value={form.age}
                                    onChange={(e) => updateField('age', Number(e.target.value))}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Height (cm)</label>
                                <input
                                    className={styles.input}
                                    type="number"
                                    min={120}
                                    max={220}
                                    value={form.height}
                                    onChange={(e) => updateField('height', Number(e.target.value))}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Weight (kg)</label>
                                <input
                                    className={styles.input}
                                    type="number"
                                    min={30}
                                    max={220}
                                    value={form.weight}
                                    onChange={(e) => updateField('weight', Number(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>Gender</label>
                            <div className={styles.pillGroup}>
                                {GENDERS.map((gender) => (
                                    <button
                                        key={gender.id}
                                        type="button"
                                        className={`${styles.pill} ${form.gender === gender.id ? styles.pillActive : ''}`}
                                        onClick={() => updateField('gender', gender.id)}
                                    >
                                        <span>{gender.emoji}</span>
                                        <span>{gender.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Card>

                    <Card className={styles.section}>
                        <h2 className={styles.sectionTitle}>Preferences</h2>

                        <div className={styles.preferenceBlock}>
                            <p className={styles.preferenceLabel}>Activity Level</p>
                            <div className={styles.preferenceList}>
                                {ACTIVITY_LEVELS.map((level) => (
                                    <button
                                        key={level.id}
                                        type="button"
                                        className={`${styles.preferenceBtn} ${form.activityLevel === level.id ? styles.preferenceBtnActive : ''}`}
                                        onClick={() => updateField('activityLevel', level.id)}
                                    >
                                        <span>{level.emoji}</span>
                                        <div>
                                            <p>{level.label}</p>
                                            <small>{level.desc}</small>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.preferenceBlock}>
                            <p className={styles.preferenceLabel}>Diet Type</p>
                            <div className={styles.tagGrid}>
                                {DIET_TYPES.map((diet) => (
                                    <button
                                        key={diet.id}
                                        type="button"
                                        className={`${styles.tagBtn} ${form.dietType === diet.id ? styles.tagBtnActive : ''}`}
                                        onClick={() => updateField('dietType', diet.id)}
                                    >
                                        <span>{diet.emoji}</span>
                                        <span>{diet.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.preferenceBlock}>
                            <p className={styles.preferenceLabel}>Goal</p>
                            <div className={styles.tagGrid}>
                                {GOALS.map((goal) => (
                                    <button
                                        key={goal.id}
                                        type="button"
                                        className={`${styles.tagBtn} ${form.goal === goal.id ? styles.tagBtnActive : ''}`}
                                        onClick={() => updateField('goal', goal.id)}
                                    >
                                        <span>{goal.emoji}</span>
                                        <span>{goal.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Card>

                    <div className={styles.actions}>
                        {status.message && (
                            <p className={`${styles.status} ${status.type === 'warning' ? styles.statusWarning : styles.statusSuccess}`}>
                                {status.message}
                            </p>
                        )}
                        <Button type="submit" variant="primary" size="lg" fullWidth loading={saving} disabled={!hasChanges}>
                            Save Changes
                        </Button>
                        <Button type="button" variant="danger" size="lg" fullWidth onClick={handleLogout}>
                            Log Out
                        </Button>
                    </div>
                </form>
            </main>
            <BottomNav />
        </>
    );
}
