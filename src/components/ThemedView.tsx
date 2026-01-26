import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface ThemedViewProps extends ViewProps {
    variant?: 'background' | 'card';
}

export const ThemedView = ({ style, variant = 'background', ...props }: ThemedViewProps) => {
    const { colors } = useTheme();
    const backgroundColor = variant === 'background' ? colors.background : colors.card;

    return <View style={[{ backgroundColor }, style]} {...props} />;
};
