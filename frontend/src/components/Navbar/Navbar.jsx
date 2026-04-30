import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "?";
  };

  return (
    <div className="navbar">
      <h3 className="navbar-title">Dashboard</h3>

      <div className="navbar-right">
        <div className="navbar-user-profile">
          <div className="user-avatar-circle">{getInitial(user?.name)}</div>
          <span className="navbar-user-name">{user?.name}</span>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
