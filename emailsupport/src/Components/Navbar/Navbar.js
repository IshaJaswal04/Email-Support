import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Left - Logo */}
      <div className="navbar-left">
        <Link to="/">
          <img src="/images/533.jpg" alt="Email Logo" className="logo" />
        </Link>
      </div>

      {/* Center - Links */}
      <div className="navbar-center">
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>

      {/* Right - Button */}
      <div className="navbar-right">
        <Link to="/contact" className="cta-btn-link">
          <button className="cta-btn">Get Started</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
