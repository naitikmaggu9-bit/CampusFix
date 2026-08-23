// src/components/Footer.jsx
// Professional University Grievance Portal Footer

import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Brand & Overview */}
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            <span className="footer-brand-badge">UF</span>
            <span className="footer-brand-name">UniFix Portal</span>
          </div>
          <p className="footer-desc">
            Centralized University Grievance Redressal and Campus Facilities Maintenance System. Ensuring rapid issue resolution, transparency, and high-quality campus living.
          </p>
          <div className="footer-estate-tag">
            <span>🏛️ Managed by University Estate & Facility Management</span>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="footer-col">
          <h4 className="footer-title">Portal Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Campus Overview & Home</Link></li>
            <li><Link to="/issues">Browse Complaints & Work Orders</Link></li>
            <li><Link to="/report">Submit a New Grievance</Link></li>
            <li><Link to="/departments">Department Directory & Desk</Link></li>
            <li><Link to="/announcements">Maintenance Bulletins</Link></li>
            <li><Link to="/help">Helpdesk, FAQs & Guidelines</Link></li>
          </ul>
        </div>

        {/* Campus Facilities Coverage */}
        <div className="footer-col">
          <h4 className="footer-title">Campus Coverage Zones</h4>
          <ul className="footer-zones-list">
            <li>🏫 <strong>Academic Blocks:</strong> Blocks A, B, C & Science Annex</li>
            <li>📚 <strong>Libraries:</strong> Central Library & Digital Reading Rooms</li>
            <li>🏢 <strong>Hostel Complexes:</strong> Boys Hostels (1–4), Girls Hostels (1–3)</li>
            <li>🍽️ <strong>Dining:</strong> Student Center Cafeteria & Food Courts</li>
            <li>⚽ <strong>Recreation:</strong> Sports Complex, Gymnasium & Arena</li>
          </ul>
        </div>

        {/* Emergency Hotlines */}
        <div className="footer-col">
          <h4 className="footer-title">Emergency Hotlines (24/7)</h4>
          <ul className="footer-contact-list">
            <li>🚨 <strong>Campus Control Room:</strong> Ext. 100 / 011-23456789</li>
            <li>⚡ <strong>Electrical Emergency:</strong> Ext. 204</li>
            <li>💧 <strong>Water & Sanitation Desk:</strong> Ext. 208</li>
            <li>💻 <strong>IT & Wi-Fi Support Desk:</strong> Ext. 301</li>
            <li>📧 <strong>Official Helpdesk:</strong> unifix@university.edu</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>&copy; {new Date().getFullYear()} UniFix &bull; University Campus Grievance & Maintenance System. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <span>Campus Safety Policy</span>
            <span className="dot-sep">&bull;</span>
            <span>Terms of Service</span>
            <span className="dot-sep">&bull;</span>
            <span>Estate Management Office</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
