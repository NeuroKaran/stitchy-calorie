'use client';

import { useRouter } from 'next/navigation';
import styles from './BackButton.module.css';

export default function BackButton({ label, className }) {
    const router = useRouter();

    return (
        <button
            className={`${styles.backBtn} ${className || ''}`}
            onClick={() => router.push('/dashboard')}
            aria-label="Go to dashboard"
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
            </svg>
            {label && <span className={styles.label}>{label}</span>}
        </button>
    );
}
