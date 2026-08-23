import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getStoredComplaints, departmentsData, campusLocationsData } from "../data/sampleData";

function AdminAnalytics() {
  const [complaints] = useState(getStoredComplaints());
  const [departments] = useState(departmentsData);
  const [locations] = useState(campusLocationsData);

  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;
  const inProgress = complaints.filter((c) => c.status === "In Progress" || c.status === "Assigned").length;
  const pending = complaints.filter((c) => c.status === "Submitted" || c.status === "Under Review").length;

  return (
    <div className="admin-analytics-page">
      {/* Page Header */}
      <section className="page-header" style={{ borderBottom: "2px solid var(--primary-red)" }}>
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/admin">Admin Dashboard</Link>
              <span>/</span>
              <span>Administrative Analytics</span>
            </div>
            <h1 className="page-title">Campus Grievance Analytics & SLA Compliance</h1>
            <p className="page-subtitle">
              High-level administrative metrics measuring university-wide service level agreements and backlog health.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Link to="/admin" className="btn btn-secondary">
              ← Admin Home
            </Link>
            <Link to="/admin/complaints" className="btn btn-primary">
              Manage Complaints
            </Link>
          </div>
        </div>
      </section>

      <div className="container">
        {/* KPI Summary Cards */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", 
          gap: "1.25rem", 
          marginBottom: "2rem" 
        }}>
          <div className="card" style={{ borderTop: "4px solid #16a34a" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              SLA Compliance Rate
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "#16a34a", marginTop: "0.25rem" }}>
              96.2%
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              Tickets resolved within 48-hr SLA
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid var(--primary-red)" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Avg. Dispatch Speed
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "var(--primary-red)", marginTop: "0.25rem" }}>
              1.8 hrs
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              Submission to technician assignment
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #2563eb" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Student Rating
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "#2563eb", marginTop: "0.25rem" }}>
              4.7 / 5
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              Based on post-resolution feedback
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #f59e0b" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Backlog Aging (&gt;48 hrs)
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "#f59e0b", marginTop: "0.25rem" }}>
              3 Tickets
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              Under review escalation
            </div>
          </div>
        </div>

        {/* 2-Column Analytics Sections */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2rem" }}>
          {/* Department Workload Distribution */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: "1.25rem" }}>
              🏢 Departmental Workload & Resolution Rates
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {departments.map((d) => (
                <div key={d.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", fontWeight: "700", marginBottom: "0.3rem" }}>
                    <span>{d.icon} {d.name}</span>
                    <span style={{ color: "var(--primary-red)" }}>{d.resolutionRate}% ({d.openComplaints} open)</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-fill-red" style={{ width: `${d.resolutionRate}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Location Hotspots Density */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: "1.25rem" }}>
              📍 Campus Area Maintenance Hotspots
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {locations.map((loc) => (
                <div key={loc.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", fontWeight: "700", marginBottom: "0.3rem" }}>
                    <span>{loc.name}</span>
                    <span style={{ color: "#2563eb" }}>{loc.openComplaints} active issues</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-fill-blue" style={{ width: `${Math.min(loc.openComplaints * 7, 100)}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Backlog Lifecycle Breakdown Table */}
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: "1rem" }}>
            ⏱️ Issue Resolution Velocity & Target Turnaround
          </h3>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Issue Category</th>
                  <th>Standard SLA Target</th>
                  <th>Avg Actual Turnaround</th>
                  <th>Current Compliance</th>
                  <th>Administrative Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Electrical Maintenance</strong></td>
                  <td>Within 24 Hours</td>
                  <td style={{ color: "#16a34a", fontWeight: "700" }}>18 Hours</td>
                  <td><span className="badge badge-resolved">98% Compliant</span></td>
                  <td>Normal Staffing</td>
                </tr>
                <tr>
                  <td><strong>Sanitation & Water Supply</strong></td>
                  <td>Within 6 Hours (Emergency)</td>
                  <td style={{ color: "#16a34a", fontWeight: "700" }}>3.5 Hours</td>
                  <td><span className="badge badge-resolved">95% Compliant</span></td>
                  <td>Normal Staffing</td>
                </tr>
                <tr>
                  <td><strong>IT & Wi-Fi Access Points</strong></td>
                  <td>Within 12 Hours</td>
                  <td style={{ color: "#16a34a", fontWeight: "700" }}>8 Hours</td>
                  <td><span className="badge badge-resolved">96% Compliant</span></td>
                  <td>Normal Staffing</td>
                </tr>
                <tr>
                  <td><strong>Civil & Furniture Repairs</strong></td>
                  <td>Within 48 Hours</td>
                  <td style={{ color: "#d97706", fontWeight: "700" }}>44 Hours</td>
                  <td><span className="badge badge-assigned">89% Compliant</span></td>
                  <td>Recommend Vendor Expansion</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;
