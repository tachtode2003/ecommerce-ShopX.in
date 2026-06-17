import React, { useEffect, useState } from "react";
import "../App.css";
import { supabase } from "../supabase";

function Orders() {

  const order = JSON.parse(localStorage.getItem("latestOrder"));
  const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];

  const [orderData, setOrderData] = useState(order);
  const [orders, setOrders] = useState(storedOrders);

  const [status, setStatus] = useState("confirmed");
  const [progress, setProgress] = useState(0);

  // Delivery Boy Location
  const [location, setLocation] = useState({
    lat: 19.0952,
    lng: 74.7496
  });

  // Customer Location
  const [userLocation, setUserLocation] = useState({
    lat: 19.0952,
    lng: 74.7496
  });

  const [showCancel, setShowCancel] = useState(false);
  const [reason, setReason] = useState("");

  useEffect(() => {

    if (!orderData && orders.length === 0) return;

    const timer1 = setTimeout(() => {
      setStatus("shipped");
      setProgress(50);
    }, 4000);

    const timer2 = setTimeout(() => {
      setStatus("delivered");
      setProgress(100);

      const history =
        JSON.parse(localStorage.getItem("orderHistory")) || [];

      if (orderData) {
        history.push({
          ...orderData,
          status: "Delivered"
        });
      }

      localStorage.setItem(
        "orderHistory",
        JSON.stringify(history)
      );

    }, 8000);

    // Get latest delivery location
    const fetchLocation = async () => {
      const { data } = await supabase
        .from("delivery_location")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1);

      if (data && data.length > 0) {
        setLocation(data[0]);
      }
    };

    fetchLocation();

    // Customer Current Location
    if (navigator.geolocation) {
      navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log(error);
        }
      );
    }

    // Realtime Delivery Boy Tracking
    const channel = supabase
      .channel("live-location")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "delivery_location"
        },
        (payload) => {
          setLocation(payload.new);
        }
      )
      .subscribe();

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      supabase.removeChannel(channel);
    };

  }, [orderData, orders]);

  const handleCancel = (index = null) => {

    if (!reason) {
      alert("Please select reason ❌");
      return;
    }

    alert("Order Cancelled ✅");

    const history =
      JSON.parse(localStorage.getItem("orderHistory")) || [];

    if (index !== null) {

      const cancelledOrder = {
        ...orders[index],
        status: "Cancelled",
        cancelReason: reason
      };

      history.push(cancelledOrder);

      localStorage.setItem(
        "orderHistory",
        JSON.stringify(history)
      );

      const updatedOrders = [...orders];

      updatedOrders.splice(index, 1);

      setOrders(updatedOrders);

      localStorage.setItem(
        "orders",
        JSON.stringify(updatedOrders)
      );

      return;
    }

    const cancelledOrder = {
      ...orderData,
      status: "Cancelled",
      cancelReason: reason
    };

    history.push(cancelledOrder);

    localStorage.setItem(
      "orderHistory",
      JSON.stringify(history)
    );

    localStorage.removeItem("latestOrder");

    setOrderData(null);
  };

  if (!orderData && orders.length === 0) {
    return (
      <h2 style={{ textAlign: "center" }}>
        No Orders Found ❌
      </h2>
    );
  }

  const estimatedDate = new Date();
  estimatedDate.setDate(
    estimatedDate.getDate() + 2
  );
    return (
    <div className="orders-container">

      {/* MULTIPLE ORDERS */}
      {orders.map((ord, index) => {
        const product = ord.product || ord.items?.[0];

        return (
          <div className="orders-card" key={index}>

            <h2>📦 Order #{index + 1}</h2>

            {product && (
              <div className="order-product">
                <img src={product.image} alt="" />
                <h3>{product.name}</h3>
                <p>₹ {product.price}</p>
              </div>
            )}

            <div className="order-info">
              <p><b>Total:</b> ₹ {ord.total}</p>
              <p><b>Date:</b> {ord.date}</p>
              <p><b>Location:</b> {ord.location}</p>
              <p><b>Estimated Delivery:</b> {estimatedDate.toDateString()}</p>

              <p><b>Delivery Boy Latitude:</b> {location.lat}</p>
              <p><b>Delivery Boy Longitude:</b> {location.lng}</p>

              <p><b>Your Latitude:</b> {userLocation.lat}</p>
              <p><b>Your Longitude:</b> {userLocation.lng}</p>
            </div>

            <div className="tracking-bar">
              <div
                className="progress"
                style={{ width: `${progress}%` }}
              ></div>

              <div className="steps">
                <span className={status === "confirmed" ? "active" : ""}>
                  ✔ Confirmed
                </span>

                <span className={status === "shipped" ? "active" : ""}>
                  🚚 Shipped
                </span>

                <span className={status === "delivered" ? "active" : ""}>
                  📍 Delivered
                </span>
              </div>

              <div
                className="truck"
                style={{ left: `${progress}%` }}
              >
                🚚
              </div>
            </div>

            <div className="button-group">

              <button
                className="cancel-btn"
                onClick={() => {
                  setReason("Cancelled by user");
                  handleCancel(index);
                }}
              >
                ❌ Cancel Order
              </button>

              {status === "delivered" && (
                <button
                  className="history-btn"
                  onClick={() => (window.location.href = "/history")}
                >
                  📜 View Order History
                </button>
              )}

            </div>

            <iframe
              title="Live Tracking"
              src={`https://maps.google.com/maps?saddr=${userLocation.lat},${userLocation.lng}&daddr=${location.lat},${location.lng}&output=embed`}
              className="map"
            ></iframe>

          </div>
        );
      })}

      {/* SINGLE ORDER */}
      {orderData && (
        <div className="orders-card">

          <h2>📦 Your Order</h2>

          {(orderData.product || orderData.items?.[0]) && (
            <div className="order-product">
              <img
                src={(orderData.product || orderData.items?.[0]).image}
                alt=""
              />
              <h3>
                {(orderData.product || orderData.items?.[0]).name}
              </h3>
              <p>
                ₹ {(orderData.product || orderData.items?.[0]).price}
              </p>
            </div>
          )}

          <div className="order-info">
            <p><b>Total:</b> ₹ {orderData.total}</p>
            <p><b>Date:</b> {orderData.date}</p>
            <p><b>Location:</b> {orderData.location}</p>
            <div className="delivery-status-horizontal">

  <div className={status === "confirmed" ? "step active-status" : "step"}>
    🛒 <br />
    Order Placed
  </div>

  <div
    className={
      status === "shipped" || status === "delivered"
        ? "step active-status"
        : "step"
    }
  >
    📦 <br />
    Order Shipped
  </div>

  <div
    className={status === "delivered" ? "step active-status" : "step"}
  >
    🚚 <br />
    Out For Delivery
  </div>

  <div
    className={status === "delivered" ? "step active-status" : "step"}
  >
    ✅ <br />
    Delivered
  </div>

</div>
          </div>

          <div className="button-group">

            <button
              className="cancel-btn"
              onClick={() => setShowCancel(!showCancel)}
            >
              ❌ Cancel Order
            </button>

            {status === "delivered" && (
              <button
                className="history-btn"
                onClick={() => (window.location.href = "/history")}
              >
                📜 View Order History
              </button>
            )}

          </div>

          {showCancel && (
            <div className="cancel-box">

              <select
                onChange={(e) => setReason(e.target.value)}
              >
                <option value="">
                  -- Select Reason --
                </option>

                <option>Changed mind</option>
                <option>Wrong product</option>
                <option>Late delivery</option>
              </select>

              <textarea
                onChange={(e) => setReason(e.target.value)}
              ></textarea>

              <button
                className="confirm-btn"
                onClick={() => handleCancel()}
              >
                Confirm Cancel
              </button>

            </div>
          )}

          <iframe
            title="Live Tracking"
            src={`https://maps.google.com/maps?saddr=${userLocation.lat},${userLocation.lng}&daddr=${location.lat},${location.lng}&output=embed`}
            className="map"
          ></iframe>

        </div>
      )}

    </div>
  );
}

export default Orders;