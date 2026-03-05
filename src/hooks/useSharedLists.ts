import { useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { SharedList } from '../types';
import { useAuth } from '../contexts/AuthContext';

export const useSharedLists = () => {
    const [sharedLists, setSharedLists] = useState<SharedList[]>([]);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const fetchSharedLists = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        const { data, error } = await supabase
            .from('shared_lists')
            .select('*')
            .eq('owner_id', user.id);

        if (!error && data) {
            setSharedLists(data);
        }
        setLoading(false);
    }, [user]);

    useEffect(() => {
        fetchSharedLists();
    }, [fetchSharedLists]);

    const shareWithEmail = async (email: string) => {
        if (!user) return { error: 'Not authenticated' };

        const existing = sharedLists.find(s => s.shared_with_email === email);
        if (existing) return { error: 'Already shared with this user' };

        const { data, error } = await supabase
            .from('shared_lists')
            .insert({ owner_id: user.id, shared_with_email: email })
            .select()
            .single();

        if (error) {
            if (error.code === '23505') return { error: 'Already shared with this user' };
            return { error: error.message };
        }

        if (data) {
            setSharedLists(prev => [...prev, data]);
        }
        return { data };
    };

    const removeShare = async (id: string) => {
        const { error } = await supabase
            .from('shared_lists')
            .delete()
            .eq('id', id);

        if (!error) {
            setSharedLists(prev => prev.filter(s => s.id !== id));
        }
        return { error };
    };

    return { sharedLists, loading, shareWithEmail, removeShare };
};
