import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: About Platform */}
          <div className="footer-brand">
            <h3>
              <span style={{ 
                backgroundColor: "var(--primary-red)", 
                padding: "2px 8px", 
                borderRadius: "4px",
                color: "white"
              }}>
                CF
              </span>
              CAMPUS FIX
            </h3>
            <p style={{ marginBottom: "1rem" }}>
              Smart campus grievance, maintenance, and facility management platform. 
              Empowering students, faculty, and administration to build a cleaner, safer, 
              and smarter university campus.
            </p>
            <div style={{ fontSize: "0.82rem", color: "#64748b" }}>
              📍 University Main Campus, Academic City • Helpline: 1800-CAMPUS-FIX
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home Portal</Link></li>
              <li><Link to="/dashboard">Student Dashboard</Link></li>
              <li><Link to="/report">Report an Issue</Link></li>
              <li><Link to="/track">Track Complaint</Link></li>
              <li><Link to="/explorer">Public Issue Explorer</Link></li>
              <li><Link to="/map">Interactive Campus Map</Link></li>
            </ul>
          </div>

          {/* Col 3: Campus Life */}
          <div className="footer-col">
            <h4>Campus Life</h4>
            <ul className="footer-links">
              <li><Link to="/departments">Department Directory</Link></li>
              <li><Link to="/analytics">Campus Health Analytics</Link></li>
              <li><Link to="/lost-found">Lost & Found Hub</Link></li>
              <li><Link to="/community">Community Polls</Link></li>
              <li><Link to="/announcements">Official Bulletins</Link></li>
              <li><Link to="/improvements">Hall of Improvements</Link></li>
            </ul>
          </div>

          {/* Col 4: Emergency Contacts */}
          <div className="footer-col">
            <h4>Emergency Hotlines</h4>
            <ul className="footer-links">
              <li style={{ color: "#f87171" }}>🚨 Security Control: +91 98765 00100</li>
              <li style={{ color: "#f87171" }}>⚡ Electrical Emergency: +91 98765 00101</li>
              <li style={{ color: "#f87171" }}>🏥 Campus Medical Center: Ext. 404</li>
              <li><Link to="/help">❓ FAQs & Knowledgebase</Link></li>
              <li><Link to="/admin" style={{ color: "#fca5a5" }}>⚙️ Administration Login</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} <strong>Campus Fix</strong>. Built for 2nd Year University Evaluation. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <span>Theme: White & Red Portal</span>
            <span>•</span>
            <span>Status: Live System</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
