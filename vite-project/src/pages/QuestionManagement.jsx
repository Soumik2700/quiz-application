import React, { useState, useEffect } from "react";
import axios from "axios";
// The following icon imports have been replaced with inline SVG icons to fix the compilation error.
// The external react-icons library is not available in this environment.

function QuestionManagement() {
  const [questions, setQuestions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [filterSubject, setFilterSubject] = useState("all");
  const adminToken = localStorage.getItem("adminToken");

  // Form state
  const [formData, setFormData] = useState({
    subject: "",
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: "",
  });

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [currentPage, filterSubject]);

  const fetchSubjects = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const response = await axios.get("http://localhost:5000/api/subjects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSubjects(response.data);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  const fetchQuestions = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const params = {
        page: currentPage,
        limit: 10,
      };
      if (filterSubject && filterSubject !== "all") {
        params.subjectId = filterSubject;
      }
      const response = await axios.get(
        `http://localhost:5000/api/questions/admin`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params,
        }
      );

      console.log("Questions", response.data);
      setQuestions(response.data.questions);
      setTotalPages(response.data.totalPages);
      setTotalQuestions(response.data.total);
    } catch (error) {
      setError("Failed to fetch questions");
      console.error("Error fetching questions:", error);
    }
  };

  const handelFilterQuestions = (e) => {
    setFilterSubject(e.target.value);
  };

  // Removed client-side filtering useEffect to avoid conflict with backend filtering
  /*
  useEffect(()=>{
    const filteredQuestions = questions.filter(q => q.subject?._id === filterSubject || filterSubject === 'all');

    setQuestions(filteredQuestions);
    setCurrentPage(1);
  },[filterSubject])
  */

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData((prev) => ({
      ...prev,
      options: newOptions,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const questionData = {
        subject: formData.subject,
        questionText: formData.questionText,
        options: formData.options.filter((opt) => opt.trim() !== ""),
        correctAnswer: formData.correctAnswer,
      };

      if (editingQuestion) {
        // Update existing question
        await axios.put(
          `http://localhost:5000/api/questions/${editingQuestion._id}`,
          questionData,
          {
            headers: {
              Authorization: `Bearer ${adminToken}`,
            },
          }
        );
        setEditingQuestion(null);
      } else {
        // Add new question
        await axios.post("http://localhost:5000/api/questions", questionData, {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        });
      }

      // Reset form and refresh questions
      setFormData({
        subject: "",
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: "",
      });
      fetchQuestions();
    } catch (error) {
      setError("Failed to save question");
      console.error("Error saving question:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (question) => {
    setEditingQuestion(question);
    setFormData({
      subject: question.subject._id || question.subject,
      questionText: question.questionText,
      options: [...question.options, "", "", ""].slice(0, 4),
      correctAnswer: question.correctAnswer,
    });
  };

  const handleDelete = async (id) => {
    // Replaced window.confirm with a custom modal prompt due to iframe constraints
    // This is a placeholder for a more robust implementation
    const isConfirmed = prompt(
      "Are you sure you want to delete this question? Type 'yes' to confirm."
    );
    if (isConfirmed && isConfirmed.toLowerCase() === "yes") {
      try {
        await axios.delete(`http://localhost:5000/api/questions/${id}`, {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        });
        fetchQuestions();
      } catch (error) {
        setError("Failed to delete question");
        console.error("Error deleting question:", error);
      }
    }
  };

  const cancelEdit = () => {
    setEditingQuestion(null);
    setFormData({
      subject: "",
      questionText: "",
      options: ["", "", "", ""],
      correctAnswer: "",
    });
  };

  // Inline SVG Icons
  const EditIcon = ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828zM4 14.5a.5.5 0 01-.5.5h-1a.5.5 0 010-1h1a.5.5 0 01.5.5zM2 17h16a1 1 0 010 2H2a1 1 0 010-2z" />
    </svg>
  );

  const TrashIcon = ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 112 0v6a1 1 0 11-2 0V8z"
        clipRule="evenodd"
      />
    </svg>
  );

  const PlusIcon = ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
        clipRule="evenodd"
      />
    </svg>
  );

  const TimesIcon = ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );

  const CheckIcon = ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );

  const ArrowBackIcon = ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );

  const ArrowForwardIcon = ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header and stats */}
        <div className="mb-8 flex flex-col md:flex-row items-center justify-between">
          <div>
            <h2 className="text-4xl font-extrabold text-white tracking-tight">
              Question Management
            </h2>
            <p className="mt-2 text-xl text-gray-400">
              Manage all quiz questions and their details.
            </p>
          </div>
          <div className="flex flex-col items-start p-4 bg-gray-800 rounded-lg shadow-md">
            <p className="text-lg font-semibold text-white">Total Questions:</p>
            <p className="text-2xl font-bold text-indigo-400">
              {totalQuestions}
            </p>
          </div>
        </div>

        {/* Add/Edit Question Form */}
        <div className="mb-10 p-8 rounded-2xl shadow-xl bg-gray-800 border border-gray-700">
          <h3 className="text-2xl font-bold mb-6 text-white">
            {editingQuestion ? "Edit Question" : "Add New Question"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Subject Selection */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Subject
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-gray-700 text-gray-100 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              >
                <option value="">Select a Subject</option>
                {subjects.map((subject) => (
                  <option
                    key={subject._id}
                    value={subject._id}
                    className="bg-gray-700"
                  >
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Question Text */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Question Text
              </label>
              <textarea
                name="questionText"
                value={formData.questionText}
                onChange={handleInputChange}
                required
                rows="3"
                placeholder="Enter the question text"
                className="w-full px-4 py-3 bg-gray-700 text-gray-100 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              />
            </div>

            {/* Options */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Options
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.options.map((option, index) => (
                  <input
                    key={index}
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="w-full px-4 py-3 bg-gray-700 text-gray-100 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                  />
                ))}
              </div>
            </div>

            {/* Correct Answer */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Correct Answer
              </label>
              <select
                name="correctAnswer"
                value={formData.correctAnswer}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-gray-700 text-gray-100 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              >
                <option value="" className="bg-gray-700">
                  Select correct option
                </option>
                {formData.options.map(
                  (option, index) =>
                    option.trim() && (
                      <option
                        key={index}
                        value={option}
                        className="bg-gray-700"
                      >
                        Option {index + 1}: {option}
                      </option>
                    )
                )}
              </select>
            </div>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <div className="flex gap-4 items-center">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200 disabled:bg-indigo-900 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading
                  ? "Saving..."
                  : editingQuestion
                  ? "Update Question"
                  : "Add Question"}
                {!loading &&
                  (editingQuestion ? (
                    <EditIcon className="w-5 h-5 ml-2" />
                  ) : (
                    <PlusIcon className="w-5 h-5 ml-2" />
                  ))}
              </button>
              {editingQuestion && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-6 py-3 bg-gray-600 text-white font-bold rounded-lg shadow-md hover:bg-gray-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  Cancel <TimesIcon className="w-5 h-5 ml-2" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Questions List */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-white flex items-center justify-between">
            All Questions
            <select
              name="subjectFilter"
              value={filterSubject}
              onChange={handelFilterQuestions}
              className="ml-4 px-3 py-2 bg-gray-700 text-gray-100 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            >
              <option value="all" className="bg-gray-700">
                All Questions
              </option>
              {subjects.map((subject) => (
                <option
                  key={subject._id}
                  value={subject._id}
                  className="bg-gray-700"
                >
                  {subject.name}
                </option>
              ))}
            </select>
          </h3>

          {/* Pagination */}
          <div className="mb-6 flex items-center justify-center gap-4 text-gray-400">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-800 text-gray-400 rounded-lg shadow-md hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <ArrowBackIcon className="w-5 h-5" /> <span>Previous</span>
            </button>
            <span className="text-lg">
              Page <span className="text-white font-bold">{currentPage}</span>{" "}
              of <span className="text-white font-bold">{totalPages}</span>
            </span>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-800 text-gray-400 rounded-lg shadow-md hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <span>Next</span> <ArrowForwardIcon className="w-5 h-5" />
            </button>
          </div>

          {questions.length === 0 ? (
            <p className="text-center text-gray-500 text-lg">
              No questions found.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {questions.map((question) => (
                <div
                  key={question._id}
                  className="p-6 rounded-xl shadow-lg bg-gray-800 border border-gray-700 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="mb-2 font-bold text-lg text-white">
                      {question.questionText}
                    </h4>
                    <p className="mb-4 text-gray-400 text-sm">
                      Subject:{" "}
                      <span className="text-indigo-400">
                        {question.subject?.name || "Unknown"}
                      </span>
                    </p>

                    <div className="mb-4">
                      <strong>Options:</strong>
                      <ul className="list-inside list-none space-y-1 mt-2">
                        {question.options.map((option, index) => (
                          <li
                            key={index}
                            className="flex items-center text-gray-300"
                          >
                            {option === question.correctAnswer ? (
                              <CheckIcon className="w-5 h-5 text-green-500 mr-2" />
                            ) : (
                              <span className="w-5 h-5 flex-shrink-0 mr-2"></span>
                            )}
                            {option}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-auto pt-4 border-t border-gray-700">
                    <button
                      onClick={() => handleEdit(question)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <EditIcon className="w-4 h-4" /> <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(question._id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <TrashIcon className="w-4 h-4" /> <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuestionManagement;
