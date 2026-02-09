import React from "react";

export default function QuestionNavigator({ questions, answers, onSelect }) {
  return (
    <div className="navigator">
      {questions.map((q, idx) => {
        const correct = answers[idx] === q.answer;
        return (
          <button
            key={idx}
            className={`nav-item ${correct ? "correct" : "incorrect"}`}
            onClick={() => onSelect(idx)}
          >
            {idx + 1}
          </button>
        );
      })}
    </div>
  );
}
