import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ Not logged in
  if (!user) {
    return <Navigate to="/login" />;
  }

  // ❌ Wrong role
  if (role && user.role !== role) {
    return <h2 style={{ textAlign: "center" }}>Unauthorized ❌</h2>;
  }

  // ✅ Allowed
  return children;
}

export default ProtectedRoute;