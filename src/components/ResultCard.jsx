import React from "react";

export default function ResultCard({
  score,
  totalQuestions,
  timeTaken, // optional: in seconds
  onRestart,
}) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const correct = score;
  const incorrect = totalQuestions - score;

  let grade, message, badgeColor;
  if (percentage === 100) {
    grade = "A+";
    message = "🏆 Perfect! You're a quiz master!";
    badgeColor = "bg-green-500";
  } else if (percentage >= 80) {
    grade = "A";
    message = "🔥 Great job! Almost perfect!";
    badgeColor = "bg-blue-500";
  } else if (percentage >= 50) {
    grade = "B";
    message = "👍 Not bad! Keep practicing!";
    badgeColor = "bg-yellow-500";
  } else {
    grade = "C";
    message = "💡 Don't give up! Try again!";
    badgeColor = "bg-red-500";
  }

  // Format time if provided
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 max-w-lg mx-auto border border-gray-200">
      {/* Title */}
      <h2 className="text-2xl font-bold text-center mb-4">Quiz Results</h2>

      {/* Grade Badge */}
      <div className="flex justify-center mb-4">
        <span
          className={`text-white font-bold px-4 py-2 rounded-full ${badgeColor}`}
        >
          Grade: {grade}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-lg font-bold text-green-700">{correct}</p>
          <p className="text-sm text-gray-600">Correct</p>
        </div>
        <div className="bg-red-50 p-3 rounded-lg">
          <p className="text-lg font-bold text-red-700">{incorrect}</p>
          <p className="text-sm text-gray-600">Incorrect</p>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-lg font-bold text-blue-700">{percentage}%</p>
          <p className="text-sm text-gray-600">Score</p>
        </div>
      </div>

      {/* Time Taken */}
      {timeTaken !== undefined && (
        <div className="text-center mb-4 text-gray-600">
          Time Taken: <span className="font-semibold">{formatTime(timeTaken)}</span>
        </div>
      )}

      {/* Feedback */}
      <p className="text-center text-lg font-medium mb-6">{message}</p>

      {/* Restart Button */}
      <div className="text-center">
        <button
          onClick={onRestart}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg shadow"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
