'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import useStore from '@/store/useStore';
import StitchMascot from '@/components/ui/StitchMascot';
import styles from './page.module.css';

export default function Home() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const onboardingComplete = useStore((s) => s.onboardingComplete);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!onboardingComplete) {
        router.push('/onboarding');
      } else if (!user) {
        router.push('/login');
      } else {
        router.push('/dashboard');
      }
    }, 2200);
    return () => clearTimeout(timer);
  }, [onboardingComplete, user, router]);

  return (
    <main className={styles.splash}>
      {/* Subtle decorative elements */}
      <div className={styles.deco}>
        <span className={styles.hibiscus} style={{ top: '15%', left: '10%' }}>🌺</span>
        <span className={styles.hibiscus} style={{ bottom: '20%', right: '12%', fontSize: '18px' }}>🌸</span>
        <span className={styles.hibiscus} style={{ top: '25%', right: '15%', fontSize: '14px' }}>🍃</span>
      </div>

      <div className={styles.content}>
        <motion.div
          className={styles.logoContainer}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
        >
          <StitchMascot mood="waving" size={100} />
          <div className={styles.glow} />
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Stichy
        </motion.h1>

        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          smart calorie tracker
        </motion.p>

        <motion.div
          className={styles.loader}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className={styles.dot} />
          <div className={styles.dot} />
          <div className={styles.dot} />
        </motion.div>
      </div>
    </main>
  );
}
