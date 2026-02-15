import React from "react";
import { Link } from "react-router-dom";
import "../styles/ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-image">
          <img src={product.images[0]} alt={product.slug} />
        </div>
        <div className="product-content">
          <h3 className="product-title">{product.slug}</h3>
          <p className="product-category">{product.category.slug}</p>
          <p className="product-description">{product.description.slice(0, 50)}...</p>
          <div className="product-footer">
            <span className="product-price">${product.price.toFixed(2)}</span>
            <button className="btn-details">View Details</button>
          </div>
        </div>
      </div>
    </Link>
  );
}
