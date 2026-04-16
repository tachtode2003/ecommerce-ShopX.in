import React from "react";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const product = JSON.parse(localStorage.getItem("cart"));

  if (!product) return <h2>No items in cart</h2>;

  return (
    <>
      <Header />

      <div className="cart-page">
        <div className="cart-item">
          {/* ✅ FIXED ALT */}
          <img src={product.image} alt={product.name} />

          <div className="cart-info">
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
          </div>
        </div>

        <button className="pay-btn" onClick={() => navigate("/payment")}>
          Proceed to Payment 💳
        </button>
      </div>
    </>
  );
}

export default Cart;