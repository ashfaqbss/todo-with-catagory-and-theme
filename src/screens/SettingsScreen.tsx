import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedView } from '../components/ThemedView';
import { ThemedText } from '../components/ThemedText';
import { useTheme } from '../hooks/useTheme';
import { THEME_PRESETS } from '../constants/theme';

export const SettingsScreen = () => {
    const { toggleTheme, isDark, setPrimaryColor, primaryColor, colors } = useTheme();

    return (
        <ThemedView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={[styles.section, { backgroundColor: colors.card }]}>
                    <ThemedText variant="h2" style={styles.sectionTitle}>Appearance</ThemedText>

                    <TouchableOpacity
                        style={[styles.row, { borderBottomColor: colors.border }]}
                        onPress={toggleTheme}
                    >
                        <ThemedText>Dark Mode</ThemedText>
                        <View style={[styles.toggle, isDark && { backgroundColor: primaryColor }]}>
                            <View style={[styles.toggleCircle, isDark && { transform: [{ translateX: 20 }] }]} />
                        </View>
                    </TouchableOpacity>
                </View>

                <View style={[styles.section, { backgroundColor: colors.card }]}>
                    <ThemedText variant="h2" style={styles.sectionTitle}>Theme Color</ThemedText>
                    <View style={styles.colorGrid}>
                        {THEME_PRESETS.map((preset) => (
                            <TouchableOpacity
                                key={preset.name}
                                style={[
                                    styles.colorOption,
                                    { backgroundColor: preset.color },
                                    primaryColor === preset.color && styles.selectedColor,
                                    primaryColor === preset.color && { borderColor: colors.text }
                                ]}
                                onPress={() => setPrimaryColor(preset.color)}
                            />
                        ))}
                    </View>
                </View>

                <ThemedText variant="caption" style={{ textAlign: 'center', marginTop: 24 }}>
                    Advanced Todo v1.0.0
                </ThemedText>
            </ScrollView>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 16,
    },
    section: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
    },
    sectionTitle: {
        marginBottom: 16,
        fontSize: 18,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    toggle: {
        width: 44,
        height: 24,
        backgroundColor: '#C6C6C8',
        borderRadius: 12,
        padding: 2,
    },
    toggleCircle: {
        width: 20,
        height: 20,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
    },
    colorGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
    },
    colorOption: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    selectedColor: {
        borderWidth: 3,
    },
});
