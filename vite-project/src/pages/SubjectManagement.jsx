import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SubjectManagement() {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Inline SVG for Plus Icon
  const PlusIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
  );

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get('http://localhost:5000/api/subjects', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log(response.data);
      setSubjects(response.data);
    } catch (error) {
      setError('Failed to fetch subjects');
      console.error('Error fetching subjects:', error);
    }
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!newSubject.trim()) return;

    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.post('http://localhost:5000/api/subjects/postSubject', {
        name: newSubject.trim()
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      setSubjects([...subjects, response.data]);
      setNewSubject('');
    } catch (error) {
      setError('Failed to add subject');
      console.error('Error adding subject:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 bg-gray-900 min-h-screen text-gray-100">
      <div className="max-w-xl mx-auto md:max-w-4xl">
        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">Subject Management</h2>
          <p className="text-base sm:text-xl text-gray-400">Add and view subjects for quizzes.</p>
        </div>

        {/* Add Subject Form */}
        <div className="mb-8 p-6 sm:p-8 rounded-2xl shadow-xl bg-gray-800 border border-gray-700">
          <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">Add New Subject</h3>
          <form onSubmit={handleAddSubject} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Enter subject name"
              className="flex-1 px-4 py-3 bg-gray-700 text-gray-100 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors placeholder-gray-400 text-sm sm:text-base"
            />
            <button
              type="submit"
              disabled={loading || !newSubject.trim()}
              className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200 disabled:bg-indigo-900 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm sm:text-base"
            >
              {loading ? 'Adding...' : 'Add Subject'}
              {!loading && <PlusIcon className="w-5 h-5" />}
            </button>
          </form>
          {error && <p className="text-red-500 text-xs sm:text-sm mt-2">{error}</p>}
        </div>

        {/* Subjects List */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">Available Subjects ({subjects.length})</h3>
          {subjects.length === 0 ? (
            <p className="text-center text-gray-500 text-sm sm:text-base">No subjects found. Add a subject to get started.</p>
          ) : (
            <ul className="space-y-4">
              {subjects.map((subject) => (
                <li
                  key={subject._id}
                  className="p-4 sm:p-6 rounded-xl shadow-lg bg-gray-800 border border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between"
                >
                  <p className="text-base sm:text-lg font-medium text-white mb-2 sm:mb-0">{subject.name}</p>
                  <span className="text-xs sm:text-sm text-gray-400">
                    ID: {subject._id}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default SubjectManagement;
