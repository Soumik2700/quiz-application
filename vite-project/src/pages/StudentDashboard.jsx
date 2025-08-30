import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function StudentDashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [loadingSubjects, setLoadingSubjects] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Load student data from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      setStudent(JSON.parse(userData));
    }

    // Fetch subjects from backend
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      setLoadingSubjects(true);
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/api/subjects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSubjects(response.data);
    } catch {
      setError("Failed to load subjects.");
    } finally {
      setLoadingSubjects(false);
    }
  };

  const handleSubjectSelect = (subjectId) => {
    navigate(`/quiz/${subjectId}`);
  };

  if (!student) {
    return <div>Please login to access the student dashboard.</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-4">
        Welcome, {student.username || student.name}!
      </h1>
      <p className="mb-6">Select a subject to start the quiz:</p>

      {loadingSubjects ? (
        <p>Loading subjects...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : subjects.length === 0 ? (
        <p>No subjects available.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subjects.map((subject) => (
            <li
              key={subject._id}
              className="cursor-pointer p-4 bg-gray-800 rounded-lg hover:bg-indigo-600 transition-colors"
              onClick={() => handleSubjectSelect(subject._id)}
            >
              <h2 className="text-xl font-semibold">{subject.name}</h2>
              <p className="text-sm text-gray-400">ID: {subject._id}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentDashboard;
