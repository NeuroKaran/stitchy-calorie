'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './BottomNav.module.css';

const NAV_ITEMS = [
    {
        href: '/dashboard',
        label: 'Home',
        icon: (active) => (
            <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? 'var(--stitch-blue)' : 'none'} stroke={active ? 'var(--stitch-blue)' : 'var(--text-tertiary)'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
    },
    {
        href: '/insights',
        label: 'Insights',
        icon: (active) => (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'var(--stitch-blue)' : 'var(--text-tertiary)'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
        ),
    },
    {
        href: '/scan',
        label: 'Scan',
        icon: () => (
            <svg width="28" height="28" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Mini Stitch head */}
                <circle cx="40" cy="42" r="18" fill="#4169E1" />
                <ellipse cx="20" cy="22" rx="8" ry="14" fill="#4169E1" transform="rotate(-20 20 22)" />
                <ellipse cx="20" cy="22" rx="4" ry="9" fill="#7EB6E8" transform="rotate(-20 20 22)" />
                <ellipse cx="60" cy="22" rx="8" ry="14" fill="#4169E1" transform="rotate(20 60 22)" />
                <ellipse cx="60" cy="22" rx="4" ry="9" fill="#7EB6E8" transform="rotate(20 60 22)" />
                <ellipse cx="34" cy="40" rx="4.5" ry="5.5" fill="white" />
                <ellipse cx="46" cy="40" rx="4.5" ry="5.5" fill="white" />
                <circle cx="35.5" cy="40" r="2.2" fill="#1a1a2e" />
                <circle cx="44.5" cy="40" r="2.2" fill="#1a1a2e" />
                <ellipse cx="40" cy="45" rx="2.2" ry="1.5" fill="#2a2a4e" />
                <path d="M35 48 Q37.5 52 40 51 Q42.5 52 45 48" stroke="#1a1a2e" strokeWidth="1.3" fill="none" strokeLinecap="round" />
                <ellipse cx="40" cy="64" rx="14" ry="10" fill="#4169E1" />
                <ellipse cx="40" cy="66" rx="9" ry="6" fill="#7EB6E8" />
            </svg>
        ),
        isCTA: true,
    },
    {
        href: '/history',
        label: 'History',
        icon: (active) => (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'var(--stitch-blue)' : 'var(--text-tertiary)'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
];

export default function BottomNav() {
    const pathname = usePathname();

    // Don't show on onboarding or login pages
    if (pathname === '/onboarding' || pathname === '/login' || pathname === '/') return null;

    return (
        <nav className={styles.nav}>
            {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`${styles.item} ${isActive ? styles.active : ''} ${item.isCTA ? styles.cta : ''}`}
                    >
                        {item.isCTA ? (
                            <div className={styles.ctaButton}>
                                {item.icon(isActive)}
                            </div>
                        ) : (
                            <>
                                {item.icon(isActive)}
                                <span className={styles.label}>{item.label}</span>
                            </>
                        )}
                    </Link>
                );
            })}
        </nav>
    );
}
