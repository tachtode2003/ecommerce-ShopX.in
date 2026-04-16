import React, { useEffect, useState } from "react";
import "../App.css";

function OrderHistory() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orderHistory")) || [];
    setHistory(stored.reverse()); // 🔥 latest first
  }, []);

  if (history.length === 0) {
    return <h2 style={{ textAlign: "center" }}>No Order History 📭</h2>;
  }

  return (
    <div className="history-container">

      <h2 className="history-title">📜 Your Orders</h2>

      {history.map((order, index) => {
        const product = order.product || order.items?.[0];

        return (
          <div className="history-card" key={index}>

            {/* LEFT SIDE */}
            {product && (
              <div className="history-left">
                <img src={product.image} alt="" />
              </div>
            )}

            {/* RIGHT SIDE */}
            <div className="history-right">

              <h3>{product?.name}</h3>
              <p className="price">₹ {product?.price}</p>

              <div className="history-info">
                <p><b>Total:</b> ₹ {order.total}</p>
                <p><b>Date:</b> {order.date}</p>
              </div>

              {/* STATUS */}
              <span className={`status ${order.status}`}>
                {order.status}
              </span>

              {/* CANCEL REASON */}
              {order.cancelReason && (
                <p className="cancel-reason">
                  ❌ {order.cancelReason}
                </p>
              )}

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default OrderHistory;