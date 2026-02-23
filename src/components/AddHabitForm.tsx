import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors, Spacing } from '../constants/theme';

interface AddHabitFormProps {
    onAdd: (title: string) => void;
}

export const AddHabitForm = ({ onAdd }: AddHabitFormProps) => {
    const [title, setTitle] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = () => {
        if (title.trim()) {
            onAdd(title.trim());
            setTitle('');
            setIsExpanded(false);
        }
    };

    if (!isExpanded) {
        return (
            <TouchableOpacity style={styles.addButton} onPress={() => setIsExpanded(true)}>
                <Text style={styles.addButtonText}>+ Add New Habit</Text>
            </TouchableOpacity>
        );
    }

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter habit name..."
                placeholderTextColor="#999"
                autoFocus
                onSubmitEditing={handleSubmit}
            />
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setIsExpanded(false)}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, styles.submitButton]} onPress={handleSubmit}>
                    <Text style={styles.submitButtonText}>Add</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: Spacing.medium,
        backgroundColor: '#fff',
        borderRadius: 12,
        marginVertical: Spacing.small,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        padding: Spacing.medium,
        fontSize: 16,
        marginBottom: Spacing.medium,
    },
    addButton: {
        backgroundColor: 'transparent',
        borderColor: Colors.primary,
        borderWidth: 1,
        borderStyle: 'dashed',
        padding: Spacing.medium,
        borderRadius: 12,
        alignItems: 'center',
        marginVertical: Spacing.small,
    },
    addButtonText: {
        color: Colors.primary,
        fontSize: 16,
        fontWeight: '600',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: Spacing.small,
    },
    button: {
        paddingVertical: Spacing.small,
        paddingHorizontal: Spacing.large,
        borderRadius: 8,
    },
    submitButton: {
        backgroundColor: Colors.primary,
    },
    cancelButton: {
        backgroundColor: '#f0f0f0',
    },
    submitButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    cancelButtonText: {
        color: '#333',
    }
});
