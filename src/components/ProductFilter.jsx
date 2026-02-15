import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { filterByCategory, searchProducts } from "../redux/slices/productsSlice";
import "../styles/ProductFilter.css";

export default function ProductFilter() {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const { items, categories } = useSelector((state) => state.products);

  const allCategories = ["All", ...categories];

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.trim()) {
      dispatch(searchProducts(value));
    } else {
      dispatch(filterByCategory("All"));
    }
  };

  const handleCategoryFilter = (category) => {
    dispatch(filterByCategory(category));
    setSearchTerm("");
  };

  return (
    <div className="product-filter">
      <div className="filter-search">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      <div className="filter-categories">
        <h4>Categories</h4>
        <div className="category-buttons">
          {allCategories.map((category) => (
            <button
              key={category.id}
              className="category-btn"
              onClick={() => handleCategoryFilter(category)}
            >
              {category.slug}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

