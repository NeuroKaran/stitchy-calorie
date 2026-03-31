'use client';

import AuthProvider from '@/components/providers/AuthProvider';

export default function ClientProviders({ children }) {
    return <AuthProvider>{children}</AuthProvider>;
}
