import React, { useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles";
import TodoForm from "./TodoForm";
import EditTodoForm from "./EditTodoForm";
import Todo from "./Todo";

export default function TodoWrapper() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    const item = {
      id: Date.now().toString(),
      text: newTask.trim(),
      completed: false,
    };
    setTasks((prev) => [item, ...prev]);
    setNewTask("");
  };

  const toggleTaskCompletion = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const editTask = (id, text) => {
    setEditingTaskId(id);
    setEditingTaskText(text);
  };

  const saveTask = () => {
    if (!editingTaskText.trim()) return cancelEditing();
    setTasks((prev) =>
      prev.map((t) =>
        t.id === editingTaskId ? { ...t, text: editingTaskText.trim() } : t
      )
    );
    cancelEditing();
  };

  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditingTaskText("");
  };

  const deleteTask = (id) =>
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setTasks((prev) => prev.filter((t) => t.id !== id)),
      },
    ]);

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  const renderItem = ({ item }) =>
    editingTaskId === item.id ? (
      <EditTodoForm
        value={editingTaskText}
        onChangeText={setEditingTaskText}
        onSave={saveTask}
        onCancel={cancelEditing}
      />
    ) : (
      <Todo
        item={item}
        onToggle={() => toggleTaskCompletion(item.id)}
        onEdit={() => editTask(item.id, item.text)}
        onDelete={() => deleteTask(item.id)}
      />
    );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.header}>
        <Text style={styles.title}>My To-Do List</Text>
        {totalCount > 0 && (
          <Text style={styles.counter}>
            {completedCount} of {totalCount} completed
          </Text>
        )}
      </View>

      <TodoForm
        value={newTask}
        onChangeText={setNewTask}
        onSubmit={addTask}
        disabled={!newTask.trim()}
      />

      {tasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="checkmark-circle-outline" size={64} color="#ddd" />
          <Text style={styles.emptyText}>
            No tasks yet. Add a task to get started!
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(it) => it.id}
          renderItem={renderItem}
          style={styles.taskList}
        />
      )}
    </KeyboardAvoidingView>
  );
}
