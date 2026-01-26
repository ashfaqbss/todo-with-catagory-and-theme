import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
    loading?: boolean;
}

export const Button = ({ title, variant = 'primary', loading, style, ...props }: ButtonProps) => {
    const { colors, primaryColor } = useTheme();

    let backgroundColor, textColor, borderColor;

    switch (variant) {
        case 'primary':
            backgroundColor = primaryColor;
            textColor = '#FFFFFF';
            break;
        case 'secondary':
            backgroundColor = colors.background; // Often card color or slightly different
            textColor = primaryColor;
            break;
        case 'outline':
            backgroundColor = 'transparent';
            textColor = primaryColor;
            borderColor = primaryColor;
            break;
        case 'danger':
            backgroundColor = '#FF3B30';
            textColor = '#FFFFFF';
            break;
    }

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor, borderColor, borderWidth: borderColor ? 1 : 0 },
                style,
                props.disabled && { opacity: 0.6 }
            ]}
            disabled={loading || props.disabled}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={textColor} />
            ) : (
                <Text style={[styles.text, { color: textColor }]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        // paddingHorizontal: 24,
        borderRadius: "50%",
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
});
