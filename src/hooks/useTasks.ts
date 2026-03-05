import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { Task } from '../types';
import { useAuth } from '../contexts/AuthContext';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    const fetchTasks = useCallback(async () => {
        if (!user) return;
        try {
            const { data, error } = await supabase
                .from('tasks')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setTasks(data as Task[] || []);
        } catch (err) {
            console.error('Error fetching tasks:', err);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    useEffect(() => {
        if (!user) return;

        const channel = supabase
            .channel('tasks-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'tasks',
                },
                (payload) => {
                    if (payload.eventType === 'INSERT') {
                        setTasks((prev) => {
                            // Ensure we don't insert duplicate if optimistic update occurred
                            const exists = prev.find(t => t.id === payload.new.id);
                            if (exists) return prev;
                            return [payload.new as Task, ...prev];
                        });
                    } else if (payload.eventType === 'UPDATE') {
                        setTasks((prev) =>
                            prev.map((t) => (t.id === payload.new.id ? (payload.new as Task) : t))
                        );
                    } else if (payload.eventType === 'DELETE') {
                        setTasks((prev) => prev.filter((t) => t.id !== payload.old.id));
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user]);

    const addTask = async (task: Partial<Task>) => {
        if (!user) return;
        const { data, error } = await supabase
            .from('tasks')
            .insert([{ ...task, user_id: user.id }])
            .select()
            .single();

        if (error) throw error;
        return data;
    };

    const updateTask = async (id: string, updates: Partial<Task>) => {
        const { error } = await supabase
            .from('tasks')
            .update(updates)
            .eq('id', id);

        if (error) throw error;
    };

    const deleteTask = async (id: string) => {
        const { error } = await supabase
            .from('tasks')
            .delete()
            .eq('id', id);

        if (error) throw error;
    };

    return { tasks, loading, addTask, updateTask, deleteTask, refetch: fetchTasks };
};
