import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
    category?: string;
    priority?: 'low' | 'medium' | 'high';
    dueDate?: number;
}

interface TodoState {
    todos: Todo[];
    categories: string[];
    addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'completed'>) => void;
    toggleTodo: (id: string) => void;
    removeTodo: (id: string) => void;
    updateTodo: (id: string, text: string) => void;
    filter: 'all' | 'active' | 'completed';
    setFilter: (filter: 'all' | 'active' | 'completed') => void;
    addCategory: (category: string) => void;
}

export const useTodoStore = create<TodoState>()(
    persist(
        (set) => ({
            todos: [],
            categories: ['General', 'Work', 'Personal', 'Shopping'],
            filter: 'all',
            addTodo: (todoData) =>
                set((state) => ({
                    todos: [
                        {
                            id: Date.now().toString(),
                            completed: false,
                            createdAt: Date.now(),
                            category: todoData.category || 'General',
                            priority: todoData.priority || 'medium',
                            ...todoData,
                        },
                        ...state.todos,
                    ],
                })),
            toggleTodo: (id) =>
                set((state) => ({
                    todos: state.todos.map((todo) =>
                        todo.id === id ? { ...todo, completed: !todo.completed } : todo
                    ),
                })),
            removeTodo: (id) =>
                set((state) => ({
                    todos: state.todos.filter((todo) => todo.id !== id),
                })),
            updateTodo: (id, text) =>
                set((state) => ({
                    todos: state.todos.map((todo) =>
                        todo.id === id ? { ...todo, text } : todo
                    ),
                })),
            setFilter: (filter) => set({ filter }),
            addCategory: (category) =>
                set((state) => ({
                    categories: [...state.categories, category],
                })),
        }),
        {
            name: 'todo-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
