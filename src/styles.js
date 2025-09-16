// STYLES - All the styling for the app components
// React Native uses a CSS-like styling system but with camelCase properties
import { Platform, StyleSheet } from "react-native";

export default StyleSheet.create({
  // Main container - full screen with light background
  container: {
    flex: 1, // Take up full screen height
    backgroundColor: "#f8f9fa", // Light gray background
    paddingTop: Platform.OS === "ios" ? 50 : 30, // Account for status bar height
  },

  // Header section styles
  header: {
    paddingTop: 20, // Space above header
    paddingHorizontal: 20, // 20px padding left and right
    paddingBottom: 20, // Space below header
  },
  title: {
    fontSize: 32, // Large title text
    fontWeight: "bold", // Bold font weight
    color: "#333", // Dark gray text
    marginBottom: 5, // Small space below title
  },
  counter: {
    fontSize: 16, // Medium-sized text
    color: "#666", // Medium gray
    fontWeight: "500", // Semi-bold
  },

  // Input section styles
  inputContainer: {
    flexDirection: "row", // Arrange children horizontally
    paddingHorizontal: 20, // Side padding
    marginBottom: 20, // Space below input section
    alignItems: "flex-end", // Align items to bottom (important for multiline input)
  },
  textInput: {
    flex: 1, // Take up remaining space
    borderWidth: 2, // Border thickness
    borderColor: "#e1e5e9", // Light border color
    borderRadius: 12, // Rounded corners
    paddingHorizontal: 16, // Inner horizontal padding
    paddingVertical: 12, // Inner vertical padding
    fontSize: 16, // Text size
    backgroundColor: "#fff", // White background
    marginRight: 10, // Space between input and button
    maxHeight: 80, // Prevent input from getting too tall
    minHeight: 48, // Minimum touch target size (accessibility)
  },
  addButton: {
    backgroundColor: "#007AFF", // iOS blue color
    width: 48, // Fixed width for square button
    height: 48, // Fixed height for square button
    borderRadius: 12, // Rounded corners
    justifyContent: "center", // Center icon vertically
    alignItems: "center", // Center icon horizontally
    // Shadow properties for iOS-style depth
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3, // Android shadow
  },
  addButtonDisabled: {
    backgroundColor: "#ccc", // Gray when disabled
    shadowOpacity: 0, // Remove shadow when disabled
    elevation: 0, // Remove Android shadow
  },

  // Task list styles
  taskList: {
    flex: 1, // Take remaining space
    paddingHorizontal: 20, // Side padding
  },

  // Individual task container
  taskContainer: {
    flexDirection: "row", // Horizontal layout
    alignItems: "center", // Center items vertically
    backgroundColor: "#fff", // White background
    padding: 16, // Inner padding
    borderRadius: 12, // Rounded corners
    marginBottom: 8, // Space between tasks
    // Card-like shadow effect
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2, // Android shadow
  },

  // Checkbox styles
  checkbox: {
    width: 24, // Fixed size for consistency
    height: 24,
    borderRadius: 12, // Circular
    borderWidth: 2, // Border thickness
    borderColor: "#ddd", // Light border
    marginRight: 12, // Space after checkbox
    justifyContent: "center", // Center checkmark
    alignItems: "center",
  },
  checkboxCompleted: {
    backgroundColor: "#4CAF50", // Green when completed
    borderColor: "#4CAF50", // Green border when completed
  },

  // Task text styles
  taskText: {
    flex: 1, // Take up remaining space
    fontSize: 16, // Standard text size
    color: "#333", // Dark text
    lineHeight: 22, // Line spacing for readability
  },
  taskTextCompleted: {
    textDecorationLine: "line-through", // Strike through completed tasks
    color: "#999", // Lighter color for completed tasks
  },

  // Task action buttons container
  taskActions: {
    flexDirection: "row", // Horizontal layout
    alignItems: "center", // Center vertically
  },
  actionButton: {
    padding: 8, // Padding around icons for larger touch target
    marginLeft: 4, // Small space between buttons
  },

  // Edit mode styles
  editContainer: {
    flex: 1, // Take available space
    flexDirection: "row", // Horizontal layout
    alignItems: "center", // Center vertically
  },
  editInput: {
    flex: 1, // Take most of the space
    fontSize: 16, // Same size as display text
    color: "#333", // Dark text
    borderBottomWidth: 1, // Bottom border only
    borderBottomColor: "#007AFF", // Blue underline
    paddingVertical: 4, // Vertical padding
    marginRight: 8, // Space before buttons
  },
  editButtons: {
    flexDirection: "row", // Horizontal button layout
  },
  saveButton: {
    padding: 4, // Small padding
    marginRight: 8, // Space between save and cancel
  },
  cancelButton: {
    padding: 4, // Small padding
  },

  // Empty state styles (when no tasks exist)
  emptyState: {
    flex: 1, // Take remaining space
    justifyContent: "center", // Center vertically
    alignItems: "center", // Center horizontally
    paddingBottom: 100, // Offset to account for input section above
  },
  emptyText: {
    fontSize: 20, // Large text
    color: "#999", // Gray color
    fontWeight: "600", // Semi-bold
    marginTop: 16, // Space above text
  },
  emptySubtext: {
    fontSize: 16, // Smaller text
    color: "#bbb", // Lighter gray
    marginTop: 4, // Small space above
  },
});
