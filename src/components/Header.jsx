import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Header() {
  const { cartItems } = useCart();

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/shop" className="logo">
          Logo
        </Link>

        <nav className="nav-links">
          <NavLink to="/shop">Shop</NavLink>
          <span>Fabric</span>
          <span>Journal</span>
          <span>About</span>
        </nav>
      </div>

      <div className="header-right">
        <span className="welcome-text">Welcome, Guest</span>

        <Link to="/cart" className="cart-link">
          Cart ({cartItems.length})
        </Link>
      </div>
    </header>
  );
}

export default Header;
