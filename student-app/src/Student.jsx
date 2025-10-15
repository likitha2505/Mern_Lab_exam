// src/Student.jsx
import React from "react";

export default function Student({ name }) {
  return (
    <div
      style={{
        padding: "8px",
        borderBottom: "1px solid #ddd",
        fontSize: "18px",
      }}
    >
      {name}
    </div>
  );
}
