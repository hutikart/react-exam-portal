import React, { useState } from "react";
import StartPage from "./pages/StartPage";
import ExamPage from "./pages/ExamPage";
import ReviewPage from "./pages/ReviewPage";

export default function App() {
  const [screen, setScreen] = useState("start"); // start | exam | review
  const [answers, setAnswers] = useState({});

  const handleStart = () => setScreen("exam");
  const handleEnd = (finalAnswers) => {
    setAnswers(finalAnswers);
    setScreen("review");
  };

  if (screen === "start") {
    return <StartPage onStart={handleStart} />;
  }

  if (screen === "exam") {
    return <ExamPage onEnd={handleEnd} />;
  }

  if (screen === "review") {
    return <ReviewPage answers={answers} />;
  }

  return null;
}
