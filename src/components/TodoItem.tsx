import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Todo } from '../types/Todo';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/todoSlice';

interface Props {
  todo: Todo;
}

const TodoItem: React.FC<Props> = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.item}>
      <TouchableOpacity onPress={() => dispatch(toggleTodo(todo.id))}>
        <Text style={[styles.text, todo.completed && styles.completed]}>
          {todo.title}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => dispatch(deleteTodo(todo.id))}>
        <Text style={styles.delete}>❌</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
  },
  text: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  delete: {
    fontSize: 18,
  },
});
