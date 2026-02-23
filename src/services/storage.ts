import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/index';

const TASKS_KEY = '@streakmate_tasks';

export const StorageService = {
    async loadTasks(): Promise<Record<string, Task[]>> {
        try {
            const jsonValue = await AsyncStorage.getItem(TASKS_KEY);
            if (jsonValue != null) {
                return JSON.parse(jsonValue);
            }
            return {};
        } catch (e) {
            console.error('Failed to load tasks', e);
            return {};
        }
    },

    async saveTasks(tasksByDate: Record<string, Task[]>): Promise<void> {
        try {
            const jsonValue = JSON.stringify(tasksByDate);
            await AsyncStorage.setItem(TASKS_KEY, jsonValue);
        } catch (e) {
            console.error('Failed to save tasks', e);
        }
    },
};
