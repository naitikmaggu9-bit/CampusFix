// src/components/DepartmentStatusWidget.jsx
// Live Campus Department Maintenance Status Widget

import React from "react";
import { Link } from "react-router-dom";
import { CAMPUS_DEPARTMENTS } from "../data/issueStore";

function DepartmentStatusWidget() {
  return (
    <div className="dept-status-widget">
      <div className="widget-header-row">
        <div>
          <span className="section-pill">Facilities Status</span>
          <h2 className="section-title">Department Service Desk Status</h2>
          <p className="section-subtitle">Real-time resolution rates and emergency desk contacts</p>
        </div>
        <Link to="/departments" className="btn btn-outline btn-sm">
          View All Departments &rarr;
        </Link>
      </div>

      <div className="dept-cards-grid">
        {CAMPUS_DEPARTMENTS.slice(0, 4).map((dept) => (
          <div key={dept.id} className="dept-summary-card">
            <div className="dept-card-top">
              <h3 className="dept-name">{dept.name}</h3>
              <span className={`status-indicator-tag ${dept.status === "Operational" ? "tag-operational" : "tag-busy"}`}>
                <span className="dot"></span> {dept.status}
              </span>
            </div>

            <p className="dept-loc">📍 {dept.location}</p>

            <div className="dept-metrics-row">
              <div className="metric-box">
                <span className="metric-label">Resolution SLA</span>
                <span className="metric-val text-green">{dept.slaRate}</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Avg. Turnaround</span>
                <span className="metric-val">{dept.avgHours}</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Active Tickets</span>
                <span className="metric-val">{dept.activeTickets}</span>
              </div>
            </div>

            <div className="dept-card-footer">
              <span className="dept-phone">📞 {dept.phone.split("/")[0]}</span>
              <Link to="/report" className="dept-report-link">
                Report Issue &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DepartmentStatusWidget;
