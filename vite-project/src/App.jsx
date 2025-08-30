import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, Link } from "react-router-dom";
// The following line has been removed as the CSS file is not present in this environment.
// import "./App.css";
import Quiz from "./pages/Quiz.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Load user from localStorage if logged in
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    const adminToken = localStorage.getItem("adminToken");
    const adminUser = localStorage.getItem("adminUser");

    if (token && userData) {
      setUser(JSON.parse(userData));
    } else if (adminToken && adminUser) {
      setUser(JSON.parse(adminUser));
    }
  }, []);

  const handelAdminLogin = () => {
    navigate("/admin/login");
    console.log("Navigate to admin login");
  };
  const handleLogin = () => {
    // Navigate to login page
    navigate("/login");
    console.log("Navigate to login");
  };

  const handleRegister = () => {
    // Navigate to register page
    navigate("/register");
    console.log("Navigate to register");
  };

  return (
    <div className="min-h-screen min-w-full bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white font-sans flex flex-col">
      {/* Header with improved styling */}
      <header className="flex justify-between items-center p-4 md:p-6 text-white sticky top-0 bg-gray-900 shadow-lg z-10">
        <Link
          to={"/"}
          className="focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-md"
        >
          <h1 className="text-xl md:text-3xl font-extrabold tracking-tight transform hover:scale-105 transition-transform duration-300">
            <span className="text-indigo-400">🎓</span> QuizMaster
          </h1>
        </Link>
        {/* Hamburger menu for small screens */}
        <button
          className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            ></path>
          </svg>
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-3 items-center">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm md:text-base font-medium text-gray-300">
                Welcome, {user.username || user.name}!
              </span>
              {/* Dashboard Redirect Button */}
              {window.location.pathname !== "/student-dashboard" &&
                window.location.pathname !== "/admin-dashboard" && (
                  <button
                    onClick={() => {
                      const token =
                        localStorage.getItem("token") ||
                        localStorage.getItem("adminToken");
                      if (token) {
                        if (
                          user?.username == "Tpi Admin" ||
                          user?.name == "Tpi Admin"
                        ) {
                          navigate("/admin-dashboard");
                        } else {
                          navigate("/student-dashboard");
                        }
                      }
                    }}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-sm font-semibold hover:bg-blue-700 transition-colors duration-300"
                  >
                    Dashboard
                  </button>
                )}
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  localStorage.removeItem("adminToken");
                  localStorage.removeItem("adminUser");
                  setUser(null);
                  navigate("/");
                }}
                className="px-4 py-2 rounded-lg bg-gray-700 text-sm font-semibold hover:bg-red-600 hover:text-white transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2 sm:gap-4 flex-wrap justify-end">
              <button
                onClick={handelAdminLogin}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-sm font-semibold hover:bg-indigo-700 transition-colors duration-300 shadow-md"
              >
                Admin
              </button>
              <button
                onClick={handleLogin}
                className="px-4 py-2 rounded-lg bg-gray-700 text-sm font-semibold hover:bg-gray-600 transition-colors duration-300 shadow-md"
              >
                Login
              </button>
              <button
                onClick={handleRegister}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-sm font-semibold hover:bg-emerald-700 transition-colors duration-300 shadow-md"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile menu (conditionally rendered) */}
      {isMenuOpen && (
        <div className="md:hidden flex flex-col items-end p-4 bg-gray-900 border-t border-gray-800 transition-all duration-300">
          {user ? (
            <div className="flex flex-col items-end gap-4 w-full">
              <span className="text-base font-medium text-gray-300">
                Welcome, {user.username || user.name}!
              </span>
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  localStorage.removeItem("adminToken");
                  localStorage.removeItem("adminUser");
                  setUser(null);
                  navigate("/");
                  setIsMenuOpen(false);
                }}
                className="w-full text-right px-4 py-2 rounded-lg bg-gray-700 text-sm font-semibold hover:bg-red-600 hover:text-white transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-end gap-2 w-full">
              <button
                onClick={() => {
                  handelAdminLogin();
                  setIsMenuOpen(false);
                }}
                className="w-full text-right px-4 py-2 rounded-lg bg-indigo-600 text-sm font-semibold hover:bg-indigo-700 transition-colors duration-300 shadow-md"
              >
                Admin
              </button>
              <button
                onClick={() => {
                  handleLogin();
                  setIsMenuOpen(false);
                }}
                className="w-full text-right px-4 py-2 rounded-lg bg-gray-700 text-sm font-semibold hover:bg-gray-600 transition-colors duration-300 shadow-md"
              >
                Login
              </button>
              <button
                onClick={() => {
                  handleRegister();
                  setIsMenuOpen(false);
                }}
                className="w-full text-right px-4 py-2 rounded-lg bg-emerald-600 text-sm font-semibold hover:bg-emerald-700 transition-colors duration-300 shadow-md"
              >
                Register
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-transparent">
        <Outlet context={{ user, setUser }} />
      </main>

      {/* Footer */}
      <footer className="text-center text-gray-400 p-4 border-t border-gray-700 bg-gray-800">
        <p className="font-medium text-lg">🎓 QuizMaster</p>
        <p className="text-sm mt-1">
          &copy; {new Date().getFullYear()} QuizMaster. Test your knowledge,
          track your progress.
        </p>
      </footer>
    </div>
  );
}

export default App;
