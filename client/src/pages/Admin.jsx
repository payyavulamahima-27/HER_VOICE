
import React, { useState } from "react";
import AdminLogin, { clearAdminToken } from "../AdminLogin.jsx";
import AdminDashboard from "../AdminDashboard.jsx";

function Admin() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

const handleLogout = () => {
  clearAdminToken();
  setIsAdminLoggedIn(false);
  alert("Logout successful!");
};
  return (
    <section className="section">
      {!isAdminLoggedIn ? (
        <>
          <div className="section-heading">
            <h2>Admin Login</h2>
            <p>Login to manage HER VOICE resources.</p>
          </div>

          <AdminLogin
            onLoginSuccess={() => setIsAdminLoggedIn(true)}
          />
        </>
      ) : (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </section>
  );
}

export default Admin;
