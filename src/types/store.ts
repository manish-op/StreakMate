import { Task } from './index';

export interface TaskStore {
    tasksByDate: Record<string, Task[]>;
    addTask: (date: string, task: Task) => void;
    deleteTask: (date: string, taskId: string) => void;
    toggleSubtask: (date: string, taskId: string, subtaskId: string) => void;
    updateTaskProgress: (date: string, taskId: string, progress: number) => void;
    getTasksForDate: (date: string) => Task[];
    getIncompleteTasksForDate: (date: string) => Task[];
    loadFromStorage: () => Promise<void>;
}

export * from './index'; // Re-export other types
