import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateQuiz() {
  const navigate = useNavigate();

  const [quizTitle, setQuizTitle] = useState("");
  const [questions, setQuestions] = useState([
    {
      question: "",
      options: ["", "", "", ""],
      correctIndex: 0,
    },
  ]);

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const handleCorrectChange = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctIndex = Number(value);
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        correctIndex: 0,
      },
    ]);
  };

  const saveQuiz = () => {
    if (!quizTitle) {
      alert("Enter Quiz Title");
      return;
    }

    const newQuiz = {
      title: quizTitle,
      questions: questions,
    };

    const existing = JSON.parse(localStorage.getItem("quizzes")) || [];
    existing.push(newQuiz);
    localStorage.setItem("quizzes", JSON.stringify(existing));

    alert("Quiz Saved Successfully!");
    navigate("/quizzes");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-3xl font-bold mb-6 text-center text-purple-600">
          Create New Quiz
        </h2>

        {/* Quiz Title */}
        <input
          type="text"
          placeholder="Enter Quiz Title"
          className="w-full p-3 border rounded-lg mb-6"
          value={quizTitle}
          onChange={(e) => setQuizTitle(e.target.value)}
        />

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="mb-8 border-b pb-6">
            <h3 className="font-semibold mb-2">
              Question {qIndex + 1}
            </h3>

            <input
              type="text"
              placeholder="Enter Question"
              className="w-full p-3 border rounded-lg mb-4"
              value={q.question}
              onChange={(e) =>
                handleQuestionChange(qIndex, e.target.value)
              }
            />

            {q.options.map((opt, optIndex) => (
              <input
                key={optIndex}
                type="text"
                placeholder={`Option ${optIndex + 1}`}
                className="w-full p-3 border rounded-lg mb-3"
                value={opt}
                onChange={(e) =>
                  handleOptionChange(
                    qIndex,
                    optIndex,
                    e.target.value
                  )
                }
              />
            ))}

            <select
              className="w-full p-3 border rounded-lg"
              value={q.correctIndex}
              onChange={(e) =>
                handleCorrectChange(qIndex, e.target.value)
              }
            >
              <option value="0">Correct Option 1</option>
              <option value="1">Correct Option 2</option>
              <option value="2">Correct Option 3</option>
              <option value="3">Correct Option 4</option>
            </select>
          </div>
        ))}

        <button
          onClick={addQuestion}
          className="w-full bg-blue-500 text-white p-3 rounded-lg mb-4"
        >
          + Add Another Question
        </button>

        <button
          onClick={saveQuiz}
          className="w-full bg-purple-600 text-white p-3 rounded-lg"
        >
          Save Quiz
        </button>
      </div>
    </div>
  );
}

export default CreateQuiz;