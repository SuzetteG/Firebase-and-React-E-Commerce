import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";

import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await logout();
      nav("/login");
    } catch (e) {
      console.error(e);
      setLogoutError("Logout failed. Please try again.");
    }
  };

  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #ddd" }}>
      <Link to="/">Home</Link>
      <Link to="/cart">Cart</Link>

      {user ? (
        <>
          <Link to="/orders">Orders</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/admin/products">Manage Products</Link>
          <button onClick={handleLogout}>Logout</button>
          {logoutError && <span style={{ color: "crimson" }}>{logoutError}</span>}
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
