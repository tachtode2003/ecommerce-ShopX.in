import React from "react";

function Seller() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "seller") {
    return <h2>Access Denied ❌</h2>;
  }

  return (
    <div>
      <h1>🛍 Seller Panel</h1>
      <p>Upload Products</p>
    </div>
  );
}

export default Seller;