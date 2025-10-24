import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="navbar">
      <div className="logo">Vagarious Solutions</div>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>

          {/* Dropdown Menu */}
          <li className="dropdown">
            <span className="dropdown-title">Services ▾</span>
            <ul className="dropdown-menu">
              <li><Link to="/services/software-development">Software Development</Link></li>
              <li><Link to="/services/staffing">Staffing</Link></li>
            </ul>
          </li>

          <li><Link to="/contact">Contact</Link></li>
          <li>
            <a
              href="https://your-apply-link.com"
              target="_blank"
              rel="noopener noreferrer"
              className="apply-btn"
            >
              Apply Here
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
