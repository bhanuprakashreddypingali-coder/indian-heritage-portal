import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ handleLogout }) {
  const navigate = useNavigate();

  const logout = () => {
    handleLogout();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="logo">Indian Heritage</div>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/creator">Creator</Link>
        <Link to="/guide">Guide</Link>
      </div>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;