'use client';

import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import useStore from '@/store/useStore';

/**
 * Listens for Supabase auth state changes and keeps the
 * Zustand store in sync.  This ensures the Supabase client
 * always has a valid JWT attached so RLS-protected queries
 * (like the profiles upsert) get a 200 instead of a 401.
 */
export default function AuthProvider({ children }) {
    const setUser = useStore((s) => s.setUser);

    useEffect(() => {
        // 1. Restore session from Supabase's own localStorage on mount
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                const u = session.user;
                setUser({
                    id: u.id,
                    email: u.email,
                    name: u.user_metadata?.name || u.email?.split('@')[0] || '',
                });
            }
        });

        // 2. Keep Zustand in sync whenever the session changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                const u = session.user;
                setUser({
                    id: u.id,
                    email: u.email,
                    name: u.user_metadata?.name || u.email?.split('@')[0] || '',
                });
            }
        });

        return () => subscription.unsubscribe();
    }, [setUser]);

    return children;
}
