// src/components/CampusAlertBanner.jsx
// Professional University Live Operations & Emergency Alert Ticker

import React from "react";
import { Link } from "react-router-dom";

function CampusAlertBanner() {
  return (
    <aside className="campus-alert-bar" aria-label="Campus Facilities Notice">
      <div className="container alert-bar-container">
        <div className="alert-bar-left">
          <span className="live-status-pill">
            <span className="live-indicator-dot"></span>
            Campus Facilities 24/7
          </span>
          <span className="alert-bar-text">
            <strong>Maintenance Status:</strong> All major campus utilities operational &bull; Average resolution turnaround: <strong>4.2 hours</strong>
          </span>
        </div>

        <div className="alert-bar-right">
          <span className="emergency-hotline-text">
            🚨 24/7 Control Room: <strong>Ext. 100 / 011-23456789</strong>
          </span>
          <Link to="/announcements" className="bulletin-quick-link">
            Maintenance Bulletins &rarr;
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default CampusAlertBanner;
