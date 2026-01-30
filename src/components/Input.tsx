import React from 'react';
import { TextInput, TextInputProps, StyleSheet, View } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { ThemedText } from './ThemedText';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    containerStyle?: object;
}

export const Input = ({ label, error, style, containerStyle, ...props }: InputProps) => {
    const { colors, primaryColor } = useTheme();

    return (
        <View style={[styles.container, containerStyle]}>
            {label && <ThemedText style={styles.label}>{label}</ThemedText>}
            <TextInput
                style={[
                    styles.input,
                    {
                        color: colors.text,
                        backgroundColor: colors.card,
                        borderColor: error ? '#FF3B30' : colors.border,
                    },
                    style,
                ]}
                placeholderTextColor={colors.subtext}
                selectionColor={primaryColor}
                {...props}
            />
            {error && <ThemedText style={styles.error} color="#FF3B30">{error}</ThemedText>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    label: {
        marginBottom: 8,
        fontSize: 14,
        fontWeight: '500',
    },
    input: {
        height: 48,
        borderWidth: 1,
        // width: 320,
        width: '100%',
        flexGrow: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
    },
    error: {
        fontSize: 12,
        marginTop: 4,
    },
});
