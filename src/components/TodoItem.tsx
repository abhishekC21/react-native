import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { Todo } from '../types/Todo';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo, updateTodo } from '../redux/todoSlice';

interface Props {
  todo: Todo;
}

const TodoItem: React.FC<Props> = ({ todo }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.title);

  const saveHandler = () => {
    if (editedText.trim().length === 0) return;
    dispatch(updateTodo({ id: todo.id, title: editedText }));
    setIsEditing(false);
  };

  return (
    <View style={styles.item}>
      {isEditing ? (
        <TextInput
          value={editedText}
          onChangeText={setEditedText}
          style={styles.input}
          autoFocus
        />
      ) : (
        <TouchableOpacity onPress={() => dispatch(toggleTodo(todo.id))}>
          <Text style={[styles.text, todo.completed && styles.completed]}>
            {todo.title}
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.actions}>
        {isEditing ? (
          <>
            <TouchableOpacity onPress={saveHandler}>
              <Text style={styles.action}>💾</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsEditing(false)}>
              <Text style={styles.action}>❌</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity onPress={() => setIsEditing(true)}>
              <Text style={styles.action}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => dispatch(deleteTodo(todo.id))}>
              <Text style={styles.action}>🗑️</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  input: {
    borderWidth: 1,
    padding: 6,
    width: 180,
    borderRadius: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  action: {
    fontSize: 18,
  },
});
