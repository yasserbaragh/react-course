import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MyStore</h1>
          <p>Discover amazing products at great prices</p>
          <button
            onClick={() => navigate("/products")}
            className="btn-hero"
          >
            Shop Now
          </button>
        </div>
      </section>

      <section className="features">
        <div className="feature-item">
          <h3>Fast Shipping</h3>
          <p>Get your orders delivered quickly and safely</p>
        </div>
        <div className="feature-item">
          <h3>Secure Payment</h3>
          <p>Your payment information is safe with us</p>
        </div>
        <div className="feature-item">
          <h3>Easy Returns</h3>
          <p>Not satisfied? Return within 30 days</p>
        </div>
      </section>
    </div>
  );
}
