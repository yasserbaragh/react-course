import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { fetchProductById } from "../services/productService";
import { showToast } from "../utils/helpers";
import Loading from "../components/Loading";
import "../styles/ProductDetail.css";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      showToast("Please login to add items to cart", "warning");
      navigate("/login");
      return;
    }

    dispatch(
      addToCart({
        ...product,
        quantity: 1,
      })
    );
    showToast("Product added to cart!", "success");
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="product-detail-error">
        <h2>Product not found</h2>
        <button onClick={() => navigate("/products")}>Back to Products</button>
      </div>
    );
  }

  if (!product) return <Loading />;

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <button onClick={() => navigate("/products")} className="btn-back">
          Back to Products
        </button>

        <div className="product-detail-content">
          <div className="product-detail-image">
            <img src={product.images[0]} alt={product.slug} />
          </div>

          <div className="product-detail-info">
            <h1>{product.slug}</h1>
            <p className="product-detail-category">{product.category.slug}</p>
            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-meta">
              <div className="meta-item">
                <span className="meta-label">Price:</span>
                <span className="meta-value">${product.price.toFixed(2)}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Quantity:</span>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="qty-input-detail"
                />
              </div>
            </div>

            <div className="product-detail-actions">
              {isAuthenticated ? (
                <button onClick={handleAddToCart} className="btn-add-to-cart">
                  Add to Cart
                </button>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="btn-login-to-buy"
                >
                  Login to Buy
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
