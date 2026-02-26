import React from "react";
import { useNavigate } from "react-router-dom";

function QuizList() {
  const navigate = useNavigate();
  const quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h2 className="text-4xl font-bold mb-8 text-center text-purple-600">
        Available Quizzes
      </h2>

      {quizzes.length === 0 ? (
        <p className="text-center text-gray-500">No quizzes available</p>
      ) : (
        quizzes.map((quiz, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md mb-4 flex justify-between items-center"
          >
            <span className="font-medium">{quiz.question}</span>

            <button
              onClick={() => navigate(`/quiz/${index}`)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Take Quiz
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default QuizList;




