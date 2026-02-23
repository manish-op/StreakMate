import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { Colors } from '../constants/theme';

interface ProgressBarProps {
    progress: number;
    color?: string;
    height?: number;
}

export const ProgressBar = ({ progress, color = Colors.progressFill, height = 6 }: ProgressBarProps) => {
    const animatedProgress = useSharedValue(0);

    useEffect(() => {
        animatedProgress.value = withSpring(progress / 100, {
            damping: 15,
            stiffness: 100,
        });
    }, [progress]);

    const animatedStyle = useAnimatedStyle(() => ({
        width: `${animatedProgress.value * 100}%` as any,
        backgroundColor: color,
    }));

    return (
        <View style={[styles.track, { height, borderRadius: height / 2 }]}>
            <Animated.View style={[styles.fill, { height, borderRadius: height / 2 }, animatedStyle]} />
        </View>
    );
};

const styles = StyleSheet.create({
    track: {
        width: '100%',
        backgroundColor: Colors.progressTrack,
        overflow: 'hidden',
    },
    fill: {
        position: 'absolute',
        left: 0,
        top: 0,
    },
});
