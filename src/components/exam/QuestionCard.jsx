import React from "react";
import OptionItem from "./OptionItem";

export default function QuestionCard({ question, selected, onSelect }) {
  return (
    <div className="card">
      <p>{question.text}</p>
      {question.options.map((opt, idx) => (
        <OptionItem
          key={idx}
          option={opt}
          isSelected={selected === opt}
          onClick={() => onSelect(opt)}
        />
      ))}
    </div>
  );
}
