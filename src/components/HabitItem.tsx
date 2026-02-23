import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Spacing } from '../constants/theme';
import { Habit } from '../types/habit';

interface HabitItemProps {
    habit: Habit;
    onToggle: () => void;
}

export const HabitItem = ({ habit, onToggle }: HabitItemProps) => {
    return (
        <TouchableOpacity
            style={[
                styles.container,
                habit.completed ? styles.completedContainer : styles.activeContainer
            ]}
            onPress={onToggle}
            activeOpacity={0.7}
        >
            <View style={styles.textContainer}>
                <Text style={[styles.title, habit.completed && styles.completedText]}>
                    {habit.title}
                </Text>
                <Text style={[styles.status, habit.completed && styles.completedSubText]}>
                    {habit.completed ? "Done for today!" : "Tap to complete"}
                </Text>
            </View>
            <View
                style={[
                    styles.checkbox,
                    habit.completed && styles.checkedCheckbox
                ]}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: Spacing.medium,
        borderRadius: 12,
        marginBottom: Spacing.medium,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    activeContainer: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E0E0E0',
    },
    completedContainer: {
        backgroundColor: '#E8F5E9',
        borderColor: '#C8E6C9',
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    status: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    completedText: {
        color: '#2E7D32',
        textDecorationLine: 'line-through',
    },
    completedSubText: {
        color: '#4CAF50',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#ccc',
        backgroundColor: 'transparent',
    },
    checkedCheckbox: {
        backgroundColor: '#4CAF50',
        borderColor: '#4CAF50',
    }
});
