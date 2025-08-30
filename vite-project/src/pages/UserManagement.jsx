import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UserManagement() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [studentToDeleteId, setStudentToDeleteId] = useState(null);
  const adminToken = localStorage.getItem('adminToken');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/auth/admin/users`, {
        headers: {
          Authorization: `Bearer ${adminToken}`
        }
      });
      setStudents(response.data.students);
      setError('');
    } catch (error) {
      setError('Failed to fetch students');
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const openConfirmModal = (studentId) => {
    setStudentToDeleteId(studentId);
    setShowConfirmModal(true);
  };

  const closeConfirmModal = () => {
    setShowConfirmModal(false);
    setStudentToDeleteId(null);
  };

  const handleDeleteStudent = async () => {
    if (!studentToDeleteId) return;

    setLoading(true);
    closeConfirmModal(); // Close the modal before making the API call

    try {
      await axios.delete(`http://localhost:5000/api/auth/admin/users/${studentToDeleteId}`, {
        headers: {
          Authorization: `Bearer ${adminToken}`
        }
      });
      // Refresh the list after successful deletion
      fetchStudents();
    } catch (error) {
      setError('Failed to delete student');
      console.error('Error deleting student:', error);
    } finally {
      setLoading(false);
    }
  };
  
  // Inline SVG for the trash icon to avoid external dependencies
  const TrashIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 112 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-gray-100 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-extrabold text-white tracking-tight">User Management</h2>
          <p className="mt-2 text-lg text-gray-400">View and manage all student accounts.</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 mb-6 bg-red-800 text-red-200 border border-red-700 rounded-lg shadow-md">
            {error}
          </div>
        )}

        {/* Students List */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-white">Student Accounts</h3>
          
          {loading ? (
            <div className="flex justify-center items-center h-40">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-4 border-indigo-500 border-opacity-25 border-t-indigo-500"></div>
            </div>
          ) : students.length === 0 ? (
            <div className="text-center p-10 bg-gray-800 rounded-lg shadow-md border border-gray-700">
              <p className="text-gray-500 text-lg">No students found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {students.map((student) => (
                <div key={student._id} className="p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700 flex items-center justify-between transition-transform duration-200 hover:scale-[1.01]">
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-white">{student.name}</p>
                    <p className="text-gray-400 text-sm">{student.email}</p>
                  </div>
                  <button
                    onClick={() => openConfirmModal(student._id)}
                    className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <TrashIcon className="w-4 h-4" />
                    <span>Delete User</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Custom Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-75 backdrop-blur-sm">
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl max-w-sm w-full border border-gray-700">
              <h4 className="text-xl font-bold mb-4 text-white">Confirm Deletion</h4>
              <p className="text-gray-300 mb-6">Are you sure you want to delete this student? This action cannot be undone.</p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={closeConfirmModal}
                  className="px-4 py-2 text-gray-400 font-semibold rounded-lg hover:text-white hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteStudent}
                  className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserManagement;
