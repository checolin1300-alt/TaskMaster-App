import React, { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskItem } from '../components/TaskItem';
import { TaskForm } from '../components/TaskForm';
import { Modal } from '../components/Modal';
import { ShareListModal } from '../components/ShareListModal';
import type { Task } from '../types';
import { Search, Plus, Filter, Users, CheckSquare } from 'lucide-react';

export const Tasks: React.FC = () => {
    const { tasks, loading, addTask, updateTask, deleteTask } = useTasks();
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState<Task | undefined>(undefined);

    const filteredTasks = tasks.filter((task) => {
        // Search filter
        const matchesSearch =
            task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (task.description?.toLowerCase().includes(searchQuery.toLowerCase()));

        // Status filter
        const matchesStatus =
            filterStatus === 'all' ? true :
                filterStatus === 'completed' ? task.completed :
                    !task.completed;

        return matchesSearch && matchesStatus;
    });

    const handleToggle = async (id: string, completed: boolean) => {
        await updateTask(id, { completed });
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            await deleteTask(id);
        }
    };

    const handleSubmit = async (data: Partial<Task>) => {
        if (taskToEdit) {
            await updateTask(taskToEdit.id, data);
        } else {
            await addTask(data);
        }
        setIsModalOpen(false);
        setTaskToEdit(undefined);
    };

    const openAddModal = () => {
        setTaskToEdit(undefined);
        setIsModalOpen(true);
    };

    const openEditModal = (task: Task) => {
        setTaskToEdit(task);
        setIsModalOpen(true);
    };

    if (loading) {
        return <div className="flex h-64 items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Tasks</h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        You have {tasks.filter(t => !t.completed).length} pending tasks
                    </p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                        onClick={() => setIsShareModalOpen(true)}
                        className="flex-1 sm:flex-none inline-flex justify-center items-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-lg text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    >
                        <Users className="h-5 w-5 mr-2" />
                        Share
                    </button>
                    <button
                        onClick={openAddModal}
                        className="flex-1 sm:flex-none inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    >
                        <Plus className="h-5 w-5 mr-2" />
                        Add Task
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Filter className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                        className="block w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-1 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors cursor-pointer appearance-none"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as any)}
                    >
                        <option value="all">All Tasks</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>

            <div className="space-y-3">
                {filteredTasks.length === 0 ? (
                    <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                        <div className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-4">
                            <CheckSquare className="h-12 w-12" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">No tasks found</h3>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            {searchQuery ? "We couldn't find any tasks matching your search." : "Get started by creating a new task."}
                        </p>
                        {!searchQuery && (
                            <button
                                onClick={openAddModal}
                                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-indigo-700 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 dark:hover:bg-indigo-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                Create Task
                            </button>
                        )}
                    </div>
                ) : (
                    filteredTasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={handleToggle}
                            onEdit={openEditModal}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={taskToEdit ? 'Edit Task' : 'Create New Task'}
            >
                <TaskForm
                    initialData={taskToEdit}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>

            <ShareListModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
            />
        </div>
    );
};
