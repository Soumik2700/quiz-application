import React, { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

function Login() {
  const { setUser } = useOutletContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token and user data
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.student));
        localStorage.setItem("userId", data.student._id);

        // Update the user state immediately
        if (setUser) {
          setUser(data.student);
        }

        // Redirect to student dashboard after login
        navigate("/student-dashboard");
      } else {
        setError(data.message || data.error || "Login failed");
      }
    } catch (error) {
      setError("Network error. Please try again.");
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterRedirect = () => {
    navigate("/register");
  };

  const handleHomeRedirect = () => {
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(20px)",
          padding: "40px",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.2)",
          width: "100%",
          maxWidth: "450px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1
            style={{
              color: "white",
              fontSize: "2.5rem",
              margin: "0 0 10px 0",
              textShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            🎓 Welcome Back
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: "1.1rem",
              margin: 0,
            }}
          >
            Sign in to your QuizMaster account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                color: "white",
                fontSize: "1rem",
                fontWeight: "500",
                marginBottom: "8px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "2px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                fontSize: "1rem",
                outline: "none",
                transition: "border-color 0.3s",
                boxSizing: "border-box",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "rgba(255,255,255,0.5)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(255,255,255,0.2)")
              }
            />
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                color: "white",
                fontSize: "1rem",
                fontWeight: "500",
                marginBottom: "8px",
              }}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "2px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                fontSize: "1rem",
                outline: "none",
                transition: "border-color 0.3s",
                boxSizing: "border-box",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "rgba(255,255,255,0.5)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(255,255,255,0.2)")
              }
            />
          </div>

          {/* Error Message */}
          {error && (
            <div
              style={{
                background: "rgba(231, 76, 60, 0.2)",
                color: "#ff6b6b",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "20px",
                border: "1px solid rgba(231, 76, 60, 0.3)",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              background: loading
                ? "rgba(255,255,255,0.3)"
                : "linear-gradient(45deg, #667eea, #764ba2)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "1.1rem",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              boxShadow: loading ? "none" : "0 4px 15px rgba(0,0,0,0.2)",
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
              }
            }}
            onMouseOut={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
              }
            }}
          >
            {loading ? "🔄 Signing In..." : "🚀 Sign In"}
          </button>
        </form>

        {/* Additional Options */}
        <div
          style={{
            textAlign: "center",
            marginTop: "20px",
          }}
        >
          <button
            style={{
              background: "none",
              color: "rgba(255,255,255,0.8)",
              border: "none",
              fontSize: "0.9rem",
              cursor: "pointer",
              textDecoration: "underline",
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.color = "white")}
            onMouseOut={(e) => (e.target.style.color = "rgba(255,255,255,0.8)")}
          >
            Forgot Password?
          </button>
        </div>

        {/* Navigation Links */}
        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
            paddingTop: "20px",
            borderTop: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.8)", margin: "0 0 15px 0" }}>
            Don't have an account?
          </p>
          <div
            style={{ display: "flex", gap: "15px", justifyContent: "center" }}
          >
            <button
              onClick={handleRegisterRedirect}
              style={{
                background: "linear-gradient(45deg, #ff6b6b, #ee5a24)",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "25px",
                cursor: "pointer",
                fontSize: "0.95rem",
                fontWeight: "bold",
                transition: "all 0.3s",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              }}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-1px)";
                e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
              }}
            >
              Create Account
            </button>
            <button
              onClick={handleHomeRedirect}
              style={{
                background: "transparent",
                color: "rgba(255,255,255,0.8)",
                border: "2px solid rgba(255,255,255,0.3)",
                padding: "10px 20px",
                borderRadius: "25px",
                cursor: "pointer",
                fontSize: "0.95rem",
                transition: "all 0.3s",
              }}
              onMouseOver={(e) => {
                e.target.style.color = "white";
                e.target.style.borderColor = "rgba(255,255,255,0.5)";
                e.target.style.background = "rgba(255,255,255,0.1)";
              }}
              onMouseOut={(e) => {
                e.target.style.color = "rgba(255,255,255,0.8)";
                e.target.style.borderColor = "rgba(255,255,255,0.3)";
                e.target.style.background = "transparent";
              }}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
