import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    FlatList,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
// import ConfettiCannon from 'react-native-confetti-cannon';
import { AddTaskForm } from '../../src/components/AddTaskForm';
import { TaskCard } from '../../src/components/TaskCard';
import { Colors, Spacing } from '../../src/constants/theme';
import { useTaskStore } from '../../src/store/taskStore';
import { Task } from '../../src/types/index';

const getToday = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const formatDisplayDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
};

export default function DailyTaskScreen() {
    const { date } = useLocalSearchParams<{ date: string }>();
    const router = useRouter();
    const selectedDate = date || getToday();

    const [showForm, setShowForm] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    const tasksByDate = useTaskStore((s) => s.tasksByDate);
    const addTask = useTaskStore((s) => s.addTask);
    const deleteTask = useTaskStore((s) => s.deleteTask);
    const toggleSubtask = useTaskStore((s) => s.toggleSubtask);
    const updateTaskProgress = useTaskStore((s) => s.updateTaskProgress);

    const tasks = tasksByDate[selectedDate] || [];
    const completedCount = tasks.filter((t) => t.progress === 100).length;
    const allComplete = tasks.length > 0 && completedCount === tasks.length;

    useEffect(() => {
        if (allComplete && tasks.length > 0) {
            setShowConfetti(false);
            setTimeout(() => setShowConfetti(true), 100);
        }
    }, [allComplete]);

    const handleAddTask = (task: Task) => {
        addTask(selectedDate, task);
        setShowForm(false);
    };

    const isToday = selectedDate === getToday();

    return (
        <View style={styles.screen}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Feather name="arrow-left" size={22} color={Colors.text} />
                </TouchableOpacity>
                <View style={styles.headerText}>
                    <Text style={styles.headerTitle}>
                        {isToday ? "Today's Tasks" : formatDisplayDate(selectedDate)}
                    </Text>
                    <Text style={styles.headerSub}>
                        {tasks.length} task{tasks.length !== 1 ? 's' : ''}
                        {tasks.length > 0 ? ` · ${completedCount} done` : ''}
                    </Text>
                </View>
            </View>

            {/* Task List */}
            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }: { item: Task }) => (
                    <TaskCard
                        task={item}
                        date={selectedDate}
                        onToggleSubtask={(taskId: string, subtaskId: string) =>
                            toggleSubtask(selectedDate, taskId, subtaskId)
                        }
                        onUpdateProgress={(taskId: string, progress: number) =>
                            updateTaskProgress(selectedDate, taskId, progress)
                        }
                        onDelete={(taskId: string) => deleteTask(selectedDate, taskId)}
                    />
                )}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Feather name="clipboard" size={48} color={Colors.border} />
                        <Text style={styles.emptyText}>No tasks for this day</Text>
                        <Text style={styles.emptySubText}>
                            Tap the + button to add your first task
                        </Text>
                    </View>
                }
            />

            {/* FAB */}
            {!showForm && (
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => setShowForm(true)}
                    activeOpacity={0.8}
                >
                    <Feather name="plus" size={28} color="#fff" />
                </TouchableOpacity>
            )}

            {/* Add Task Form */}
            {showForm && (
                <AddTaskForm
                    date={selectedDate}
                    onAdd={handleAddTask}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {/* Confetti - temporarily disabled for compatibility */}
            {/* {showConfetti && (
                <ConfettiCannon
                    count={150}
                    origin={{ x: -10, y: 0 }}
                    fadeOut
                    autoStart
                />
            )} */}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.medium,
        paddingVertical: Spacing.medium,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    backBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.medium,
    },
    headerText: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text,
    },
    headerSub: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    list: {
        paddingHorizontal: Spacing.medium,
        paddingTop: Spacing.medium,
        paddingBottom: 100,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: Spacing.xl * 2,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
        marginTop: Spacing.medium,
        marginBottom: Spacing.xs,
    },
    emptySubText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    fab: {
        position: 'absolute',
        bottom: Spacing.large,
        right: Spacing.large,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
});
