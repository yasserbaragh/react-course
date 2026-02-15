import React from "react";
import "../styles/Modal.css";

export default function Modal({ isOpen, title, message, onConfirm, onCancel, confirmText = "Confirm", cancelText = "Cancel", isDangerous = false }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="modal-actions">
          <button onClick={onCancel} className="btn-cancel">
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={isDangerous ? "btn-danger" : "btn-confirm"}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
