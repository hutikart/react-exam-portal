import React from "react";

export default function ReviewPanel({ question, selected }) {
  const isCorrect = selected === question.answer;

  return (
    <div className={`review-panel ${isCorrect ? "correct" : "incorrect"}`}>
      <p><strong>Question:</strong> {question.text}</p>
      <p><strong>Correct Answer:</strong> {question.answer}</p>
      <p><strong>Your Answer:</strong> {selected || "Not answered"}</p>
    </div>
  );
}
