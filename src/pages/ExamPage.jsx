import React, { useState } from "react";
import questions from "../data/questions";
import QuestionCard from "../components/exam/QuestionCard";
import NavigationBar from "../components/exam/NavigationBar";
import LastQuestionAlert from "../components/exam/LastQuestionAlert";

export default function ExamPage({ onEnd }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  const handleSelect = (option) => {
    setAnswers({ ...answers, [current]: option });
  };

  const next = () => setCurrent((prev) => prev + 1);
  const prev = () => setCurrent((prev) => prev - 1);

  const isLast = current === questions.length - 1;

  return (
    <div className="container">
      <h1 className="header">Exam Portal</h1>
      <QuestionCard
        question={questions[current]}
        selected={answers[current]}
        onSelect={handleSelect}
      />
      {isLast && <LastQuestionAlert />}
      <NavigationBar
        onPrev={prev}
        onNext={isLast ? () => onEnd(answers) : next}
        onEnd={() => onEnd(answers)}
        disablePrev={current === 0}
        isLast={isLast}
      />
    </div>
  );
}
