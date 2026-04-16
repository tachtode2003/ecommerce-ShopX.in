import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

import Admin from "./pages/Admin";
import Seller from "./pages/Seller";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Orders from "./pages/Orders";
import Categories from "./pages/Categories";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Address from "./pages/Address";
import Payment from "./pages/Payment";
import ProductDetails from "./pages/ProductDetails";
import OrderHistory from "./pages/OrderHistory";

function App() {
  return (
    <Router>
      <Routes>

        {/* 🏠 PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/history" element={<OrderHistory />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* 🛒 USER ROUTES */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/address" element={<Address />} />
        <Route path="/orders" element={<Orders />} />

        {/* 🔐 PROTECTED ROUTES */}

        {/* ADMIN ONLY */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* SELLER ONLY */}
        <Route
          path="/seller"
          element={
            <ProtectedRoute role="seller">
              <Seller />
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;