'use client';

import styles from './MacroBar.module.css';

/**
 * Animated horizontal bar for macro breakdown
 * @param {string} label - 'Protein', 'Carbs', 'Fats'
 * @param {number} current - grams consumed
 * @param {number} target - grams target
 * @param {string} color - CSS color
 */
export default function MacroBar({ label, current = 0, target = 1, color, unit = 'g' }) {
    const percentage = Math.min((current / target) * 100, 100);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.label}>{label}</span>
                <span className={styles.values}>
                    <strong>{Math.round(current)}</strong>
                    <span className={styles.separator}>/</span>
                    <span className={styles.target}>{target}{unit}</span>
                </span>
            </div>
            <div className={styles.track}>
                <div
                    className={styles.fill}
                    style={{
                        width: `${percentage}%`,
                        background: color || 'var(--gradient-primary)',
                    }}
                />
            </div>
        </div>
    );
}
