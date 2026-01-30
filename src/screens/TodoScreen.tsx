import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';

const TodoScreen = () => {
  const todos = useSelector((state: RootState) => state.todo.todos);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Todo List</Text>
      <TodoInput />
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <TodoItem todo={item} />}
      />
    </View>
  );
};

export default TodoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
});
