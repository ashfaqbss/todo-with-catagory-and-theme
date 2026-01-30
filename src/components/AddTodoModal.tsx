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
    const { addTodo, categories, priorities, addCategory, addPriority } = useTodoStore();

    const [text, setText] = useState('');
    const [category, setCategory] = useState('General');
    const [priority, setPriority] = useState('Medium');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [dueDate, setDueDate] = useState<Date | undefined>(undefined);

    // Custom Input States
    const [customCat, setCustomCat] = useState('');
    const [isAddingCat, setIsAddingCat] = useState(false);
    const [customPri, setCustomPri] = useState('');
    const [isAddingPri, setIsAddingPri] = useState(false);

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
        setPriority('Medium');
        setDueDate(undefined);
        setIsAddingCat(false);
        setIsAddingPri(false);
    };

    const handleAddCustomCategory = () => {
        if (customCat.trim().length > 0 && customCat.trim().length <= 20) {
            addCategory(customCat.trim());
            setCategory(customCat.trim());
            setCustomCat('');
            setIsAddingCat(false);
        }
    };

    const handleAddCustomPriority = () => {
        if (customPri.trim().length > 0 && customPri.trim().length <= 20) {
            addPriority(customPri.trim());
            setPriority(customPri.trim());
            setCustomPri('');
            setIsAddingPri(false);
        }
    };

    const Chip = ({ label, selected, onPress, color }: { label: string; selected: boolean; onPress: () => void; color: string }) => (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.chip,
                { borderColor: color, backgroundColor: selected ? color : 'transparent', marginRight: 8 }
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
                        {isAddingPri ? (
                            <View style={styles.row}>
                                <Input
                                    containerStyle={{ width: '70%' }}
                                    value={customPri}
                                    onChangeText={setCustomPri}
                                    maxLength={20}
                                    placeholder="New Priority (max 20)"
                                    style={{ flex: 1, marginBottom: 0 }}
                                />
                                <Button title="Add" onPress={handleAddCustomPriority} style={{ height: 48, borderRadius: 8, paddingHorizontal: 16 }} />
                                <TouchableOpacity onPress={() => setIsAddingPri(false)} style={{ justifyContent: 'center', padding: 8 }}>
                                    <ThemedText style={{ color: 'red' }}>✕</ThemedText>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                                {priorities.map((p) => (
                                    <Chip
                                        key={p}
                                        label={p}
                                        selected={priority === p}
                                        onPress={() => setPriority(p)}
                                        color={p === 'High' ? '#FF3B30' : p === 'Medium' ? '#FF9500' : p === 'Low' ? '#34C759' : primaryColor}
                                    />
                                ))}
                                <Chip label="+ New" selected={false} onPress={() => setIsAddingPri(true)} color={colors.subtext} />
                            </ScrollView>
                        )}

                        <ThemedText style={styles.label}>Category</ThemedText>
                        {isAddingCat ? (
                            <View style={styles.row}>
                                <Input
                                    containerStyle={{ width: "70%" }}
                                    value={customCat}
                                    onChangeText={setCustomCat}
                                    maxLength={20}
                                    placeholder="New Category (max 20)"
                                    style={{ flex: 1, marginBottom: 0 }}
                                />
                                <Button title="Add" onPress={handleAddCustomCategory} style={{ height: 48, borderRadius: 8, paddingHorizontal: 16 }} />
                                <TouchableOpacity onPress={() => setIsAddingCat(false)} style={{ justifyContent: 'center', padding: 8 }}>
                                    <ThemedText style={{ color: 'red' }}>✕</ThemedText>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                                {categories.map((cat) => (
                                    <Chip
                                        key={cat}
                                        label={cat}
                                        selected={category === cat}
                                        onPress={() => setCategory(cat)}
                                        color={primaryColor}
                                    />
                                ))}
                                <Chip label="+ New" selected={false} onPress={() => setIsAddingCat(true)} color={colors.subtext} />
                            </ScrollView>
                        )}

                        <ThemedText style={styles.label}>Due Date</ThemedText>
                        <TouchableOpacity
                            onPress={() => setShowDatePicker(true)}
                            style={[styles.dateButton, { borderColor: colors.border }]}
                        >
                            <ThemedText>
                                {dueDate ? dueDate.toLocaleString() : 'Set Reminder'}
                            </ThemedText>
                        </TouchableOpacity>

                        {/* Date Picker */}
                        {showDatePicker && (
                            <DateTimePicker
                                value={dueDate || new Date()}
                                mode="date"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={(event, selectedDate) => {
                                    setShowDatePicker(false);
                                    if (selectedDate) {
                                        if (!dueDate) setDueDate(new Date(selectedDate));
                                        else {
                                            const current = new Date(dueDate);
                                            current.setFullYear(selectedDate.getFullYear());
                                            current.setMonth(selectedDate.getMonth());
                                            current.setDate(selectedDate.getDate());
                                            setDueDate(current);
                                        }
                                        setShowTimePicker(true);
                                    }
                                }}
                            />
                        )}

                        {/* Time Picker */}
                        {showTimePicker && (
                            <DateTimePicker
                                value={dueDate || new Date()}
                                mode="time"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={(event, selectedTime) => {
                                    setShowTimePicker(false);
                                    if (selectedTime) {
                                        const current = dueDate ? new Date(dueDate) : new Date();
                                        current.setHours(selectedTime.getHours());
                                        current.setMinutes(selectedTime.getMinutes());
                                        setDueDate(current);
                                    }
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
