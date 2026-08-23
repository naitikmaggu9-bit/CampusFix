import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { demoUsers, setCurrentUser } from "../data/sampleData";

function Login() {
  const [role, setRole] = useState("student"); // 'student' or 'admin'
  const [email, setEmail] = useState("student@campusfix.com");
  const [password, setPassword] = useState("student123");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleRoleSwitch = (selectedRole) => {
    setRole(selectedRole);
    setErrorMessage("");
    if (selectedRole === "student") {
      setEmail("student@campusfix.com");
      setPassword("student123");
    } else {
      setEmail("admin@campusfix.com");
      setPassword("admin123");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    // Basic validation
    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    if (role === "student") {
      if (email === demoUsers.student.email && password === demoUsers.student.password) {
        setCurrentUser(demoUsers.student);
        setSuccessMessage("Login successful! Redirecting to Dashboard...");
        setTimeout(() => {
          navigate("/dashboard");
          window.location.reload(); // Refresh to update nav state cleanly
        }, 600);
      } else {
        setErrorMessage("Invalid student credentials. Use student@campusfix.com / student123");
      }
    } else {
      if (email === demoUsers.admin.email && password === demoUsers.admin.password) {
        setCurrentUser(demoUsers.admin);
        setSuccessMessage("Admin authenticated! Redirecting to Admin Portal...");
        setTimeout(() => {
          navigate("/admin");
          window.location.reload();
        }, 600);
      } else {
        setErrorMessage("Invalid admin credentials. Use admin@campusfix.com / admin123");
      }
    }
  };

  return (
    <div className="login-page" style={{ padding: "3rem 0" }}>
      <div className="container" style={{ maxWidth: "480px" }}>
        <div className="card" style={{ padding: "2.5rem 2rem", boxShadow: "var(--shadow-lg)" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
            <div className="brand-icon" style={{ margin: "0 auto 1rem", width: "48px", height: "48px", fontSize: "1.4rem" }}>
              CF
            </div>
            <h1 style={{ fontSize: "1.6rem", fontWeight: "800", color: "var(--text-main)" }}>
              Welcome to Campus Fix
            </h1>
            <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
              Select your role and sign in to access portal features
            </p>
          </div>

          {/* Role Switcher Tabs (Conditional Rendering & State) */}
          <div className="tabs-nav" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>
            <button
              type="button"
              className={`tab-btn ${role === "student" ? "active" : ""}`}
              onClick={() => handleRoleSwitch("student")}
            >
              🎓 Student Login
            </button>
            <button
              type="button"
              className={`tab-btn ${role === "admin" ? "active" : ""}`}
              onClick={() => handleRoleSwitch("admin")}
            >
              ⚙️ Administrator
            </button>
          </div>

          {/* Demo Credentials Quick Pill */}
          <div style={{ 
            backgroundColor: "var(--light-red-bg)", 
            border: "1px solid var(--red-border)", 
            borderRadius: "var(--radius-md)", 
            padding: "0.75rem 1rem", 
            marginBottom: "1.5rem",
            fontSize: "0.82rem"
          }}>
            <div style={{ fontWeight: "700", color: "var(--primary-red)", marginBottom: "0.25rem" }}>
              🔑 Quick Demo Credentials ({role === "student" ? "Student" : "Admin"}):
            </div>
            <div style={{ color: "var(--text-main)" }}>
              Email: <code>{role === "student" ? "student@campusfix.com" : "admin@campusfix.com"}</code>
            </div>
            <div style={{ color: "var(--text-main)" }}>
              Password: <code>{role === "student" ? "student123" : "admin123"}</code>
            </div>
          </div>

          {/* Error Message (Conditional Rendering) */}
          {errorMessage && (
            <div style={{ 
              backgroundColor: "#fee2e2", 
              color: "#991b1b", 
              padding: "0.75rem 1rem", 
              borderRadius: "var(--radius-md)", 
              marginBottom: "1.25rem",
              fontSize: "0.85rem",
              fontWeight: "600"
            }}>
              ⚠️ {errorMessage}
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div style={{ 
              backgroundColor: "#dcfce7", 
              color: "#166534", 
              padding: "0.75rem 1rem", 
              borderRadius: "var(--radius-md)", 
              marginBottom: "1.25rem",
              fontSize: "0.85rem",
              fontWeight: "600"
            }}>
              ✅ {successMessage}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Institutional Email Address <span className="required">*</span>
              </label>
              <input
                id="email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@campusfix.com"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password <span className="required">*</span>
              </label>
              <input
                id="password"
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: "1rem" }}>
              Sign In as {role === "student" ? "Student" : "Admin"} →
            </button>
          </form>

          {/* Footer note */}
          <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Need help accessing your student account? <Link to="/help">Contact Campus Helpdesk</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
