'use client';

import styles from './Card.module.css';

/**
 * Glassmorphism Card component
 * @param {'default'|'gradient'|'outline'} variant
 * @param {boolean} hoverable
 * @param {boolean} clickable
 */
export default function Card({
    children,
    variant = 'default',
    hoverable = false,
    clickable = false,
    className = '',
    onClick,
    style,
    ...props
}) {
    const Component = clickable ? 'button' : 'div';
    return (
        <Component
            className={`${styles.card} ${styles[variant]} ${hoverable ? styles.hoverable : ''} ${clickable ? styles.clickable : ''} ${className}`}
            onClick={onClick}
            style={style}
            {...props}
        >
            {children}
        </Component>
    );
}
