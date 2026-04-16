import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { OrderContext } from "../context/OrderContext";

function Payment() {
  const { orders } = useContext(OrderContext);

  const navigate = useNavigate();

  const [upi, setUpi] = useState("");
  const [showCard, setShowCard] = useState(false);

  // ✅ GET PRODUCT FROM LOCAL STORAGE
  const orderItem = JSON.parse(localStorage.getItem("orderItem"));

  // ✅ FALLBACK IF NO PRODUCT
  const safeProduct = orderItem || orders?.[0];

  // TOTAL (MULTIPLE PRODUCTS)
  const totalAmount =
    orders?.reduce((sum, o) => sum + (o.price || 500), 0);

  // FINAL AMOUNT
  const finalAmount = orderItem?.price || totalAmount || 0;

  // ✅ ENSURE NUMBER VALUE
  const displayAmount = finalAmount || safeProduct?.price || 0;

  // PAYMENT FUNCTION
  const handlePayment = (method) => {

    // ✅ ENSURE PRODUCT EXISTS
    if (!orderItem && orders?.length > 0) {
      localStorage.setItem("orderItem", JSON.stringify(orders[0]));
    }

    // SAVE ORDER
    const orderData = {
      items: orders || [safeProduct],
      product: safeProduct,
      total: displayAmount,
      date: new Date().toLocaleString(),
      status: "Confirmed",
      location: "Pravaranagar, Ahmednagar"
    };

    localStorage.setItem("latestOrder", JSON.stringify(orderData));

    // EXISTING LOGIC
    if (method === "GPay") {
      window.open("https://pay.google.com/", "_blank");
    }

    else if (method === "PhonePe") {
      window.open("https://www.phonepe.com/", "_blank");
    }

    else if (method === "COD") {
      alert("✅ Order placed successfully (Cash on Delivery)");
    }

    else if (method === "Card") {
      alert("💳 Payment Successful via Card");
    }

    else if (method === "UPI") {
      alert("📱 Payment Successful via UPI");
    }

    else if (method === "QR") {
      alert("📷 Payment Successful via QR Code");
    }

    else {
      alert(`✅ Payment Successful via ${method}`);
    }

    // REDIRECT
    setTimeout(() => {
      navigate("/orders");
    }, 1000);
  };

  return (
    <div className="payment-container">
      <div className="payment-box-main">

        <h2>Payments</h2>

        {/* ✅ PRODUCT SUMMARY */}
        {safeProduct && (
          <div className="order-summary">
            <img src={safeProduct.image} alt="" width="80" />
            <div>
              <h4>{safeProduct.name}</h4>
              <p>₹ {safeProduct.price}</p>
            </div>
          </div>
        )}

        {/* TOTAL */}
        <div className="total-box">
          <span>Total Amount</span>
          <span>₹ {displayAmount}</span>
        </div>

        {/* CASHBACK */}
        <div className="cashback-box">
          <h3>5% Cashback</h3>
          <p>Claim now with payment offers</p>
        </div>

        {/* UPI */}
        <div className="payment-section">
          <h3>UPI</h3>

          <input
            placeholder="Enter your UPI ID"
            value={upi}
            onChange={(e) => setUpi(e.target.value)}
          />

          <button className="verify-btn">Verify</button>

          <button
            className="pay-btn upi-btn"
            onClick={() => handlePayment("UPI")}
          >
            Pay ₹ {displayAmount}
          </button>
        </div>

        {/* CARD */}
        <div className="payment-section">
          <h3 onClick={() => setShowCard(!showCard)}>
            💳 Credit / Debit Card
          </h3>

          {showCard && (
            <div className="card-form">
              <input placeholder="Card Number" />
              <input placeholder="Expiry (MM/YY)" />
              <input placeholder="CVV" type="password" />

              <button
                className="pay-btn card-btn"
                onClick={() => handlePayment("Card")}
              >
                Pay ₹ {displayAmount}
              </button>
            </div>
          )}
        </div>

        {/* NET BANKING */}
        <div className="payment-section">
          <h3>🏦 Net Banking</h3>

          <button
            className="gpay-btn"
            onClick={() => handlePayment("GPay")}
          >
            Google Pay
          </button>

          <button
            className="phonepe-btn"
            onClick={() => handlePayment("PhonePe")}
          >
            PhonePe
          </button>
        </div>

        {/* WALLET */}
        <div className="payment-section">
          <h3>💼 Wallets</h3>

          <button
            className="wallet-btn"
            onClick={() => handlePayment("Paytm")}
          >
            Paytm Wallet
          </button>
        </div>

        {/* COD */}
        <div className="payment-section">
          <h3>💰 Cash on Delivery</h3>

          <button
            className="cod-btn"
            onClick={() => handlePayment("COD")}
          >
            Place Order
          </button>

          {/* QR PAYMENT */}
          <div className="payment-section">
            <h3>📷 Scan & Pay (QR Code)</h3>

            <div className="qr-box">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=demo@upi"
                alt="QR Code"
              />

              <p>Scan using any UPI app</p>

              <button
                className="qr-btn"
                onClick={() => handlePayment("QR")}
              >
                I Have Paid
              </button>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Payment;