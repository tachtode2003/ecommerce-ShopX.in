import React, { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../App.css";

function Driver() {
  const [location, setLocation] = useState({
    lat: null,
    lng: null
  });

  const [tracking, setTracking] = useState(false);

  // 🚚 START TRACKING
  const startTracking = () => {
    setTracking(true);

    navigator.geolocation.watchPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setLocation({ lat, lng });

        // 🔥 SAVE TO SUPABASE
        await supabase.from("delivery_location").insert([
          {
            lat: lat,
            lng: lng,
            created_at: new Date()
          }
        ]);
      },
      (err) => {
        alert("Location permission denied ❌");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000
      }
    );
  };

  return (
    <div className="driver-container">
      <h2>🚚 Driver Live Tracking</h2>

      <button className="start-btn" onClick={startTracking}>
        ▶ Start Tracking
      </button>

      {tracking && (
        <div className="driver-map-box">
          <iframe
            title="Driver Location"
            src={`https://maps.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`}
            className="map"
          ></iframe>

          <p>📍 Lat: {location.lat}</p>
          <p>📍 Lng: {location.lng}</p>
        </div>
      )}
    </div>
  );
}

export default Driver;