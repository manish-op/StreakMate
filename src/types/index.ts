export interface SubTask {
    id: string;
    title: string;
    isCompleted: boolean;
}

export interface Task {
    id: string;
    date: string; // Format: 'YYYY-MM-DD'
    title: string;
    description?: string;
    progress: number; // 0 to 100
    subtasks: SubTask[];
}

export * from './store';

