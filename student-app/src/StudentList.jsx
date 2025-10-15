// src/StudentList.jsx
import React from "react";
import Student from "./Student"; // if Student.jsx in same folder

export default function StudentList({ students = [] }) {
  if (!students || students.length === 0) {
    return <div style={{ textAlign: "center", padding: 12 }}>No students provided</div>;
  }

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", border: "1px solid #ccc", borderRadius: "8px", padding: "10px" }}>
      <h2 style={{ marginTop: 0 }}>Student List</h2>
      {students.map((studentName, index) => (
        // unique key: use index here; if you have stable IDs use them instead
        <Student key={`${studentName}-${index}`} name={studentName} />
      ))}
    </div>
  );
}
