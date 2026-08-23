// src/pages/Departments.jsx
// Professional University Facilities Department Directory

import React from "react";
import { Link } from "react-router-dom";
import { CAMPUS_DEPARTMENTS } from "../data/issueStore";

function Departments() {
  return (
    <div className="departments-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header-box">
          <div>
            <span className="section-pill">Campus Facility Directory</span>
            <h1 className="page-title">Maintenance & Facilities Departments</h1>
            <p className="page-subtitle">
              Direct contact details, duty supervisors, resolution SLAs, and operational status for all campus service desks.
            </p>
          </div>
          <Link to="/report" className="btn btn-primary">
            + Log a Grievance Ticket
          </Link>
        </div>

        {/* Department Directory Grid */}
        <div className="dept-full-grid">
          {CAMPUS_DEPARTMENTS.map((dept) => (
            <div key={dept.id} className="dept-card-detailed">
              <div className="dept-card-header">
                <div>
                  <h2 className="dept-title">{dept.name}</h2>
                  <span className="dept-officer">Duty Officer: <strong>{dept.head}</strong></span>
                </div>
                <span className={`status-indicator-tag ${dept.status === "Operational" ? "tag-operational" : "tag-busy"}`}>
                  <span className="dot"></span> {dept.status}
                </span>
              </div>

              <div className="dept-details-body">
                <div className="dept-contact-item">
                  <span className="contact-icon">📍</span>
                  <span><strong>Location:</strong> {dept.location}</span>
                </div>
                <div className="dept-contact-item">
                  <span className="contact-icon">📞</span>
                  <span><strong>Desk Hotline:</strong> {dept.phone}</span>
                </div>
                <div className="dept-contact-item">
                  <span className="contact-icon">📧</span>
                  <span><strong>Official Email:</strong> {dept.email}</span>
                </div>
              </div>

              <div className="dept-performance-row">
                <div className="perf-stat">
                  <span className="perf-val text-green">{dept.slaRate}</span>
                  <span className="perf-lbl">SLA Compliance</span>
                </div>
                <div className="perf-stat">
                  <span className="perf-val">{dept.avgHours}</span>
                  <span className="perf-lbl">Avg. Turnaround</span>
                </div>
                <div className="perf-stat">
                  <span className="perf-val">{dept.activeTickets}</span>
                  <span className="perf-lbl">Active Work Orders</span>
                </div>
              </div>

              <div className="dept-card-actions">
                <Link to="/report" className="btn btn-primary btn-sm w-100">
                  Submit Work Order to {dept.name} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Escalation Hotline Box */}
        <div className="escalation-notice-card">
          <div className="escalation-icon">🚨</div>
          <div className="escalation-text">
            <h3>Urgent Hazard or Emergency Escalation</h3>
            <p>
              For sparking electrical cables, burst water mains, gas leaks, or critical security incidents, please immediately bypass online tickets and phone the <strong>Central Campus Control Room (Ext. 100 / 011-23456789)</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Departments;
