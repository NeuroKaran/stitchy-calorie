'use client';

import styles from './ProgressRing.module.css';

/**
 * Organic circular SVG Progress Ring for calorie budget display
 * @param {number} progress - 0 to 100
 * @param {number} size - diameter in px
 * @param {number} strokeWidth
 */
export default function ProgressRing({
    progress = 0,
    size = 180,
    strokeWidth = 14,
    children,
}) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (Math.min(progress, 100) / 100) * circumference;

    // Warm earthy color changes based on progress
    const getColor = () => {
        if (progress > 100) return 'var(--accent-danger)';
        if (progress > 85) return 'var(--accent-warning)';
        return 'url(#ringGradientWarm)';
    };

    return (
        <div className={styles.container} style={{ width: size, height: size }}>
            <svg width={size} height={size} className={styles.svg}>
                <defs>
                    <linearGradient id="ringGradientWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#A8B89C" />
                        <stop offset="50%" stopColor="#3B3FC7" />
                        <stop offset="100%" stopColor="#B8A9C9" />
                    </linearGradient>
                    <filter id="ringGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>
                {/* Background track */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--bg-tertiary)"
                    strokeWidth={strokeWidth}
                />
                {/* Progress arc */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={getColor()}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className={styles.progress}
                    transform={`rotate(-90 ${size / 2} ${size / 2})`}
                    filter="url(#ringGlow)"
                />
            </svg>
            <div className={styles.content}>
                {children}
            </div>
        </div>
    );
}
