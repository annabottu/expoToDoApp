import React from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles";

export default function TodoForm({ value, onChangeText, onSubmit, disabled }) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.textInput}
        placeholder="Add a new task"
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        multiline
        maxLength={200}
      />
      <TouchableOpacity
        style={[styles.addButton, disabled && styles.addButtonDisabled]}
        onPress={onSubmit}
        disabled={disabled}
      >
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}
