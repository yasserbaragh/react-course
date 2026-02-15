import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import "../styles/Navbar.css";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          MyStore
        </Link>

        <div className="navbar-menu">
          <Link to="/products" className="navbar-link">
            Products
          </Link>

          {isAuthenticated && (
            <>
              <Link to="/cart" className="navbar-link">
                Cart ({items.length})
              </Link>
              {role === "admin" && (
                <Link to="/admin" className="navbar-link">
                  Admin Dashboard
                </Link>
              )}
            </>
          )}

          <div className="navbar-auth">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            ) : (
              <Link to="/login" className="btn-login">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
