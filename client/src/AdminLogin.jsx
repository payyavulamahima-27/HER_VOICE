import React, { useState } from "react";

const API_URL = "https://her-voice-phaa.onrender.com/api/users";
let adminToken = null;

export function getAdminToken() {
  return adminToken;
}

export function clearAdminToken() {
  adminToken = null;
}

  function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    clearAdminToken();

    try {
      // Login through backend
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        setError(data.message || "Login failed");
        return;
      }

      // Verify admin permissions
      const adminResponse = await fetch(
        `${API_URL}/admin-check`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const adminData = await adminResponse.json();

      if (!adminResponse.ok || adminData.user?.role !== "admin") {
        setError("Access denied. Admin only!");
        return;
      }

      // Keep the verified token in memory
      adminToken = data.token;
      if (onLoginSuccess) {
        onLoginSuccess();
      }

      setPassword("");

      alert("Admin login successful!");

      // Open dashboard
      window.location.hash = "dashboard";

    } catch (err) {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>HER VOICE - Admin Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p role="alert" style={{ color: "red" }}>
            {error}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;