import React from "react";

function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "admin") {
    return <h2>Access Denied ❌</h2>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>👑 Admin Panel</h1>

      <p>Welcome {user.email}</p>

      <h3>Admin Controls:</h3>
      <ul>
        <li>Manage Users</li>
        <li>View All Orders</li>
        <li>Delete Products</li>
      </ul>
    </div>
  );
}

export default Admin;