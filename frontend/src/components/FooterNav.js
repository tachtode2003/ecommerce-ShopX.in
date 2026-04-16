import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../App.css";

function FooterNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="footer-nav">

      <div
        className={location.pathname === "/" ? "nav-item active" : "nav-item"}
        onClick={() => navigate("/")}
      >
        <span>🏠</span>
        <p>Home</p>
      </div>

      <div
        className={location.pathname === "/categories" ? "nav-item active" : "nav-item"}
        onClick={() => navigate("/categories")}
      >
        <span>📂</span>
        <p>Categories</p>
      </div>

      <div
        className={location.pathname === "/orders" ? "nav-item active" : "nav-item"}
        onClick={() => navigate("/orders")}
      >
        <span>📦</span>
        <p>Orders</p>
      </div>

      <div
        className={location.pathname === "/menu" ? "nav-item active" : "nav-item"}
        onClick={() => navigate("/menu")}
      >
        <span>☰</span>
        <p>Menu</p>
      </div>

      <div
        className={location.pathname === "/login" ? "nav-item active" : "nav-item"}
        onClick={() => navigate("/login")}
      >
        <span>👤</span>
        <p>Account</p>
      </div>

    </div>
  );
}

export default FooterNav;