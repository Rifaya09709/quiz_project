import React, { useState, useEffect } from "react";

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onNext,
  allowNext,
}) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Reset when question changes
  useEffect(() => {
    setSelectedIndex(null);
    setSubmitted(false);
  }, [question]);

  if (!question) return <p>Loading question...</p>;

  const handleSubmit = () => {
    if (selectedIndex === null) return;
    setSubmitted(true);
    const isCorrect = question.options[selectedIndex] === question.answer;
    onAnswer(isCorrect);
  };

  return (
    <div className="max-w-lg mx-auto p-8 rounded-xl shadow-xl
      bg-gradient-to-r from-purple-400 via-pink-500 to-red-500
      text-white animate-fadeIn"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div className="mb-5 font-semibold tracking-wide drop-shadow-lg">
        Question {questionNumber} / {totalQuestions}
      </div>

      <h3 className="mb-8 text-2xl font-bold drop-shadow-lg">{question.question}</h3>

      <div className="space-y-4">
        {question.options.map((option, idx) => {
          const isSelected = idx === selectedIndex;
          const isCorrectAnswer = option === question.answer;

          let baseClasses =
            "w-full text-left rounded-lg px-5 py-3 cursor-pointer font-medium transition-all duration-300 shadow-md";

          if (submitted) {
            if (isCorrectAnswer) {
              baseClasses +=
                " bg-green-600 border-2 border-green-300 shadow-green-500/70 cursor-default";
            } else if (isSelected && !isCorrectAnswer) {
              baseClasses +=
                " bg-red-600 border-2 border-red-300 shadow-red-500/70 cursor-default";
            } else {
              baseClasses += " bg-purple-600 bg-opacity-60 cursor-default";
            }
          } else {
            baseClasses += isSelected
              ? " bg-pink-600 shadow-lg shadow-pink-400"
              : " bg-purple-700 hover:bg-pink-600";
          }

          return (
            <button
              key={idx}
              className={baseClasses}
              disabled={submitted}
              onClick={() => !submitted && setSelectedIndex(idx)}
              type="button"
              aria-pressed={isSelected}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Submit button */}
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={selectedIndex === null}
          className={`mt-10 w-full py-3 rounded-full font-semibold shadow-lg
            transition-colors duration-300
            ${
              selectedIndex === null
                ? "bg-pink-300 cursor-not-allowed text-pink-700"
                : "bg-pink-700 hover:bg-pink-800 text-white"
            }`}
          type="button"
        >
          Submit Answer
        </button>
      )}

      {/* Next button */}
      {submitted && allowNext && (
        <button
          onClick={() => {
            setSelectedIndex(null);
            setSubmitted(false);
            onNext();
          }}
          className="mt-6 w-full py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold shadow-lg transition-transform duration-300 hover:scale-105"
          type="button"
        >
          Next Question →
        </button>
      )}

      {/* Explanation */}
      {submitted && (
        <p className="mt-8 bg-black bg-opacity-30 p-4 rounded-lg italic drop-shadow-lg">
          <strong>Explanation: </strong> {question.explanation}
        </p>
      )}

      {/* Background pulse glow */}
      <span
        className="absolute inset-0 rounded-xl bg-gradient-to-tr
        from-pink-400 via-purple-400 to-red-400 opacity-30
        animate-pulse pointer-events-none"
        aria-hidden="true"
      ></span>
    </div>
  );
}
