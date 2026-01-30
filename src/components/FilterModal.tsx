import React from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { Button } from './Button';
import { useTheme } from '../hooks/useTheme';
import { useTodoStore } from '../store/todoStore';

interface FilterModalProps {
    visible: boolean;
    onClose: () => void;
}

export const FilterModal = ({ visible, onClose }: FilterModalProps) => {
    const { colors, primaryColor } = useTheme();
    const {
        categories,
        priorities,
        categoryFilter,
        priorityFilter,
        setCategoryFilter,
        setPriorityFilter,
        filter,
        setFilter
    } = useTodoStore();

    const handleClear = () => {
        setCategoryFilter(undefined);
        setPriorityFilter(undefined);
        setFilter('all');
        onClose();
    };

    const Chip = ({ label, selected, onPress, color }: { label: string; selected: boolean; onPress: () => void; color: string }) => (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.chip,
                { borderColor: color, backgroundColor: selected ? color : 'transparent', marginRight: 8, marginBottom: 8 }
            ]}
        >
            <ThemedText style={{ color: selected ? '#fff' : color, fontWeight: '600' }}>
                {label}
            </ThemedText>
        </TouchableOpacity>
    );

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.overlay}>
                <ThemedView style={styles.modalContent} variant="card">
                    <View style={styles.header}>
                        <ThemedText variant="h2">Filter Tasks</ThemedText>
                        <TouchableOpacity onPress={onClose}>
                            <ThemedText style={{ color: colors.subtext }}>Done</ThemedText>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.form}>
                        <ThemedText style={styles.label}>Status</ThemedText>
                        <View style={styles.row}>
                            <Chip label="All" selected={filter === 'all'} onPress={() => setFilter('all')} color={primaryColor} />
                            <Chip label="Active" selected={filter === 'active'} onPress={() => setFilter('active')} color={primaryColor} />
                            <Chip label="Completed" selected={filter === 'completed'} onPress={() => setFilter('completed')} color={primaryColor} />
                        </View>

                        <ThemedText style={styles.label}>Priority</ThemedText>
                        <View style={styles.row}>
                            {priorities.map((p) => (
                                <Chip
                                    key={p}
                                    label={p}
                                    selected={priorityFilter === p}
                                    onPress={() => setPriorityFilter(priorityFilter === p ? undefined : p)}
                                    color={p === 'High' ? '#FF3B30' : p === 'Medium' ? '#FF9500' : p === 'Low' ? '#34C759' : primaryColor}
                                />
                            ))}
                        </View>

                        <ThemedText style={styles.label}>Category</ThemedText>
                        <View style={styles.row}>
                            {categories.map((c) => (
                                <Chip
                                    key={c}
                                    label={c}
                                    selected={categoryFilter === c}
                                    onPress={() => setCategoryFilter(categoryFilter === c ? undefined : c)}
                                    color={primaryColor}
                                />
                            ))}
                        </View>
                    </ScrollView>

                    <Button
                        title="Clear All Filters"
                        variant="outline"
                        onPress={handleClear}
                        style={{ marginTop: 16, borderRadius: 8 }}
                    />
                </ThemedView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        maxHeight: '80%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    form: {
        maxHeight: 400,
    },
    label: {
        marginTop: 16,
        marginBottom: 12,
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    chip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
        borderWidth: 1,
    },
});
