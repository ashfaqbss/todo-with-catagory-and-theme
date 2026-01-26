import React, { useState } from 'react';
import { View, FlatList, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { ThemedView } from '../components/ThemedView';
import { ThemedText } from '../components/ThemedText';
import { Input } from '../components/Input';
import { TodoItem } from '../components/TodoItem';
import { AddTodoModal } from '../components/AddTodoModal';
import { useTodoStore } from '../store/todoStore';
import { useTheme } from '../hooks/useTheme';

export const HomeScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const { todos, toggleTodo, removeTodo, updateTodo, filter, setFilter } = useTodoStore();
    const { colors, primaryColor } = useTheme();
    const [isModalVisible, setModalVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredTodos = todos.filter((todo) => {
        const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === 'active' ? !todo.completed : filter === 'completed' ? todo.completed : true;
        return matchesSearch && matchesFilter;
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
            <View style={styles.header}>
                <Input
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    style={{ marginBottom: 0, height: 40 }}
                />
            </View>
            <View style={styles.filters}>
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

            <TouchableOpacity
                style={[styles.fab, { backgroundColor: primaryColor }]}
                onPress={() => setModalVisible(true)}
            >
                <ThemedText style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>+</ThemedText>
            </TouchableOpacity>

            <AddTodoModal
                visible={isModalVisible}
                onClose={() => setModalVisible(false)}
            />
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 16,
        paddingBottom: 0,
    },
    filters: {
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
    fab: {
        position: 'absolute',
        bottom: 32,
        right: 32,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
});
