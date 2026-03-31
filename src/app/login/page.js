'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import useStore from '@/store/useStore';
import { supabase } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import StitchMascot from '@/components/ui/StitchMascot';
import styles from './page.module.css';

export default function LoginPage() {
    const router = useRouter();
    const setUser = useStore((s) => s.setUser);
    const setProfile = useStore((s) => s.setProfile);
    const [mode, setMode] = useState('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (mode === 'signup') {
                // Sign up with Supabase
                const { data, error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { name: name || email.split('@')[0] },
                    },
                });

                if (signUpError) throw signUpError;

                // Store user in Zustand
                const userName = name || data.user?.user_metadata?.name || email.split('@')[0];
                setUser({
                    id: data.user.id,
                    email: data.user.email,
                    name: userName,
                });

                const currentProfile = useStore.getState().profile;
                await supabase.from('profiles').upsert({
                    id: data.user.id,
                    name: userName,
                    age: currentProfile.age,
                    gender: currentProfile.gender,
                    height: currentProfile.height,
                    weight: currentProfile.weight,
                    activity_level: currentProfile.activityLevel,
                    diet_type: currentProfile.dietType,
                    goal: currentProfile.goal,
                    target_calories: null,
                    updated_at: new Date().toISOString(),
                });

                setProfile({ name: userName });
                router.push('/dashboard');
            } else {
                // Sign in with Supabase
                const { data, error: signInError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (signInError) throw signInError;

                // Store user in Zustand
                const userName = data.user?.user_metadata?.name || email.split('@')[0];
                setUser({
                    id: data.user.id,
                    email: data.user.email,
                    name: userName,
                });

                // Fetch existing profile from Supabase
                const { data: profileData, error: profileError } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', data.user.id)
                    .single();

                if (profileData && !profileError) {
                    setProfile({
                        name: userName,
                        age: profileData.age,
                        gender: profileData.gender,
                        height: profileData.height,
                        weight: profileData.weight,
                        activityLevel: profileData.activity_level,
                        dietType: profileData.diet_type,
                        goal: profileData.goal,
                    });
                } else {
                    setProfile({ name: userName });
                }

                router.push('/dashboard');
            }
        } catch (err) {
            setError(err.message || 'Authentication failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className={styles.page}>
            {/* Decorative elements */}
            <div className={styles.deco}>
                <span className={styles.floatEl} style={{ top: '8%', right: '15%' }}>🌺</span>
                <span className={styles.floatEl} style={{ bottom: '15%', left: '10%', fontSize: '16px' }}>🌴</span>
            </div>

            <div className={styles.container}>
                {/* Logo */}
                <div className={styles.logoArea}>
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                        className={styles.logoWrapper}
                    >
                        <StitchMascot mood="happy" size={90} />
                    </motion.div>
                    <h1 className={styles.title}>Stichy</h1>
                    <p className={styles.tagline}>aloha! your smart calorie buddy</p>
                </div>

                {/* Auth Form */}
                <form className={styles.form} onSubmit={handleSubmit}>
                    <h2 className={styles.formTitle}>
                        {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                    </h2>

                    {mode === 'signup' && (
                        <div className={styles.field}>
                            <label className={styles.label}>Name</label>
                            <input
                                className={styles.input}
                                type="text"
                                placeholder="Your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    )}

                    <div className={styles.field}>
                        <label className={styles.label}>Email</label>
                        <input
                            className={styles.input}
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Password</label>
                        <input
                            className={styles.input}
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                        />
                    </div>

                    {error && <p className={styles.error}>{error}</p>}

                    <Button type="submit" variant="primary" fullWidth loading={loading} size="lg">
                        {mode === 'login' ? 'Sign In' : 'Sign Up'}
                    </Button>

                    <div className={styles.divider}>
                        <span className={styles.dividerLine} />
                        <span className={styles.dividerText}>or</span>
                        <span className={styles.dividerLine} />
                    </div>

                    <Button
                        type="button"
                        variant="secondary"
                        fullWidth
                        onClick={() => {
                            setUser({ id: 'guest', email: 'guest@stichy.app', name: 'Guest' });
                            router.push('/dashboard');
                        }}
                    >
                        Continue as Guest
                    </Button>

                    <p className={styles.switchMode}>
                        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                        <button
                            type="button"
                            className={styles.switchBtn}
                            onClick={() => {
                                setMode(mode === 'login' ? 'signup' : 'login');
                                setError('');
                            }}
                        >
                            {mode === 'login' ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </form>
            </div>
        </main>
    );
}
