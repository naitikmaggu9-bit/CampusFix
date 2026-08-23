import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { getCurrentUser, getStoredNotifications, setCurrentUser } from "../data/sampleData";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUserState, setCurrentUserState] = useState(getCurrentUser());
  const navigate = useNavigate();

  const notifications = getStoredNotifications();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleLogout = () => {
    localStorage.removeItem("campusfix_user");
    setCurrentUserState(null);
    navigate("/login");
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <div className="brand-icon">CF</div>
          <div className="brand-text">
            <span className="brand-title">CAMPUS FIX</span>
            <span className="brand-tagline">Report • Track • Improve</span>
          </div>
        </Link>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation Links */}
        <nav className={`nav-menu ${mobileMenuOpen ? "mobile-open" : ""}`}>
          {/* Main Navigation */}
          <div className="nav-item">
            <NavLink to="/" className="nav-link" onClick={closeMenu}>
              Home
            </NavLink>
          </div>

          <div className="nav-item">
            <NavLink to="/dashboard" className="nav-link" onClick={closeMenu}>
              Dashboard
            </NavLink>
          </div>

          <div className="nav-item">
            <NavLink to="/analytics" className="nav-link" onClick={closeMenu}>
              Campus Analytics
            </NavLink>
          </div>

          {/* Operations Dropdown */}
          <div className="nav-item">
            <button type="button" className="nav-link">
              Operations ▾
            </button>
            <div className="dropdown-menu">
              <Link to="/report" className="dropdown-item" onClick={closeMenu}>
                📝 Report Issue
              </Link>
              <Link to="/track" className="dropdown-item" onClick={closeMenu}>
                🔍 Track Complaint
              </Link>
              <Link to="/explorer" className="dropdown-item" onClick={closeMenu}>
                🌐 Issue Explorer
              </Link>
              <Link to="/map" className="dropdown-item" onClick={closeMenu}>
                📍 Campus Map
              </Link>
              <Link to="/departments" className="dropdown-item" onClick={closeMenu}>
                🏢 Departments
              </Link>
              <Link to="/lost-found" className="dropdown-item" onClick={closeMenu}>
                🎁 Lost & Found
              </Link>
            </div>
          </div>

          {/* Campus Life Dropdown */}
          <div className="nav-item">
            <button type="button" className="nav-link">
              Campus Life ▾
            </button>
            <div className="dropdown-menu">
              <Link to="/community" className="dropdown-item" onClick={closeMenu}>
                💬 Community & Polls
              </Link>
              <Link to="/announcements" className="dropdown-item" onClick={closeMenu}>
                📢 Announcements
              </Link>
              <Link to="/improvements" className="dropdown-item" onClick={closeMenu}>
                🏆 Hall of Improvements
              </Link>
              <Link to="/help" className="dropdown-item" onClick={closeMenu}>
                ❓ Help & FAQ
              </Link>
            </div>
          </div>

          {/* Admin Switcher */}
          <div className="nav-item">
            <NavLink to="/admin" className="nav-link" style={{ color: "#b91c1c" }} onClick={closeMenu}>
              ⚙️ Admin Portal
            </NavLink>
          </div>
        </nav>

        {/* Right Actions: Notifications, Profile, Login/Logout */}
        <div className="nav-actions">
          {/* Notifications Icon Button */}
          <Link to="/notifications" className="notif-btn" title="View Notifications">
            🔔
            {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
          </Link>

          {/* User Auth Conditional Rendering */}
          {currentUserState ? (
            <div className="nav-item">
              <Link to="/profile" className="user-chip">
                <div className="user-avatar">{currentUserState.avatar || "U"}</div>
                <span className="user-name-small">{currentUserState.name.split(" ")[0]}</span>
              </Link>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          )}

          {currentUserState && (
            <button 
              type="button" 
              className="btn btn-secondary btn-sm" 
              onClick={handleLogout}
              title="Sign Out"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
