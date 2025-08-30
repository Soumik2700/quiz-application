import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import QuestionManagement from "./QuestionManagement";
import SubjectManagement from "./SubjectManagement";
import QuizResults from "./QuizResults";
import UserManagement from "./UserManagement";

function AdminDashboard() {
  const location = useLocation();
  const currentPath = location.pathname;

  const getActiveTab = () => {
    if (currentPath.includes("questions")) return "questions";
    if (currentPath.includes("subjects")) return "subjects";
    if (currentPath.includes("quiz-results")) return "quiz-results";
    if (currentPath.includes("users")) return "users";
    return "questions";
  };

  const activeTab = getActiveTab();

  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 shadow-lg p-4 flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide">Admin Dashboard</h1>
        <div className="mt-2 md:mt-0">
          <span className="text-sm">Welcome, Tpi Admin!</span>
          <button className="ml-4 bg-indigo-600 text-white px-4 py-2 rounded">Logout</button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <nav className="bg-gray-800 p-6 shadow-xl w-full md:w-64 flex flex-col">
          <ul className="space-y-4">
            <li>
              <Link
                to="questions"
                className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                  activeTab === "questions"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.228 9c.54 0 1.05.16 1.487.452a2.83 2.83 0 011.085 2.158A2.83 2.83 0 019.715 14.548 2.83 2.83 0 018.228 15c-1.39 0-2.522-1.132-2.522-2.522s1.132-2.522 2.522-2.522z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 21a9 9 0 100-18 9 9 0 000 18z"
                  />
                </svg>
                <span className="font-medium">Questions</span>
              </Link>
            </li>
            <li>
              <Link
                to="subjects"
                className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                  activeTab === "subjects"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.835 5.485 9.387 5 8 5a4 4 0 00-4 4v10a4 4 0 004 4c1.387 0 2.835-.485 4-1.253V6.253zm0 0v13c1.165-.768 2.613-1.253 4-1.253a4 4 0 014 4v-10a4 4 0 01-4-4c-1.387 0-2.835.485-4 1.253z"
                  />
                </svg>
                <span className="font-medium">Subjects</span>
              </Link>
            </li>
            <li>
              <Link
                to="quiz-results"
                className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                  activeTab === "quiz-results"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19V6l-2-2m2 15l-2-2m2 2l-2-2M9 19V6m0 13a2 2 0 012-2h4a2 2 0 012 2v2a2 2 0 01-2 2h-4a2 2 0 01-2-2v-2z"
                  />
                </svg>
                <span className="font-medium">Quiz Results</span>
              </Link>
            </li>
            <li>
              <Link
                to="users"
                className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                  activeTab === "users"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span className="font-medium">Users</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 p-8">
          <Routes>
            <Route path="questions" element={<QuestionManagement />} />
            <Route path="subjects" element={<SubjectManagement />} />
            <Route path="quiz-results" element={<QuizResults />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="/" element={<QuestionManagement />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
