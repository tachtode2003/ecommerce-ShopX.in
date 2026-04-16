import React from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/product/${product.id}`)}>
      <img src={product.image} alt="" />
      <h4>{product.name}</h4>
      <p>₹{product.price}</p>
    </div>
  );
}

export default ProductCard;