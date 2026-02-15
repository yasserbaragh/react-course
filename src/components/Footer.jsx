import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About Us</h4>
          <p>Your trusted online shopping destination for quality products.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@mystore.com</p>
          <p>Phone: 1-800-ECOMM-STORE</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy;All rights reserved.</p>
      </div>
    </footer>
  );
}
