import React, { useState } from "react";
import questions from "../data/questions";
import ScoreBadge from "../components/review/ScoreBadge";
import QuestionNavigator from "../components/review/QuestionNavigator";
import ReviewPanel from "../components/review/ReviewPanel";

export default function ReviewPage({ answers }) {
  const [selected, setSelected] = useState(0);

  const score = Object.keys(answers).reduce((acc, key) => {
    return answers[key] === questions[key].answer ? acc + 1 : acc;
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="container">
      <h1 className="header">Exam Portal</h1>
      <ScoreBadge score={percentage} />
      <QuestionNavigator
        questions={questions}
        answers={answers}
        onSelect={setSelected}
      />
      <ReviewPanel
        question={questions[selected]}
        selected={answers[selected]}
      />
    </div>
  );
}
