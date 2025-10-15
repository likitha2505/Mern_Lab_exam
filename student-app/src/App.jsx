// src/App.jsx
import React from "react";
import StudentList from "./StudentList"; // update path if you placed the file in ./components

export default function App() {
  const students = ["Alice", "Bob", "Charlie", "David", "Eva"];

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        Welcome to Student App
      </h1>

      <StudentList students={students} />
    </div>
  );
}
