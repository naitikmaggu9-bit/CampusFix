// src/components/Navbar.jsx
// Professional University Portal Top Navigation

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-container">
        {/* Brand Logo & University Title */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <div className="brand-badge">UF</div>
          <div className="brand-text-group">
            <span className="brand-name">UniFix</span>
            <span className="brand-sub">University Grievance & Maintenance Portal</span>
          </div>
        </Link>

        {/* Live Operational Status Indicator */}
        <div className="nav-status-pill" title="Live University Facility Status">
          <span className="live-status-dot"></span>
          <span className="nav-status-text">Campus Facilities <strong>Online</strong></span>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className="mobile-nav-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation Links */}
        <nav className={`main-nav ${isMobileMenuOpen ? "nav-open" : ""}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? "active-link" : ""}`}
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/issues"
            className={({ isActive }) => `nav-link ${isActive ? "active-link" : ""}`}
            onClick={closeMenu}
          >
            Complaints Feed
          </NavLink>

          <NavLink
            to="/departments"
            className={({ isActive }) => `nav-link ${isActive ? "active-link" : ""}`}
            onClick={closeMenu}
          >
            Departments
          </NavLink>

          <NavLink
            to="/announcements"
            className={({ isActive }) => `nav-link ${isActive ? "active-link" : ""}`}
            onClick={closeMenu}
          >
            Maintenance Bulletins
          </NavLink>

          <NavLink
            to="/help"
            className={({ isActive }) => `nav-link ${isActive ? "active-link" : ""}`}
            onClick={closeMenu}
          >
            Help & FAQ
          </NavLink>

          <Link
            to="/report"
            className="btn btn-primary nav-cta-btn"
            onClick={closeMenu}
          >
            <span>+ Report Grievance</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
