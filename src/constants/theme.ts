export const COLORS = {
    primary: '#007AFF', // Default Blue
    secondary: '#5856D6',
    success: '#34C759',
    danger: '#FF3B30',
    warning: '#FF9500',
    info: '#5AC8FA',
    light: {
        background: '#F2F2F7',
        card: '#FFFFFF',
        text: '#000000',
        subtext: '#8E8E93',
        border: '#C6C6C8',
    },
    dark: {
        background: '#1C1C1E',
        card: '#2C2C2E',
        text: '#FFFFFF',
        subtext: '#8E8E93',
        border: '#38383A',
    },
};

export type ThemeType = 'light' | 'dark';

export const THEME_PRESETS = [
    { name: 'Blue', color: '#007AFF' },
    { name: 'Purple', color: '#AF52DE' },
    { name: 'Pink', color: '#FF2D55' },
    { name: 'Red', color: '#FF3B30' },
    { name: 'Orange', color: '#FF9500' },
    { name: 'Green', color: '#34C759' },
    { name: 'Teal', color: '#5AC8FA' },
    { name: 'Indigo', color: '#5856D6' },
];
