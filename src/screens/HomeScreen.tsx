import React, { useState } from 'react';
import { View, FlatList, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { ThemedView } from '../components/ThemedView';
import { ThemedText } from '../components/ThemedText';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { TodoItem } from '../components/TodoItem';
import { useTodoStore } from '../store/todoStore';
import { useTheme } from '../hooks/useTheme';

export const HomeScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [text, setText] = useState('');
    const { todos, addTodo, toggleTodo, removeTodo, updateTodo, filter, setFilter } = useTodoStore();
    const { colors, primaryColor } = useTheme();

    const handleAdd = () => {
        if (text.trim()) {
            addTodo(text.trim());
            setText('');
        }
    };

    const filteredTodos = todos.filter((todo) => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    const FilterButton = ({ label, value }: { label: string; value: typeof filter }) => (
        <TouchableOpacity
            onPress={() => setFilter(value)}
            style={[
                styles.filterButton,
                filter === value && { backgroundColor: primaryColor + '20' },
            ]}
        >
            <ThemedText
                style={{
                    fontWeight: filter === value ? 'bold' : 'normal',
                    color: filter === value ? primaryColor : colors.subtext,
                }}
            >
                {label}
            </ThemedText>
        </TouchableOpacity>
    );

    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
                    <ThemedText style={{ color: primaryColor, fontWeight: 'bold' }}>Settings</ThemedText>
                </TouchableOpacity>
            ),
        });
    }, [navigation, primaryColor]);

    return (
        <ThemedView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 80}
                style={{ flex: 1 }}
            >
                <View style={styles.header}>
                    <FilterButton label="All" value="all" />
                    <FilterButton label="Active" value="active" />
                    <FilterButton label="Done" value="completed" />
                </View>

                <FlatList
                    data={filteredTodos}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TodoItem
                            todo={item}
                            onToggle={toggleTodo}
                            onDelete={removeTodo}
                            onUpdate={updateTodo}
                        />
                    )}
                    contentContainerStyle={styles.list}
                    style={{ flex: 1 }}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <ThemedText style={{ color: colors.subtext }}>No tasks found</ThemedText>
                        </View>
                    }
                />

                <View
                    style={[styles.inputContainer, { backgroundColor: colors.background, borderTopColor: colors.border }]}
                >
                    <Input
                        placeholder="Add a new task..."
                        value={text}
                        onChangeText={setText}
                        onSubmitEditing={handleAdd}
                    />
                    <Button
                        title="+"
                        onPress={handleAdd}
                        style={{ width: 48, height: 48, paddingHorizontal: 0, marginLeft: 4 }}
                    />
                </View>
            </KeyboardAvoidingView>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
    },
    filterButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
    },
    list: {
        padding: 16,
        paddingBottom: 100,
    },
    empty: {
        alignItems: 'center',
        marginTop: 40,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 8,
        alignItems: 'center',
        borderTopWidth: 1,
        height: 100,
        display: "flex",
        justifyContent: "space-between",
    },

});
