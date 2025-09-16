// App.js (root)
import React from "react";
import { StatusBar } from "react-native";
import TodoWrapper from "./src/components/ToDoWrapper";

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <TodoWrapper />
    </>
  );
}
