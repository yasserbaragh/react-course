import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProtectedRoute.css";

export default function ProtectedRoute({ isAuthenticated, children }) {
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="protected-route-error">
        <div className="error-content">
          <h2>Access Denied</h2>
          <p>You need to be logged in to access this page.</p>
          <button
            onClick={() => navigate("/login")}
            className="btn-login-redirect"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return children;
}
