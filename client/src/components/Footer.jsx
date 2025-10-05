// Footer.jsx
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo & Description */}
        <div className="footer-section">
         
          <p className="footer-text">
            Talrn connects top iOS developers from around the world with leading companies.
            Hire pre-vetted remote developers effortlessly.
          </p>
        </div>

        {/* Information */}
        <div className="footer-section">
          <h3 className="footer-title">Information</h3>
          <ul className="footer-list">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* Talrn */}
        <div className="footer-section">
          <h3 className="footer-title">Talrn</h3>
          <ul className="footer-list">
            <li><a href="#">View iOS Profiles</a></li>
          </ul>
        </div>

        {/* Discover / Vendor */}
        <div className="footer-section">
          <h3 className="footer-title">Discover</h3>
          <ul className="footer-list">
            <li><a href="#">Apply as Vendor</a></li>
            <li><a href="#">Vendor Login</a></li>
            <li><a href="#">Get Verified</a></li>
            <li><a href="#">Remote Jobs</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-section">
          <h3 className="footer-title">Resources</h3>
          <ul className="footer-list">
            <li><a href="#">Hire Developers</a></li>
            <li><a href="#">Industries</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3 className="footer-title">Social</h3>
          <div className="footer-social">
            <a href="#" aria-label="Website">🌐</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📸</a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <span>© 2022 - {new Date().getFullYear()} Talrn - Labor Omnia Vincit ⚡ by CG Advantage</span>
        <span className="footer-bottom-links">
          <a href="#">Terms of Use</a> | <a href="#">Privacy Policy</a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
