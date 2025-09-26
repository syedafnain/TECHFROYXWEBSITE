import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./styles/Navbar.css";
// import logo from "../assets/images/logo.png"; // replace with your logo path

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Logo + Hamburger */}
      <div className="navbar-left">
        {/* <div className="navbar-logo">
          <img src={logo} alt="Techfyrox Logo" />
        </div> */}
        <button className="hamburger" onClick={toggleMenu}>
          ☰
        </button>
      </div>

      {/* Links */}
      <ul className={`navbar-links ${isOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
        <li><Link to="/portfolio" onClick={closeMenu}>Case Studies</Link></li>
        <li><Link to="/careers" onClick={closeMenu}>Careers</Link></li>
        <li><Link to="/about" onClick={closeMenu}>About Us</Link></li>
      </ul>

      {/* CTA Button */}
      <div className="navbar-cta">
        <Link to="/contact" className="cta-btn" onClick={closeMenu}>
          Get a Quote →
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
