import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface ThemedTextProps extends TextProps {
    variant?: 'h1' | 'h2' | 'body' | 'caption' | 'subtext';
    color?: string;
}

export const ThemedText = ({ style, variant = 'body', color, ...props }: ThemedTextProps) => {
    const { colors, primaryColor } = useTheme();

    let textColor = color || colors.text;
    let fontSize = 16;
    let fontWeight: 'normal' | 'bold' | '600' | '700' = 'normal';

    switch (variant) {
        case 'h1':
            fontSize = 32;
            fontWeight = 'bold';
            break;
        case 'h2':
            fontSize = 24;
            fontWeight = '600';
            break;
        case 'caption':
            fontSize = 12;
            textColor = color || colors.subtext;
            break;
        case 'subtext':
            fontSize = 14;
            textColor = color || colors.subtext;
            break;
    }

    return (
        <Text style={[{ color: textColor, fontSize, fontWeight }, style]} {...props} />
    );
};
