import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Spacing } from '../constants/theme';
import { SubTask } from '../types/index';

interface SubTaskItemProps {
    subtask: SubTask;
    onToggle: () => void;
}

export const SubTaskItem = ({ subtask, onToggle }: SubTaskItemProps) => {
    const handleToggle = () => {
        onToggle();
        if (!subtask.isCompleted) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => { });
        }
    };

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={handleToggle}
            activeOpacity={0.6}
        >
            <View style={[styles.checkbox, subtask.isCompleted && styles.checkboxComplete]}>
                {subtask.isCompleted && (
                    <Feather name="check" size={12} color="#fff" />
                )}
            </View>
            <Text style={[styles.text, subtask.isCompleted && styles.textComplete]}>
                {subtask.title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.small,
        gap: Spacing.small,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: Colors.border,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    checkboxComplete: {
        backgroundColor: Colors.success,
        borderColor: Colors.success,
    },
    text: {
        fontSize: 14,
        color: Colors.text,
        flex: 1,
    },
    textComplete: {
        textDecorationLine: 'line-through',
        color: Colors.textMuted,
    },
});
