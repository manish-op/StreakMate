import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, { Easing, FadeIn, SlideInDown } from 'react-native-reanimated';
import { BorderRadius, Colors, Shadows, Spacing } from '../constants/theme';
import { SubTask, Task } from '../types/index';

interface AddTaskFormProps {
    date: string;
    onAdd: (task: Task) => void;
    onCancel: () => void;
}

export const AddTaskForm = ({ date, onAdd, onCancel }: AddTaskFormProps) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [subtaskInputs, setSubtaskInputs] = useState<string[]>(['']);

    const formatDisplayDate = (dateStr: string) => {
        const [year, month, day] = dateStr.split('-').map(Number);
        const d = new Date(year, month - 1, day);
        return d.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
        });
    };

    const handleAddSubtaskField = () => {
        setSubtaskInputs([...subtaskInputs, '']);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => { });
    };

    const handleUpdateSubtask = (index: number, value: string) => {
        const updated = [...subtaskInputs];
        updated[index] = value;
        setSubtaskInputs(updated);
    };

    const handleRemoveSubtaskField = (index: number) => {
        if (subtaskInputs.length > 1) {
            const updated = subtaskInputs.filter((_, i) => i !== index);
            setSubtaskInputs(updated);
        } else {
            setSubtaskInputs(['']);
        }
    };

    const handleSubmit = () => {
        if (!title.trim()) return;

        const subtasks: SubTask[] = subtaskInputs
            .filter((s) => s.trim() !== '')
            .map((s, i) => ({
                id: `${Date.now()}-sub-${i}`,
                title: s.trim(),
                isCompleted: false,
            }));

        const task: Task = {
            id: Date.now().toString(),
            date,
            title: title.trim(),
            description: description.trim() || undefined,
            progress: 0,
            subtasks,
        };

        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => { });
        onAdd(task);
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.overlay}
        >
            <Animated.View entering={FadeIn.duration(200)} style={styles.backdrop}>
                <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={onCancel} />
            </Animated.View>

            <Animated.View entering={SlideInDown.duration(350).easing(Easing.out(Easing.cubic))} style={styles.container}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* Header */}
                    <View style={styles.formHeader}>
                        <View>
                            <Text style={styles.heading}>New Task</Text>
                            <Text style={styles.dateLabel}>{formatDisplayDate(date)}</Text>
                        </View>
                        <TouchableOpacity onPress={onCancel} style={styles.closeBtn}>
                            <Feather name="x" size={18} color={Colors.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    {/* Title */}
                    <Text style={styles.label}>Title *</Text>
                    <TextInput
                        style={styles.input}
                        value={title}
                        onChangeText={setTitle}
                        placeholder="e.g. Complete React tutorial"
                        placeholderTextColor={Colors.textMuted}
                        autoFocus
                    />

                    {/* Description */}
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Optional notes..."
                        placeholderTextColor={Colors.textMuted}
                        multiline
                        numberOfLines={3}
                    />

                    {/* Subtasks */}
                    <Text style={styles.label}>Subtasks</Text>
                    {subtaskInputs.map((val, index) => (
                        <View key={index} style={styles.subtaskRow}>
                            <TextInput
                                style={[styles.input, styles.subtaskInput]}
                                value={val}
                                onChangeText={(text: string) => handleUpdateSubtask(index, text)}
                                placeholder={`Subtask ${index + 1}`}
                                placeholderTextColor={Colors.textMuted}
                            />
                            <TouchableOpacity
                                onPress={() => handleRemoveSubtaskField(index)}
                                style={styles.removeBtn}
                            >
                                <Feather name="x" size={16} color={Colors.danger} />
                            </TouchableOpacity>
                        </View>
                    ))}
                    <TouchableOpacity onPress={handleAddSubtaskField} style={styles.addSubtaskBtn}>
                        <Feather name="plus" size={16} color={Colors.primary} />
                        <Text style={styles.addSubtaskText}> Add Subtask</Text>
                    </TouchableOpacity>

                    {/* Actions */}
                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.submitBtn, !title.trim() && styles.submitBtnDisabled]}
                            onPress={handleSubmit}
                            disabled={!title.trim()}
                        >
                            <Feather name="check" size={16} color="#fff" style={{ marginRight: 6 }} />
                            <Text style={styles.submitText}>Add Task</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </Animated.View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 100,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    container: {
        backgroundColor: Colors.surface,
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
        padding: Spacing.large,
        maxHeight: '85%',
        ...Shadows.large,
    },
    formHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.medium,
    },
    heading: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.text,
    },
    dateLabel: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    closeBtn: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: Spacing.xs,
        marginTop: Spacing.medium,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: BorderRadius.medium,
        padding: Spacing.medium,
        fontSize: 15,
        color: Colors.text,
        backgroundColor: Colors.background,
    },
    textArea: {
        minHeight: 70,
        textAlignVertical: 'top',
    },
    subtaskRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.small,
    },
    subtaskInput: {
        flex: 1,
        marginBottom: 0,
    },
    removeBtn: {
        width: 34,
        height: 34,
        borderRadius: 17,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: Spacing.small,
        backgroundColor: Colors.dangerLight,
    },
    addSubtaskBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.small,
        marginBottom: Spacing.medium,
    },
    addSubtaskText: {
        color: Colors.primary,
        fontSize: 14,
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: Spacing.small,
        marginTop: Spacing.medium,
        paddingBottom: Spacing.large,
    },
    cancelBtn: {
        paddingVertical: Spacing.small + 4,
        paddingHorizontal: Spacing.large,
        borderRadius: BorderRadius.medium,
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cancelText: {
        color: Colors.text,
        fontWeight: '600',
        fontSize: 14,
    },
    submitBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.small + 4,
        paddingHorizontal: Spacing.large,
        borderRadius: BorderRadius.medium,
        backgroundColor: Colors.primary,
        ...Shadows.small,
    },
    submitBtnDisabled: {
        opacity: 0.4,
    },
    submitText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
});
