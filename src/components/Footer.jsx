import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Section 1: Copyright Information */}
        <div className="footer-info">
          <p>&copy; {new Date().getFullYear()} Mock. All rights reserved.</p>
        </div>

        {/* Section 2: Navigation Links */}
        <nav className="footer-links">
          <a href="/about" className="footer-link">About Us</a>
          <a href="/privacy" className="footer-link">Privacy Policy</a>
          <a href="/contact" className="footer-link">Contact</a>
        </nav>

        {/* Section 3: Credits */}
        <div className="footer-credits">
          <span>Made by <strong>AB</strong> (Hello Mumma 3)</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
