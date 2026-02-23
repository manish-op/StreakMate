import { Appearance } from 'react-native';

// ── Color Palettes ──────────────────────────────────────────

export const LightColors = {
    // Primary
    primary: '#6366f1',
    primaryDark: '#4f46e5',
    primaryLight: '#e0e7ff',
    accent: '#8b5cf6',

    // Backgrounds
    background: '#f8f9fc',
    surface: '#ffffff',
    surfaceElevated: '#ffffff',
    card: '#ffffff',

    // Text
    text: '#111827',
    textSecondary: '#6b7280',
    textMuted: '#9ca3af',

    // Borders & Dividers
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    divider: '#e5e7eb',

    // Status
    success: '#10b981',
    successLight: '#d1fae5',
    warning: '#f59e0b',
    warningLight: '#fef3c7',
    danger: '#ef4444',
    dangerLight: '#fee2e2',

    // Calendar
    calendarDot: '#6366f1',
    calendarSelected: '#6366f1',
    calendarToday: '#e0e7ff',
    calendarComplete: '#10b981',
    calendarPartial: '#f59e0b',

    // Progress
    progressTrack: '#e5e7eb',
    progressFill: '#6366f1',

    // Shadows
    shadowColor: '#000',
    shadowOpacity: 0.08,

    // Gradients
    gradientStart: '#6366f1',
    gradientEnd: '#8b5cf6',
    headerGradientStart: '#1a1a3e',
    headerGradientEnd: '#2d1b69',
};

export const DarkColors: typeof LightColors = {
    primary: '#818cf8',
    primaryDark: '#6366f1',
    primaryLight: '#1e1b4b',
    accent: '#a78bfa',

    background: '#0f1117',
    surface: '#1a1d27',
    surfaceElevated: '#222636',
    card: '#1a1d27',

    text: '#f9fafb',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',

    border: '#2d3348',
    borderLight: '#1f2335',
    divider: '#2d3348',

    success: '#34d399',
    successLight: '#064e3b',
    warning: '#fbbf24',
    warningLight: '#78350f',
    danger: '#f87171',
    dangerLight: '#7f1d1d',

    calendarDot: '#818cf8',
    calendarSelected: '#818cf8',
    calendarToday: '#1e1b4b',
    calendarComplete: '#34d399',
    calendarPartial: '#fbbf24',

    progressTrack: '#2d3348',
    progressFill: '#818cf8',

    shadowColor: '#000',
    shadowOpacity: 0.3,

    gradientStart: '#818cf8',
    gradientEnd: '#a78bfa',
    headerGradientStart: '#0f0f23',
    headerGradientEnd: '#1a1a3e',
};

// ── Get current colors based on system theme ────────────────

export const getColors = () => {
    const scheme = Appearance.getColorScheme();
    return scheme === 'dark' ? DarkColors : LightColors;
};

// Default export (static, use getColors() for dynamic)
export const Colors = LightColors;

// ── Typography ──────────────────────────────────────────────

export const Typography = {
    h1: {
        fontSize: 28,
        fontWeight: '800' as const,
        letterSpacing: 0.5,
    },
    h2: {
        fontSize: 22,
        fontWeight: '700' as const,
        letterSpacing: 0.3,
    },
    h3: {
        fontSize: 18,
        fontWeight: '600' as const,
    },
    body: {
        fontSize: 15,
        fontWeight: '400' as const,
        lineHeight: 22,
    },
    bodyBold: {
        fontSize: 15,
        fontWeight: '600' as const,
        lineHeight: 22,
    },
    caption: {
        fontSize: 12,
        fontWeight: '500' as const,
        letterSpacing: 0.3,
    },
    label: {
        fontSize: 13,
        fontWeight: '600' as const,
        letterSpacing: 0.5,
        textTransform: 'uppercase' as const,
    },
};

// ── Spacing ─────────────────────────────────────────────────

export const Spacing = {
    xs: 4,
    small: 8,
    medium: 16,
    large: 24,
    xl: 32,
    xxl: 48,
};

// ── Border Radius ───────────────────────────────────────────

export const BorderRadius = {
    small: 8,
    medium: 12,
    large: 16,
    xl: 20,
    round: 999,
};

// ── Shadows ─────────────────────────────────────────────────

export const Shadows = {
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 8,
    },
};

// ── Task Categories ─────────────────────────────────────────

export const CategoryColors: Record<string, { bg: string; text: string; border: string }> = {
    work: { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
    health: { bg: '#d1fae5', text: '#047857', border: '#6ee7b7' },
    personal: { bg: '#fce7f3', text: '#be185d', border: '#f9a8d4' },
    learning: { bg: '#fef3c7', text: '#b45309', border: '#fcd34d' },
    finance: { bg: '#e0e7ff', text: '#4338ca', border: '#a5b4fc' },
    social: { bg: '#ede9fe', text: '#6d28d9', border: '#c4b5fd' },
    default: { bg: '#f3f4f6', text: '#374151', border: '#d1d5db' },
};
