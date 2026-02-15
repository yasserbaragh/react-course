import React from "react";
import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/slices/cartSlice";
import "../styles/CartItem.css";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity }));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <div className="cart-item">
      <img src={item.images[0]} alt={item.slug} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.slug}</h4>
        <p className="cart-item-category">{item.category.slug}</p>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-quantity">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="qty-btn"
        >
          −
        </button>
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
          className="qty-input"
          min="1"
        />
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="qty-btn"
        >
          +
        </button>
      </div>
      <div className="cart-item-total">
        <p>${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <button onClick={handleRemove} className="btn-remove">
        Remove
      </button>
    </div>
  );
}
