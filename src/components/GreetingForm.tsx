import { Button, StyleSheet, TextInput, View } from 'react-native';
import { Colors, Spacing } from '../constants/theme';

interface GreetingFormProps {
    name: string;
    onNameChange: (text: string) => void;
    onSubmit: () => void;
}

export const GreetingForm = ({ name, onNameChange, onSubmit }: GreetingFormProps) => {
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={name}
                onChangeText={onNameChange}
            />
            <Button title="Submit" onPress={onSubmit} color={Colors.primary} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        marginVertical: Spacing.medium,
    },
    input: {
        height: 40,
        borderColor: Colors.border,
        borderWidth: 1,
        width: 200,
        marginBottom: Spacing.medium,
        paddingHorizontal: Spacing.small,
        borderRadius: 5,
    },
});
