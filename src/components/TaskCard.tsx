import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { BorderRadius, Colors, Shadows, Spacing } from '../constants/theme';
import { Task } from '../types/index';
import { ProgressBar } from './ProgressBar';
import { SubTaskItem } from './SubTaskItem';

interface TaskCardProps {
    task: Task;
    date: string;
    onToggleSubtask: (taskId: string, subtaskId: string) => void;
    onUpdateProgress: (taskId: string, progress: number) => void;
    onDelete: (taskId: string) => void;
}

const getProgressColor = (progress: number) => {
    if (progress === 100) return Colors.success;
    if (progress >= 60) return '#10b981';
    if (progress >= 30) return Colors.warning;
    return Colors.danger;
};

export const TaskCard = ({
    task,
    date,
    onToggleSubtask,
    onUpdateProgress,
    onDelete,
}: TaskCardProps) => {
    const [expanded, setExpanded] = useState(false);
    const isComplete = task.progress === 100;
    const hasSubtasks = task.subtasks && task.subtasks.length > 0;
    const progressColor = getProgressColor(task.progress);

    const handleStepDown = () => {
        const newProgress = Math.max(0, task.progress - 10);
        onUpdateProgress(task.id, newProgress);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => { });
    };

    const handleStepUp = () => {
        const newProgress = Math.min(100, task.progress + 10);
        onUpdateProgress(task.id, newProgress);
        if (newProgress === 100) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => { });
        } else {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => { });
        }
    };

    const handleDelete = () => {
        Alert.alert('Delete Task', `Are you sure you want to delete "${task.title}"?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => { });
                    onDelete(task.id);
                },
            },
        ]);
    };

    return (
        <Animated.View
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={[
                styles.card,
                isComplete && styles.cardComplete,
                { borderLeftColor: progressColor },
            ]}
        >
            {/* Header */}
            <TouchableOpacity
                style={styles.header}
                onPress={() => {
                    setExpanded(!expanded);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => { });
                }}
                activeOpacity={0.7}
            >
                <View style={styles.headerLeft}>
                    <View style={styles.titleRow}>
                        {isComplete && (
                            <View style={styles.completeBadge}>
                                <Feather name="check" size={12} color="#fff" />
                            </View>
                        )}
                        <Text
                            style={[
                                styles.title,
                                isComplete && styles.titleComplete,
                            ]}
                            numberOfLines={2}
                        >
                            {task.title}
                        </Text>
                    </View>
                    {task.description ? (
                        <Text style={styles.description} numberOfLines={1}>
                            {task.description}
                        </Text>
                    ) : null}
                </View>

                <View style={styles.headerRight}>
                    <Text style={[styles.percentText, { color: progressColor }]}>
                        {task.progress}%
                    </Text>
                    <Feather
                        name={expanded ? 'chevron-up' : 'chevron-down'}
                        size={18}
                        color={Colors.textMuted}
                    />
                </View>
            </TouchableOpacity>

            {/* Progress bar */}
            <View style={styles.progressSection}>
                <ProgressBar progress={task.progress} color={progressColor} />
            </View>

            {/* Expanded content */}
            {expanded && (
                <Animated.View
                    entering={FadeIn.duration(200)}
                    style={styles.expandedContent}
                >
                    {/* Manual stepper (for non-subtask tasks) */}
                    {!hasSubtasks && (
                        <View style={styles.stepperRow}>
                            <TouchableOpacity onPress={handleStepDown} style={styles.stepButton}>
                                <Feather name="minus" size={16} color={Colors.textSecondary} />
                            </TouchableOpacity>
                            <Text style={styles.stepLabel}>Manual Progress</Text>
                            <TouchableOpacity onPress={handleStepUp} style={styles.stepButton}>
                                <Feather name="plus" size={16} color={Colors.primary} />
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* Subtasks */}
                    {hasSubtasks &&
                        task.subtasks.map((subtask) => (
                            <SubTaskItem
                                key={subtask.id}
                                subtask={subtask}
                                onToggle={() => onToggleSubtask(task.id, subtask.id)}
                            />
                        ))}

                    {/* Delete button */}
                    <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
                        <Feather name="trash-2" size={14} color={Colors.danger} />
                        <Text style={styles.deleteText}>Delete Task</Text>
                    </TouchableOpacity>
                </Animated.View>
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.large,
        marginBottom: Spacing.medium,
        borderLeftWidth: 4,
        borderLeftColor: Colors.progressFill,
        borderWidth: 1,
        borderColor: Colors.border,
        ...Shadows.medium,
    },
    cardComplete: {
        borderLeftColor: Colors.success,
        backgroundColor: Colors.successLight,
        borderColor: 'rgba(16, 185, 129, 0.2)',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.medium,
        paddingBottom: Spacing.small,
    },
    headerLeft: {
        flex: 1,
        marginRight: Spacing.small,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    completeBadge: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Colors.success,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
        flex: 1,
    },
    titleComplete: {
        textDecorationLine: 'line-through',
        color: Colors.textSecondary,
    },
    description: {
        fontSize: 13,
        color: Colors.textMuted,
        marginTop: 4,
    },
    headerRight: {
        alignItems: 'center',
        gap: 4,
    },
    percentText: {
        fontSize: 16,
        fontWeight: '700',
    },
    progressSection: {
        paddingHorizontal: Spacing.medium,
        paddingBottom: Spacing.medium,
    },
    expandedContent: {
        paddingHorizontal: Spacing.medium,
        paddingBottom: Spacing.medium,
        borderTopWidth: 1,
        borderTopColor: Colors.borderLight,
        paddingTop: Spacing.medium,
    },
    stepperRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.medium,
        marginBottom: Spacing.small,
    },
    stepButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    stepLabel: {
        fontSize: 13,
        color: Colors.textSecondary,
        fontWeight: '500',
    },
    deleteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: Spacing.small,
        marginTop: Spacing.small,
    },
    deleteText: {
        fontSize: 13,
        color: Colors.danger,
        fontWeight: '500',
    },
});
