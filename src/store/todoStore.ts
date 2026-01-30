import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
    category: string;
    priority: string;
    dueDate?: number;
}

interface TodoState {
    todos: Todo[];
    categories: string[];
    priorities: string[];
    addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'completed'>) => void;
    toggleTodo: (id: string) => void;
    removeTodo: (id: string) => void;
    updateTodo: (id: string, text: string) => void;
    filter: 'all' | 'active' | 'completed';
    categoryFilter?: string;
    priorityFilter?: string;
    setFilter: (filter: 'all' | 'active' | 'completed') => void;
    setCategoryFilter: (category?: string) => void;
    setPriorityFilter: (priority?: string) => void;
    addCategory: (category: string) => void;
    addPriority: (priority: string) => void;
}

export const useTodoStore = create<TodoState>()(
    persist(
        (set) => ({
            todos: [],
            categories: ['General', 'Work', 'Personal', 'Shopping'],
            priorities: ['Low', 'Medium', 'High'],
            filter: 'all',
            categoryFilter: undefined,
            priorityFilter: undefined,
            addTodo: (todoData) =>
                set((state) => ({
                    todos: [
                        {
                            id: Date.now().toString(),
                            completed: false,
                            createdAt: Date.now(),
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
            setCategoryFilter: (category) => set({ categoryFilter: category }),
            setPriorityFilter: (priority) => set({ priorityFilter: priority }),
            addCategory: (category) =>
                set((state) => {
                    if (category.length > 20 || state.categories.includes(category)) return state;
                    return { categories: [...state.categories, category] };
                }),
            addPriority: (priority) =>
                set((state) => {
                    if (priority.length > 20 || state.priorities.includes(priority)) return state;
                    return { priorities: [...state.priorities, priority] };
                }),
        }),
        {
            name: 'todo-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
