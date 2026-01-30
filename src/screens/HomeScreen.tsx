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
import { FilterModal } from '../components/FilterModal';
import { useTodoStore } from '../store/todoStore';
import { useTheme } from '../hooks/useTheme';

export const HomeScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const {
        todos,
        toggleTodo,
        removeTodo,
        updateTodo,
        filter,
        categoryFilter,
        priorityFilter
    } = useTodoStore();
    const { colors, primaryColor } = useTheme();

    const [isAddModalVisible, setAddModalVisible] = useState(false);
    const [isFilterModalVisible, setFilterModalVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredTodos = todos.filter((todo) => {
        const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filter === 'active' ? !todo.completed : filter === 'completed' ? todo.completed : true;
        const matchesCategory = categoryFilter ? todo.category === categoryFilter : true;
        const matchesPriority = priorityFilter ? todo.priority === priorityFilter : true;

        return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });

    const activeFiltersCount = (categoryFilter ? 1 : 0) + (priorityFilter ? 1 : 0) + (filter !== 'all' ? 1 : 0);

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
                <View style={styles.searchRow}>
                    <Input
                        containerStyle={{ width: '75%' }}
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <TouchableOpacity
                        onPress={() => setFilterModalVisible(true)}
                        style={[
                            styles.filterBtn,
                            { borderColor: colors.border, backgroundColor: activeFiltersCount > 0 ? primaryColor + '20' : 'transparent' }
                        ]}
                    >
                        <ThemedText style={{ fontWeight: 'bold', color: activeFiltersCount > 0 ? primaryColor : colors.subtext }}>
                            Filters {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}
                        </ThemedText>
                    </TouchableOpacity>
                </View>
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
                        {(activeFiltersCount > 0 || searchQuery) && (
                            <ThemedText variant="caption" style={{ color: colors.subtext, marginTop: 8 }}>
                                Try modifying your filters
                            </ThemedText>
                        )}
                    </View>
                }
            />

            <TouchableOpacity
                style={[styles.fab, { backgroundColor: primaryColor }]}
                onPress={() => setAddModalVisible(true)}
            >
                <ThemedText style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>+</ThemedText>
            </TouchableOpacity>

            <AddTodoModal
                visible={isAddModalVisible}
                onClose={() => setAddModalVisible(false)}
            />

            <FilterModal
                visible={isFilterModalVisible}
                onClose={() => setFilterModalVisible(false)}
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
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    filterBtn: {
        height: 45,
        paddingHorizontal: 8,
        borderRadius: 8,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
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
