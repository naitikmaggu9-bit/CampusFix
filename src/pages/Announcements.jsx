// src/pages/Announcements.jsx
// Official Campus Maintenance Bulletins & Scheduled Outages

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CAMPUS_ANNOUNCEMENTS } from "../data/issueStore";

function Announcements() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? CAMPUS_ANNOUNCEMENTS
    : CAMPUS_ANNOUNCEMENTS.filter((a) => a.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="announcements-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header-box">
          <div>
            <span className="section-pill">Official Notices</span>
            <h1 className="page-title">Campus Maintenance Bulletins</h1>
            <p className="page-subtitle">
              Scheduled facility shutdowns, preventative maintenance notices, and infrastructure upgrade schedules across university campus.
            </p>
          </div>
          <Link to="/report" className="btn btn-outline btn-sm">
            &larr; Report Unscheduled Issue
          </Link>
        </div>

        {/* Category Filters */}
        <div className="announcements-filter-bar">
          {["All", "Electrical", "Water", "IT Network"].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bulletins List */}
        <div className="announcements-full-list">
          {filtered.map((ann) => (
            <article key={ann.id} className="announcement-card-large">
              <div className="ann-card-header">
                <div className="ann-badge-group">
                  <span className="ann-id-tag">{ann.id}</span>
                  <span className="ann-badge-pill">{ann.category}</span>
                  <span className={`urgency-pill urgency-${ann.urgency.toLowerCase()}`}>
                    {ann.urgency} Priority Advisory
                  </span>
                </div>
                <div className="ann-time-block">
                  <span className="ann-date">📅 {ann.date}</span>
                  <span className="ann-hours">⏰ {ann.time}</span>
                </div>
              </div>

              <h2 className="ann-card-title">{ann.title}</h2>
              <p className="ann-card-description">{ann.description}</p>

              <div className="ann-card-footer">
                <span className="ann-issuer">
                  🏢 <strong>Issued by:</strong> {ann.department}
                </span>
                <span className="ann-verified-badge">✓ Official Estate Circular</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Announcements;
