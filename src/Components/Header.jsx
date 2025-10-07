import React from "react";
import { FaUser, FaBox, FaShoppingCart, FaHeart, FaClipboardList } from "react-icons/fa";
function Header() {
  return (
    <div
      className="d-flex align-items-center justify-content-between p-3 bg-light shadow-sm w-100"
      style={{ position: "fixed", top: 0, left: 0, zIndex: 1000 }}
    >
      {/* Left: Logo */}
      <img
        src="https://jaishriganesha.com/assets/logo-fVwPrN-x.svg"
        alt="Logo"
        style={{ height: "40px" }}
      />

      <input
        type="text"
        placeholder="Search..."
        className="form-control mx-3"
        style={{ maxWidth: "400px" }}
      />

  
      <div className="d-flex align-items-center">
        <a href="#orders" className="text-dark me-3 d-flex align-items-center">
          <FaClipboardList className="me-1" /> Orders
        </a>
        <a href="#products" className="text-dark me-3 d-flex align-items-center">
          <FaBox className="me-1" /> Products
        </a>
       
        <a href="#wishlist" className="text-dark me-3 d-flex align-items-center">
          <FaHeart className="me-1" /> Wishlist
        </a>
        <a href="#cart" className="text-dark me-3 d-flex align-items-center">
          <FaShoppingCart className="me-1" /> Cart
        </a>
        <a href="#profile" className="text-dark me-3 d-flex align-items-center">
          <FaUser className="me-1" /> Profile
        </a>
      </div>
    </div>
    
  );
}

export default Header;
