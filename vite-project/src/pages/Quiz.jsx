import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Quiz() {
  const { subjectId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // Inline SVG for checkmark icon
  const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-2">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
    </svg>
  );

  useEffect(() => {
    if (!subjectId) {
      navigate("/");
      return;
    }
    fetchQuestions();
  }, [subjectId]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || localStorage.getItem("adminToken");
      const response = await axios.get(
        "http://localhost:5000/api/questions/admin",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: {
            subjectId,
            page: 1,
            limit: 50, // fetch all questions for the subject
          },
        }
      );
      setQuestions(response.data.questions);
    } catch {
      setError("Failed to load questions.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answer) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentIndex] = answer;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const token =
        localStorage.getItem("token") || localStorage.getItem("adminToken");
      const user = JSON.parse(localStorage.getItem("user")); // assuming userId is stored in localStorage
      const userId = user?.id;
      console.log("User from localStorage:", user);
      const answersPayload = questions.map((q, idx) => ({
        questionId: q._id,
        selectedAnswer: selectedAnswers[idx] || "",
      }));

      console.log("Submitting quiz with studentId:", userId);
      console.log("Answers payload:", answersPayload);

      const response = await axios.post(
        "http://localhost:5000/api/quizzes/submit",
        {
          studentId: userId,
          subjectId,
          answers: answersPayload,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setResult(response.data);
      setQuizSubmitted(true);
    } catch (err) {
      console.error(err);
      setError("Failed to submit quiz.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-lg text-gray-400 bg-gray-900 min-h-screen">Loading...</div>;
  if (error) return <div className="p-8 text-center text-lg text-red-500 bg-gray-900 min-h-screen">{error}</div>;

  if (quizSubmitted) {
    return (
      <div className="p-8 sm:p-12 bg-gray-900 min-h-screen text-gray-100 flex items-center justify-center">
        <div className="max-w-md w-full p-8 rounded-2xl shadow-xl bg-gray-800 border border-gray-700 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">Quiz Results</h2>
          <p className="text-xl text-indigo-400 mb-2">
            Score: <span className="font-bold">{result.score}</span> / <span className="font-bold">{result.totalQuestions}</span>
          </p>
          <p className="text-gray-300">Correct Answers: <span className="font-bold text-green-400">{result.correctAnswers}</span></p>
          <p className="text-gray-300">Wrong Answers: <span className="font-bold text-red-400">{result.wrongAnswers}</span></p>
          <button 
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="p-8 text-center text-lg text-gray-500 bg-gray-900 min-h-screen">No questions available for this subject.</div>;
  }

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = selectedAnswers[currentIndex] || "";

  return (
    <div className="p-4 sm:p-8 bg-gray-900 min-h-screen text-gray-100">
      <div className="max-w-xl mx-auto md:max-w-4xl">
        <div className="mb-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">Quiz</h2>
          <p className="text-base sm:text-xl text-gray-400">Question {currentIndex + 1} of {questions.length}</p>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl shadow-xl bg-gray-800 border border-gray-700">
          <p className="text-lg sm:text-xl mb-6 font-medium leading-relaxed">{currentQuestion.questionText}</p>
          <ul className="space-y-4">
            {currentQuestion.options.map((option, idx) => (
              <li key={idx}>
                <label className={`block cursor-pointer p-4 rounded-lg border border-gray-600 transition-all duration-200 ${selectedAnswer === option ? 'bg-indigo-600 text-white shadow-lg border-indigo-500' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  <input
                    type="radio"
                    name={`question-${currentIndex}`}
                    value={option}
                    checked={selectedAnswer === option}
                    onChange={() => handleAnswerSelect(option)}
                    className="hidden"
                  />
                  <span className="flex items-center space-x-3">
                    <span className={`w-5 h-5 rounded-full border-2 transition-colors duration-200 flex items-center justify-center ${selectedAnswer === option ? 'border-white bg-white' : 'border-gray-400'}`}>
                      <span className={`w-3 h-3 rounded-full ${selectedAnswer === option ? 'bg-indigo-600' : ''}`} />
                    </span>
                    <span className="text-sm sm:text-base">{option}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="px-6 py-3 bg-gray-700 text-gray-300 font-bold rounded-lg shadow-md hover:bg-gray-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {currentIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!selectedAnswer}
                className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200 disabled:bg-indigo-900 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-200 disabled:bg-green-900 disabled:cursor-not-allowed flex items-center justify-center"
              >
                Submit Quiz
                <CheckCircleIcon />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
