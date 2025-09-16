import React from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles";

export default function EditTodoForm({
  value,
  onChangeText,
  onSave,
  onCancel,
}) {
  return (
    <View style={styles.editContainer}>
      <TextInput
        style={styles.editInput}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSave}
        autoFocus
        multiline
      />
      <View style={styles.editButtons}>
        <TouchableOpacity onPress={onSave} style={styles.saveButton}>
          <Ionicons name="checkmark" size={20} color="#4CAF50" />
        </TouchableOpacity>
        <TouchableOpacity onPress={onCancel} style={styles.cancelButton}>
          <Ionicons name="close" size={20} color="#F44336" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
