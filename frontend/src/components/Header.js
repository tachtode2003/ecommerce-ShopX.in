import React from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <>
      {/* 🔥 TOP NAV */}
      <div className="header">

        {/* LOGO */}
        <div className="logo" onClick={() => navigate("/")}>
          ShopX<span>.in</span>
        </div>

        {/* LOCATION */}
        <div className="location">
          <p>Delivering to Prvranagar, 413712</p>
          <span>Update location</span>
        </div>

        {/* SEARCH */}
        <div className="search-bar">
          <select>
            <option>All</option>
            <option>Beauty</option>
            <option>Electronics</option>
          </select>

          <input placeholder="Search Amazon.in" />

          <button>🔍</button>
        </div>

        {/* RIGHT */}
        <div className="nav-right">
          <span onClick={() => navigate("/login")}>
            Hello, sign in <br />
          </span>

          <span onClick={() => navigate("/cart")}>
            🛒 Cart
          </span>
        </div>
      </div>

      {/* 🔥 OFFER BAR */}
      <div className="offer-bar">
        Up to 75% off | Curated products | Small Businesses
        <span className="see-more">See more</span>
      </div>
    </>
  );
}

export default Header;