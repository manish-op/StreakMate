import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    FadeIn,
    FadeOut,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const TITLE = 'StreakMate';
const TAGLINE = 'Track. Build. Achieve.';

interface SplashScreenProps {
    onFinish?: () => void;
}

export const SplashScreen = ({ onFinish }: SplashScreenProps) => {
    // Animation values
    const logoScale = useSharedValue(0);
    const logoRotate = useSharedValue(0);
    const titleProgress = useSharedValue(0);
    const taglineOpacity = useSharedValue(0);
    const ringScale = useSharedValue(0.8);
    const ringOpacity = useSharedValue(0);
    const barProgress = useSharedValue(0);
    const particle1 = useSharedValue(0);
    const particle2 = useSharedValue(0);
    const particle3 = useSharedValue(0);

    useEffect(() => {
        // 1. Logo entrance with gentle spring
        logoScale.value = withSpring(1, { damping: 18, stiffness: 90 });
        logoRotate.value = withTiming(360, { duration: 800, easing: Easing.out(Easing.cubic) });

        // 2. Pulsing ring
        ringOpacity.value = withDelay(400, withTiming(0.6, { duration: 400 }));
        ringScale.value = withDelay(
            400,
            withRepeat(
                withSequence(
                    withTiming(1.3, { duration: 1200, easing: Easing.out(Easing.ease) }),
                    withTiming(0.8, { duration: 1200, easing: Easing.in(Easing.ease) })
                ),
                -1,
                true
            )
        );

        // 3. Title typewriter
        titleProgress.value = withDelay(
            500,
            withTiming(TITLE.length, { duration: 800, easing: Easing.out(Easing.quad) })
        );

        // 4. Tagline fade in
        taglineOpacity.value = withDelay(1200, withTiming(1, { duration: 600 }));

        // 5. Loading bar
        barProgress.value = withDelay(
            800,
            withTiming(1, { duration: 2000, easing: Easing.out(Easing.cubic) })
        );

        // 6. Floating particles
        particle1.value = withDelay(
            300,
            withRepeat(withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.ease) }), -1, true)
        );
        particle2.value = withDelay(
            600,
            withRepeat(withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) }), -1, true)
        );
        particle3.value = withDelay(
            900,
            withRepeat(withTiming(1, { duration: 3500, easing: Easing.inOut(Easing.ease) }), -1, true)
        );

        // Auto-finish after animation
        const timer = setTimeout(() => {
            onFinish?.();
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    // Animated styles
    const logoStyle = useAnimatedStyle(() => ({
        transform: [
            { scale: logoScale.value },
            { rotate: `${logoRotate.value}deg` },
        ],
    }));

    const ringStyle = useAnimatedStyle(() => ({
        transform: [{ scale: ringScale.value }],
        opacity: ringOpacity.value,
    }));

    const taglineStyle = useAnimatedStyle(() => ({
        opacity: taglineOpacity.value,
        transform: [
            {
                translateY: interpolate(taglineOpacity.value, [0, 1], [10, 0]),
            },
        ],
    }));

    const barStyle = useAnimatedStyle(() => ({
        width: `${barProgress.value * 100}%` as any,
    }));

    const particle1Style = useAnimatedStyle(() => ({
        transform: [
            { translateY: interpolate(particle1.value, [0, 1], [0, -30]) },
            { translateX: interpolate(particle1.value, [0, 1], [0, 15]) },
        ],
        opacity: interpolate(particle1.value, [0, 0.5, 1], [0.3, 0.8, 0.3]),
    }));

    const particle2Style = useAnimatedStyle(() => ({
        transform: [
            { translateY: interpolate(particle2.value, [0, 1], [0, -20]) },
            { translateX: interpolate(particle2.value, [0, 1], [0, -20]) },
        ],
        opacity: interpolate(particle2.value, [0, 0.5, 1], [0.2, 0.6, 0.2]),
    }));

    const particle3Style = useAnimatedStyle(() => ({
        transform: [
            { translateY: interpolate(particle3.value, [0, 1], [0, -25]) },
            { translateX: interpolate(particle3.value, [0, 1], [0, 10]) },
        ],
        opacity: interpolate(particle3.value, [0, 0.5, 1], [0.4, 0.7, 0.4]),
    }));

    // Typewriter title
    const titleStyle = useAnimatedStyle(() => ({
        opacity: 1,
    }));

    return (
        <Animated.View
            style={styles.container}
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(500)}
        >
            <LinearGradient
                colors={['#1a1a3e', '#2d1b69', '#0f3460']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            {/* Floating particles */}
            <Animated.View style={[styles.particle, styles.particle1, particle1Style]} />
            <Animated.View style={[styles.particle, styles.particle2, particle2Style]} />
            <Animated.View style={[styles.particle, styles.particle3, particle3Style]} />

            {/* Decorative blurred circles */}
            <View style={styles.glowCircle1} />
            <View style={styles.glowCircle2} />

            {/* Logo with ring */}
            <View style={styles.logoContainer}>
                <Animated.View style={[styles.ring, ringStyle]} />
                <Animated.View style={[styles.logoCircle, logoStyle]}>
                    <Feather name="zap" size={42} color="#fff" />
                </Animated.View>
            </View>

            {/* Title */}
            <Animated.Text style={[styles.title, titleStyle]}>
                {TITLE}
            </Animated.Text>

            {/* Tagline */}
            <Animated.Text style={[styles.tagline, taglineStyle]}>
                {TAGLINE}
            </Animated.Text>

            {/* Loading bar */}
            <View style={styles.barTrack}>
                <Animated.View style={[styles.barFill, barStyle]} />
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 999,
    },
    // Glow circles
    glowCircle1: {
        position: 'absolute',
        top: height * 0.1,
        right: -60,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
    },
    glowCircle2: {
        position: 'absolute',
        bottom: height * 0.15,
        left: -40,
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: 'rgba(139, 92, 246, 0.12)',
    },
    // Particles
    particle: {
        position: 'absolute',
        borderRadius: 999,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
    },
    particle1: {
        width: 6,
        height: 6,
        top: height * 0.25,
        left: width * 0.2,
    },
    particle2: {
        width: 8,
        height: 8,
        top: height * 0.4,
        right: width * 0.15,
    },
    particle3: {
        width: 5,
        height: 5,
        bottom: height * 0.3,
        left: width * 0.6,
    },
    // Logo
    logoContainer: {
        width: 120,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    ring: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 2,
        borderColor: 'rgba(139, 92, 246, 0.5)',
    },
    logoCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: 'rgba(139, 92, 246, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    // Text
    title: {
        fontSize: 44,
        fontWeight: '800',
        color: '#ffffff',
        letterSpacing: 3,
        textShadowColor: 'rgba(139, 92, 246, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10,
    },
    tagline: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.65)',
        letterSpacing: 5,
        fontWeight: '300',
        marginTop: 8,
        textTransform: 'uppercase',
    },
    // Loading bar
    barTrack: {
        marginTop: 50,
        width: 200,
        height: 3,
        borderRadius: 2,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        overflow: 'hidden',
    },
    barFill: {
        height: 3,
        borderRadius: 2,
        backgroundColor: '#8b5cf6',
    },
});
