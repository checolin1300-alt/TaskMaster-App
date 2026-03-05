import React from 'react';
import type { Task } from '../types';
import { format, isPast, isToday } from 'date-fns';
import { Pencil, Trash2, Calendar } from 'lucide-react';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string, completed: boolean) => void;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
}

const categoryColors: Record<string, string> = {
    work: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    personal: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    study: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    errands: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    other: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onEdit, onDelete }) => {
    const isOverdue = task.due_date && isPast(new Date(task.due_date)) && !task.completed;
    const isDueToday = task.due_date && isToday(new Date(task.due_date)) && !task.completed;

    return (
        <div
            className={`group flex items-start gap-4 p-4 rounded-xl border bg-white dark:bg-gray-800 transition-all shadow-sm hover:shadow-md ${task.completed
                ? 'border-gray-200 dark:border-gray-700 opacity-60'
                : isOverdue
                    ? 'border-red-300 dark:border-red-800/50'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
        >
            <div className="pt-1">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={(e) => onToggle(task.id, e.target.checked)}
                    className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 cursor-pointer transition-all"
                />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <h4 className={`text-base font-medium truncate ${task.completed ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                        {task.title}
                    </h4>
                    {task.category && (
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${categoryColors[task.category] || categoryColors.other}`}>
                            {task.category}
                        </span>
                    )}
                </div>

                {task.description && (
                    <p className={`text-sm mb-3 line-clamp-2 ${task.completed ? 'text-gray-500 dark:text-gray-500' : 'text-gray-600 dark:text-gray-400'}`}>
                        {task.description}
                    </p>
                )}

                {task.due_date && (
                    <div className={`flex items-center text-xs font-medium mt-2
            ${isOverdue ? 'text-red-600 dark:text-red-400' : isDueToday ? 'text-amber-600 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400'}
          `}>
                        <Calendar className="h-3.5 w-3.5 mr-1" />
                        {format(new Date(task.due_date), 'MMM d, yyyy h:mm a')}
                        {isOverdue && ' (Overdue)'}
                        {isDueToday && ' (Due Today)'}
                    </div>
                )}
            </div>

            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 transition-opacity">
                <button
                    onClick={() => onEdit(task)}
                    className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                    title="Edit"
                >
                    <Pencil className="h-4 w-4" />
                </button>
                <button
                    onClick={() => onDelete(task.id)}
                    className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    title="Delete"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};
