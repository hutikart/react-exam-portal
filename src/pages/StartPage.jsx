import React from "react";

export default function StartPage({ onStart }) {
  return (
    <div className="container">
      <h1 className="header">Exam Portal</h1>
      <div className="card">
        <button className="btn-primary" onClick={onStart}>
          Start Assessment
        </button>
      </div>
    </div>
  );
}
