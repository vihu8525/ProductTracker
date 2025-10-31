import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          {/* You can replace this text with <img src="your-logo.png" alt="Logo" /> */}
          <div className="logo-placeholder">LOGO</div>
        </div>
        <div className="company-name">Your Company Name</div>
      </div>
    </nav>
  );
};

export default Navbar;
