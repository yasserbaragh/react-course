import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/slices/cartSlice";
import CartItem from "../components/CartItem";
import { showToast } from "../utils/helpers";
import "../styles/CartPage.css";

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.cart);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) {
      showToast("Your cart is empty", "warning");
      return;
    }
    navigate("/checkout");
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    showToast("Cart cleared", "info");
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <button
              onClick={() => navigate("/products")}
              className="btn-continue-shopping"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-item">
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-item">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="summary-item">
                <span>Tax:</span>
                <span>${(total * 0.1).toFixed(2)}</span>
              </div>
              <div className="summary-total">
                <span>Total:</span>
                <span>${(total + total * 0.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button
                onClick={() => navigate("/products")}
                className="btn-continue"
              >
                Continue Shopping
              </button>
              <button onClick={handleCheckout} className="btn-checkout">
                Proceed to Checkout
              </button>
              <button onClick={handleClearCart} className="btn-clear">
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
