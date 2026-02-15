import React from "react";
import ProductCard from "./ProductCard";
import Loading from "./Loading";
import Error from "./Error";
import "../styles/ProductList.css";

export default function ProductList({ products, loading, error }) {
  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error message={error} />;
  }

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <h2>No products found</h2>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
