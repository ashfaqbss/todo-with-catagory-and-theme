import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { ThemedText } from './ThemedText';
import { Todo } from '../store/todoStore';
// Using text labels instead of icons if vector-icons fails or for simplicity, 
// but can try to use them if needed. For now using text characters for strict reliability.
// But user requested "Advanced" so I will try to use a simple approach first.
// I'll stick to simple text markers for checkboxes/delete to avoid icon linking issues 
// unless I'm sure. Wait, I installed vector-icons. Let's try to use them, 
// but fallback safely? No, standard vector icons might crash if not linked.
// Safest bet for "Best Practices" without manual linking steps on the user side which I cannot do easily
// is to use simple UI or SVGs. I'll use simple View shapes/Text for now to ensure it runs out of the box.

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, text: string) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) => {
    const { colors, primaryColor } = useTheme();
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleUpdate = () => {
        if (editText.trim()) {
            onUpdate(todo.id, editText);
            setIsEditing(false);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TouchableOpacity
                onPress={() => onToggle(todo.id)}
                style={[
                    styles.checkbox,
                    { borderColor: primaryColor },
                    todo.completed && { backgroundColor: primaryColor }
                ]}
            >
                {todo.completed && <ThemedText style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>✓</ThemedText>}
            </TouchableOpacity>

            <View style={styles.content}>
                {isEditing ? (
                    <TextInput
                        style={[styles.input, { color: colors.text }]}
                        value={editText}
                        onChangeText={setEditText}
                        onBlur={handleUpdate}
                        onSubmitEditing={handleUpdate}
                        autoFocus
                    />
                ) : (
                    <TouchableOpacity onPress={() => setIsEditing(true)}>
                        <ThemedText
                            style={[
                                styles.text,
                                todo.completed && { textDecorationLine: 'line-through', color: colors.subtext }
                            ]}
                        >
                            {todo.text}
                        </ThemedText>
                        <ThemedText variant="caption" style={{ marginTop: 4 }}>
                            {new Date(todo.createdAt).toLocaleDateString()}
                        </ThemedText>
                    </TouchableOpacity>
                )}
            </View>

            <TouchableOpacity onPress={() => onDelete(todo.id)} style={styles.deleteButton}>
                <ThemedText style={{ color: '#FF3B30', fontWeight: 'bold' }}>✕</ThemedText>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        marginVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    content: {
        flex: 1,
    },
    input: {
        fontSize: 16,
        padding: 0,
    },
    text: {
        fontSize: 16,
    },
    deleteButton: {
        padding: 8,
    },
});
