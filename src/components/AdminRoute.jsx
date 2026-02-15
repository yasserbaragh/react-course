import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminRoute.css";

export default function AdminRoute({ isAdmin, children }) {
  const navigate = useNavigate();

  if (!isAdmin) {
    return (
      <div className="admin-route-error">
        <div className="error-content">
          <h2>Admin Access Required</h2>
          <p>You don't have permission to access this page.</p>
          <button
            onClick={() => navigate("/products")}
            className="btn-back"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return children;
}
