import React, { useState } from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { Input } from './Input';
import { Button } from './Button';
import { useTheme } from '../hooks/useTheme';
import { useTodoStore } from '../store/todoStore';

interface AddTodoModalProps {
    visible: boolean;
    onClose: () => void;
}

export const AddTodoModal = ({ visible, onClose }: AddTodoModalProps) => {
    const { colors, primaryColor } = useTheme();
    const { addTodo, categories } = useTodoStore();

    const [text, setText] = useState('');
    const [category, setCategory] = useState('General');
    const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [dueDate, setDueDate] = useState<Date | undefined>(undefined);

    const handleSave = () => {
        if (text.trim()) {
            addTodo({
                text: text.trim(),
                category,
                priority,
                dueDate: dueDate ? dueDate.getTime() : undefined,
            });
            resetForm();
            onClose();
        }
    };

    const resetForm = () => {
        setText('');
        setCategory('General');
        setPriority('medium');
        setDueDate(undefined);
    };

    const PriorityChip = ({ value, label, color }: { value: 'low' | 'medium' | 'high'; label: string; color: string }) => (
        <TouchableOpacity
            onPress={() => setPriority(value)}
            style={[
                styles.chip,
                { borderColor: color, backgroundColor: priority === value ? color : 'transparent' }
            ]}
        >
            <ThemedText style={{ color: priority === value ? '#fff' : color, fontWeight: '600' }}>
                {label}
            </ThemedText>
        </TouchableOpacity>
    );

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.overlay}>
                <ThemedView style={styles.modalContent} variant="card">
                    <View style={styles.header}>
                        <ThemedText variant="h2">New Task</ThemedText>
                        <TouchableOpacity onPress={onClose}>
                            <ThemedText style={{ color: colors.subtext }}>Cancel</ThemedText>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.form}>
                        <Input
                            placeholder="What needs to be done?"
                            value={text}
                            onChangeText={setText}
                            autoFocus
                        />

                        <ThemedText style={styles.label}>Priority</ThemedText>
                        <View style={styles.row}>
                            <PriorityChip value="low" label="Low" color="#34C759" />
                            <PriorityChip value="medium" label="Medium" color="#FF9500" />
                            <PriorityChip value="high" label="High" color="#FF3B30" />
                        </View>

                        <ThemedText style={styles.label}>Category</ThemedText>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                            {categories.map((cat) => (
                                <TouchableOpacity
                                    key={cat}
                                    onPress={() => setCategory(cat)}
                                    style={[
                                        styles.chip,
                                        {
                                            borderColor: primaryColor,
                                            backgroundColor: category === cat ? primaryColor : 'transparent',
                                            marginRight: 8
                                        }
                                    ]}
                                >
                                    <ThemedText style={{ color: category === cat ? '#fff' : primaryColor }}>
                                        {cat}
                                    </ThemedText>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <ThemedText style={styles.label}>Due Date</ThemedText>
                        <TouchableOpacity
                            onPress={() => setShowDatePicker(true)}
                            style={[styles.dateButton, { borderColor: colors.border }]}
                        >
                            <ThemedText>
                                {dueDate ? dueDate.toLocaleString() : 'Set Reminder'}
                            </ThemedText>
                        </TouchableOpacity>

                        {showDatePicker && (
                            <DateTimePicker
                                value={dueDate || new Date()}
                                mode="date"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={(event, selectedDate) => {
                                    setShowDatePicker(false);
                                    if (selectedDate) setDueDate(selectedDate);
                                }}
                            />
                        )}
                    </ScrollView>

                    <Button
                        title="Create Task"
                        onPress={handleSave}
                        style={{ marginTop: 16, borderRadius: 8 }}
                        disabled={!text.trim()}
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
        maxHeight: '90%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    form: {
        maxHeight: 500,
    },
    label: {
        marginTop: 16,
        marginBottom: 8,
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
        gap: 8,
    },
    chip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
        borderWidth: 1,
    },
    categoryScroll: {
        flexDirection: 'row',
    },
    dateButton: {
        padding: 12,
        borderWidth: 1,
        borderRadius: 8,
        alignItems: 'center',
    },
});
