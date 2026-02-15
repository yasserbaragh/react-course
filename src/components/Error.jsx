import React from "react";
import "../styles/Error.css";

export default function Error({ message = "Something went wrong" }) {
  return (
    <div className="error-container">
      <div className="error-content">
        <h2>Error</h2>
        <p>{message}</p>
      </div>
    </div>
  );
}
