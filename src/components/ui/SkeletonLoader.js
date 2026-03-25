'use client';

import styles from './SkeletonLoader.module.css';

/**
 * Warm-themed skeleton loader
 */
export default function SkeletonLoader({ variant = 'text', lines = 3 }) {
    if (variant === 'card') {
        return (
            <div className={styles.card}>
                <div className={`${styles.line} ${styles.wide}`} />
                {Array.from({ length: lines }).map((_, i) => (
                    <div key={i} className={`${styles.line} ${i === lines - 1 ? styles.short : ''}`} />
                ))}
            </div>
        );
    }

    return (
        <div className={styles.textBlock}>
            {Array.from({ length: lines }).map((_, i) => (
                <div key={i} className={`${styles.line} ${i === lines - 1 ? styles.short : ''}`} />
            ))}
        </div>
    );
}
