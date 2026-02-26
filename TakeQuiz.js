import React, { useState } from "react";
import { useParams } from "react-router-dom";

function TakeQuiz() {
  const { id } = useParams();
  const quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];
  const quiz = quizzes[id];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  if (!quiz) return <h2 className="p-10">Quiz Not Found</h2>;

  const handleNext = () => {
    if (selected === quiz.questions[currentQuestion].correctIndex) {
      setScore(score + 1);
    }

    setSelected(null);

    if (currentQuestion + 1 < quiz.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-green-100">
        <div className="bg-white p-8 rounded-xl shadow-xl text-center">
          <h2 className="text-2xl font-bold mb-4">
            Quiz Completed 🎉
          </h2>
          <p className="text-xl">
            Your Score: {score} / {quiz.questions.length}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-2">
          {quiz.title}
        </h2>

        <p className="text-sm text-gray-500 mb-4">
          Question {currentQuestion + 1} of {quiz.questions.length}
        </p>

        <p className="mb-4 text-lg font-medium">
          {quiz.questions[currentQuestion].question}
        </p>

        {quiz.questions[currentQuestion].options.map((opt, index) => (
          <label
            key={index}
            className="block mb-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-100"
          >
            <input
              type="radio"
              name="option"
              className="mr-2"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            {opt}
          </label>
        ))}

        <button
          onClick={handleNext}
          className="w-full bg-purple-600 text-white p-3 rounded-lg mt-4"
        >
          {currentQuestion + 1 === quiz.questions.length
            ? "Finish"
            : "Next"}
        </button>
      </div>
    </div>
  );
}

export default TakeQuiz;