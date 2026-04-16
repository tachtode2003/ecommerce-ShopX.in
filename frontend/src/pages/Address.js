import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Address() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    addressLine: "",
  });

  // SAVE ADDRESS
  const saveAddress = () => {
    if (!address.name || !address.phone || !address.city) {
      alert("⚠️ Please fill all fields");
      return;
    }

    localStorage.setItem("address", JSON.stringify(address));

    alert("✅ Address Saved Successfully");

    navigate("/payment");
  };

  return (
    <div className="payment-container">
      <div className="payment-box-main">

        <h2>Enter Delivery Address</h2>

        <input
          placeholder="Full Name"
          onChange={(e) =>
            setAddress({ ...address, name: e.target.value })
          }
        />

        <input
          placeholder="Phone"
          onChange={(e) =>
            setAddress({ ...address, phone: e.target.value })
          }
        />

        <input
          placeholder="City"
          onChange={(e) =>
            setAddress({ ...address, city: e.target.value })
          }
        />

        <textarea
          placeholder="Full Address"
          onChange={(e) =>
            setAddress({ ...address, addressLine: e.target.value })
          }
        />

        {/* 🗺️ MAP IN MIDDLE */}
        <div className="map-container">
          <iframe
  title="Google Map Location"
  src="https://maps.google.com/maps?q=Ahmednagar&z=13&output=embed"
></iframe>
        </div>

        <button className="pay-btn" onClick={saveAddress}>
          Save Address ➤
        </button>

      </div>
    </div>
  );
}

export default Address;