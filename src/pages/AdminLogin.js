import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("adminToken", data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-icon">🛡️</div>

        <h2>Admin Portal</h2>
        <p className="subtitle">Secure access for authorized personnel</p>

        <form onSubmit={submit}>
          <label>Username</label>
          <input
            type="email"
            placeholder="Enter your username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign In</button>
        </form>

        {error && <div className="admin-error">{error}</div>}

        <p className="admin-footer">
          © 2024 Admin System. All rights reserved.
        </p>

        
      </div>
    </div>
  );
}

export default AdminLogin;
