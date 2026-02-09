import React from "react";

export default function OptionItem({ option, isSelected, onClick }) {
  return (
    <button
      className={`option-item ${isSelected ? "selected" : ""}`}
      onClick={onClick}
    >
      {option}
    </button>
  );
}
