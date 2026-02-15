import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts, setLoading, setError } from "../redux/slices/productsSlice";
import { fetchProducts } from "../services/productService";
import ProductFilter from "../components/ProductFilter";
import ProductList from "../components/ProductList";
import "../styles/ProductsPage.css";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { filteredItems, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    const getProductsData = async () => {
      try {
        dispatch(setLoading(true));
        const data = await fetchProducts();
        dispatch(setProducts(data));
        dispatch(setError(null));
      } catch (err) {
        dispatch(setError(err.message || "Failed to fetch products"));
        dispatch(setProducts([]));
      } finally {
        dispatch(setLoading(false));
      }
    };

    getProductsData();
  }, [dispatch]);

  return (
    <div className="products-page">
      <div className="products-container">
        <h1>Our Products</h1>
        <div className="products-content">
          <aside className="products-sidebar">
            <ProductFilter />
          </aside>
          <main className="products-main">
            <ProductList
              products={filteredItems}
              loading={loading}
              error={error}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
