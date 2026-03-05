export interface Task {
    id: string;
    user_id: string;
    title: string;
    description: string | null;
    completed: boolean;
    category: string | null;
    due_date: string | null;
    created_at: string;
}

export interface SharedList {
    id: string;
    owner_id: string;
    shared_with_email: string;
    created_at: string;
}
