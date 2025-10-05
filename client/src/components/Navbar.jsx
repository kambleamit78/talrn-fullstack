import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <img
            src="https://talrn.com/assets/img/newlogo.png"
            alt="Talrn Logo"
            className="logo-img"
          />
        </div>

        {/* Desktop Menu */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><a href="#why">Why Talrn?</a></li>
          <li><a href="#industries">Industries</a></li>
          <li><a href="#find">Find iOS Dev</a></li>
          <li><a href="#vendor">Apply as Vendor</a></li>
          <li>
            <Link to="/hire">
              <button className="login-btn">Hire iOS Dev</button>
            </Link>
          </li>
          <li><a href="#vendor">Login</a></li>
        </ul>

        {/* Hamburger Button */}
        <div className="menu-icon" onClick={toggleMenu}>
          <span className={`bar ${isOpen ? "change" : ""}`}></span>
          <span className={`bar ${isOpen ? "change" : ""}`}></span>
          <span className={`bar ${isOpen ? "change" : ""}`}></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
