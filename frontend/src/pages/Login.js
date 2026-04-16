import React, { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !data) {
      alert("User not found ❌");
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));

    if (data.role === "admin") navigate("/admin");
    else if (data.role === "seller") navigate("/seller");
    else navigate("/");
  };

  return (
    <div className="login-bg">

      <div className="login-box">

        <h2>Login</h2>

        {/* USERNAME */}
        <div className="input-box">
          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setEmail(e.target.value)}
          />
          <span>👤</span>
        </div>

        {/* PASSWORD */}
        <div className="input-box">
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <span>🔒</span>
        </div>

        {/* OPTIONS */}
        <div className="login-options">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <p className="forgot">Forgot password?</p>
        </div>

        {/* BUTTON */}
        <button className="login-btn-modern" onClick={handleLogin}>
          Login
        </button>

        {/* REGISTER */}
        <p className="register-text">
          Don’t have an account? <span>Register</span>
        </p>

      </div>
    </div>
  );
}

export default Login;