import { create } from 'zustand';
import { StorageService } from '../services/storage';
import { Task, TaskStore } from '../types/index';

// Helper to recalculate progress from subtasks
const calculateProgress = (task: Task): number => {
    if (!task.subtasks || task.subtasks.length === 0) return task.progress;
    const completed = task.subtasks.filter((s) => s.isCompleted).length;
    return Math.round((completed / task.subtasks.length) * 100);
};

export const useTaskStore = create<TaskStore>((set, get) => ({
    tasksByDate: {},

    getIncompleteTasksForDate: (date: string) => {
        const tasks = get().tasksByDate[date] || [];
        return tasks.filter((t) => t.progress < 100);
    },

    addTask: (date: string, task: Task) => {
        set((state) => {
            const existing = state.tasksByDate[date] || [];
            const updated = { ...state.tasksByDate, [date]: [...existing, task] };
            StorageService.saveTasks(updated);
            return { tasksByDate: updated };
        });
    },

    deleteTask: (date: string, taskId: string) => {
        set((state) => {
            const existing = state.tasksByDate[date] || [];
            const filtered = existing.filter((t) => t.id !== taskId);
            const updated = { ...state.tasksByDate, [date]: filtered };
            StorageService.saveTasks(updated);
            return { tasksByDate: updated };
        });
    },

    toggleSubtask: (date: string, taskId: string, subtaskId: string) => {
        set((state) => {
            const existing = state.tasksByDate[date] || [];
            const updatedTasks = existing.map((task) => {
                if (task.id !== taskId) return task;
                const updatedSubtasks = task.subtasks.map((sub) =>
                    sub.id === subtaskId ? { ...sub, isCompleted: !sub.isCompleted } : sub
                );
                const updatedTask = { ...task, subtasks: updatedSubtasks };
                updatedTask.progress = calculateProgress(updatedTask);
                return updatedTask;
            });
            const updated = { ...state.tasksByDate, [date]: updatedTasks };
            StorageService.saveTasks(updated);
            return { tasksByDate: updated };
        });
    },

    updateTaskProgress: (date: string, taskId: string, progress: number) => {
        set((state) => {
            const existing = state.tasksByDate[date] || [];
            const updatedTasks = existing.map((task) =>
                task.id === taskId ? { ...task, progress } : task
            );
            const updated = { ...state.tasksByDate, [date]: updatedTasks };
            StorageService.saveTasks(updated);
            return { tasksByDate: updated };
        });
    },

    getTasksForDate: (date: string) => {
        return get().tasksByDate[date] || [];
    },

    loadFromStorage: async () => {
        const data = await StorageService.loadTasks();
        set({ tasksByDate: data });
    },
}));
