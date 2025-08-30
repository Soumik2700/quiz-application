import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AdminLogin from "./pages/adminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import QuestionManagement from "./pages/QuestionManagement.jsx";
import SubjectManagement from "./pages/SubjectManagement.jsx";
import QuizResults from "./pages/QuizResults.jsx";
import UserManagement from "./pages/UserManagement.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import StudentRoute from "./components/StudentRoute.jsx";
import Quiz from "./pages/Quiz.jsx";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/student-dashboard",
        element: (
          <StudentRoute>
            <StudentDashboard />
          </StudentRoute>
        ),
      },
      {
        path: "/quiz/:subjectId",
        element: <Quiz />,
      },
      {
        path: "/admin/login",
        element: <AdminLogin isAdmin={true} />,
      },
      {
        path: "/admin-dashboard",
        element: (
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        ),
        children: [
          {
            path: "questions",
            element: (
              <AdminRoute>
                <QuestionManagement />
              </AdminRoute>
            ),
          },
          {
            path: "subjects",
            element: (
              <AdminRoute>
                <SubjectManagement />
              </AdminRoute>
            ),
          },
          {
            path: "quiz-results",
            element: (
              <AdminRoute>
                <QuizResults />
              </AdminRoute>
            ),
          },
          {
            path: "users",
            element: (
              <AdminRoute>
                <UserManagement />
              </AdminRoute>
            ),
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>
);
