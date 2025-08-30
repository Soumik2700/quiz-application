import React, { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios"; // Import Axios

function AdminLogin() {
  const { setUser } = useOutletContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  // Handle form submission for admin login
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form fields
    if (!formData.email || !formData.password) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Use the specific API endpoint for admin login with axios
      const response = await axios.post(
        "http://localhost:5000/api/auth/admin/login",
        formData
      );

      // Axios automatically throws an error for non-2xx status codes.
      // If we reach this point, the login was successful.
      const data = response.data;
      console.log("Admin login successful:", data);
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminUser", JSON.stringify(data.admin));

      // Update the user state immediately
      if (setUser) {
        setUser(data.admin);
      }

      // Redirect to the admin dashboard
      navigate("/admin-dashboard");
    } catch (error) {
      // Handle different types of errors
      if (error.response) {
        // Server responded with a status other than 2xx
        setError(
          error.response.data.message ||
            error.response.data.error ||
            "Admin login failed"
        );
      } else if (error.request) {
        // The request was made but no response was received
        setError("Network error. No response from server.");
      } else {
        // Something else happened
        setError("An unexpected error occurred. Please try again.");
      }
      console.error("Admin login error:", error);
    } finally {
      // Reset loading state
      setLoading(false);
    }
  };

  // Function to redirect to the home page
  const handleHomeRedirect = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-[#1a2a6c] to-[#b21f1f] font-inter">
      <div className="bg-black bg-opacity-20 backdrop-filter backdrop-blur-lg p-10 rounded-2xl border border-white border-opacity-20 w-full max-w-md shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-white text-4xl mb-2 font-bold drop-shadow-md">
            🔐 Admin Portal
          </h1>
          <p className="text-white text-opacity-80 text-lg">
            Sign in to manage the application
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="mb-5">
            <label className="block text-white text-lg font-medium mb-2">
              Admin Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              className="w-full px-4 py-3 rounded-xl border border-white border-opacity-20 bg-white bg-opacity-10 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-opacity-50 transition-colors"
            />
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label className="block text-white text-lg font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 rounded-xl border border-white border-opacity-20 bg-white bg-opacity-10 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-opacity-50 transition-colors"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-900 bg-opacity-20 text-red-300 p-3 rounded-lg mb-5 border border-red-900 text-center">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl text-white font-bold text-xl transition-all duration-300 shadow-lg ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-[#1a2a6c] to-[#b21f1f] hover:scale-105 hover:shadow-2xl"
            }`}
          >
            {loading ? "🔄 Logging In..." : "🔑 Admin Login"}
          </button>
        </form>

        {/* Navigation Link to go back home */}
        <div className="text-center mt-6 pt-6 border-t border-white border-opacity-20">
          <button
            onClick={handleHomeRedirect}
            className="bg-transparent text-white text-opacity-80 border-2 border-white border-opacity-30 px-6 py-2 rounded-full cursor-pointer text-lg transition-all duration-300 hover:text-white hover:border-opacity-50 hover:bg-white hover:bg-opacity-10"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
