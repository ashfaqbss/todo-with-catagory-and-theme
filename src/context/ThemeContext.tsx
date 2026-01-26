import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { COLORS, ThemeType } from '../constants/theme';
import { storeData, getData, STORAGE_KEYS } from '../utils/storage';

interface ThemeContextType {
    theme: ThemeType;
    primaryColor: string;
    colors: typeof COLORS.light | typeof COLORS.dark;
    toggleTheme: () => void;
    setPrimaryColor: (color: string) => void;
    isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const systemScheme = useColorScheme();
    const [theme, setTheme] = useState<ThemeType>((systemScheme as ThemeType) || 'light');
    const [primaryColor, setPrimaryColorState] = useState(COLORS.primary);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        const savedTheme = await getData(STORAGE_KEYS.THEME);
        const savedColor = await getData(STORAGE_KEYS.PRIMARY_COLOR);

        if (savedTheme) setTheme(savedTheme as ThemeType);
        if (savedColor) setPrimaryColorState(savedColor);
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        storeData(STORAGE_KEYS.THEME, newTheme);
    };

    const setPrimaryColor = (color: string) => {
        setPrimaryColorState(color);
        storeData(STORAGE_KEYS.PRIMARY_COLOR, color);
    };

    const colors = theme === 'light' ? COLORS.light : COLORS.dark;
    const isDark = theme === 'dark';

    return (
        <ThemeContext.Provider
            value={{
                theme,
                primaryColor,
                colors,
                toggleTheme,
                setPrimaryColor,
                isDark,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};
