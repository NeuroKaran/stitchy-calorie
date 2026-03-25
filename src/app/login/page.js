'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import useStore from '@/store/useStore';
import Button from '@/components/ui/Button';
import StitchMascot from '@/components/ui/StitchMascot';
import styles from './page.module.css';

export default function LoginPage() {
    const router = useRouter();
    const setUser = useStore((s) => s.setUser);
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
            await new Promise((res) => setTimeout(res, 800));
            setUser({ id: '1', email, name: name || email.split('@')[0] });
            router.push('/dashboard');
        } catch (err) {
            setError(err.message || 'Authentication failed');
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
                            setUser({ id: '1', email: 'guest@stichy.app', name: 'Guest' });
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
                            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                        >
                            {mode === 'login' ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </form>
            </div>
        </main>
    );
}
