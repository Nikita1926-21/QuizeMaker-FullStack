import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center text-white">
      
      <h1 className="text-5xl font-bold mb-10 drop-shadow-lg">
        Quiz Maker Platform
      </h1>

      <div className="space-x-6">
        <Link
          to="/create"
          className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition duration-300"
        >
          Create Quiz
        </Link>

        <Link
          to="/quizzes"
          className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition duration-300"
        >
          View Quizzes
        </Link>
      </div>

    </div>
  );
}

export default Home;




