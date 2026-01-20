'use client';

import { Todo } from '@/store/slices/todoSlice';
import { useAppDispatch } from '@/store/hooks';
import { deleteTodo, toggleTodoStatus } from '@/store/slices/todoSlice';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trash2, Edit2, Clock, Calendar, Undo2 } from 'lucide-react';

interface TodoItemProps {
    todo: Todo;
    onEdit: (todo: Todo) => void;
}

export default function TodoItem({ todo, onEdit }: TodoItemProps) {
    const dispatch = useAppDispatch();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        // No confirm dialog for cleaner UX - could add undo toast instead
        setIsDeleting(true);
        await dispatch(deleteTodo(todo._id));
        toast.info('Todo deleted');
        setIsDeleting(false);
    };

    const handleToggle = async () => {
        await dispatch(toggleTodoStatus({
            id: todo._id,
            status: todo.status === 'completed' ? 'pending' : 'completed'
        }));
    };

    const isCompleted = todo.status === 'completed';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -4 }}
            className={`group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 ${isCompleted ? 'opacity-75' : 'opacity-100'
                }`}
        >
            {/* Visual Status Indicator Strip */}
            <div
                className={`absolute top-0 left-0 w-1.5 h-full transition-colors duration-300 ${isCompleted ? 'bg-green-500' : 'bg-blue-500'
                    }`}
            />

            <div className="p-5 pl-7 flex flex-col h-full">
                {/* Header: Title & Actions */}
                <div className="flex justify-between items-start mb-3 gap-2">
                    <h3 className={`font-bold text-lg leading-snug break-words flex-1 transition-all duration-300 ${isCompleted ? 'text-gray-500 line-through decoration-2 decoration-gray-400' : 'text-gray-800 dark:text-gray-100'
                        }`}>
                        {todo.title}
                    </h3>

                    <div className="flex items-center gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={() => onEdit(todo)}
                            className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        >
                            <Edit2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Description */}
                <p className={`text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 ${isCompleted ? 'line-through opacity-70' : ''}`}>
                    {todo.description}
                </p>

                {/* Image Attachment */}
                {todo.image && (
                    <div className="mb-4 rounded-xl overflow-hidden h-40 w-full relative group/image">
                        <img
                            src={todo.image}
                            alt={todo.title}
                            className={`w-full h-full object-cover transition-transform duration-500 group-hover/image:scale-105 ${isCompleted ? 'grayscale' : ''}`}
                        />
                    </div>
                )}

                {/* Footer: Date & Primary Action */}
                <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(todo.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                            onClick={handleToggle}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${isCompleted
                                    ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400'
                                    : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400'
                                }`}
                        >
                            {isCompleted ? (
                                <>
                                    <Undo2 className="w-3.5 h-3.5" />
                                    Undo
                                </>
                            ) : (
                                <>
                                    <Check className="w-3.5 h-3.5" />
                                    Done
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
