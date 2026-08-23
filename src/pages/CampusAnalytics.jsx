import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  getStoredComplaints, 
  departmentsData, 
  categories, 
  locationsList 
} from "../data/sampleData";

function CampusAnalytics() {
  const [complaints] = useState(getStoredComplaints());
  const [departments] = useState(departmentsData);

  const totalComplaints = complaints.length;

  // 1. Calculate counts by Status using pure JavaScript
  const submittedCount = complaints.filter((c) => c.status === "Submitted").length;
  const reviewCount = complaints.filter((c) => c.status === "Under Review").length;
  const assignedCount = complaints.filter((c) => c.status === "Assigned").length;
  const progressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;

  const resolutionRateCalc = totalComplaints > 0 
    ? Math.round((resolvedCount / totalComplaints) * 100) 
    : 0;

  // 2. Calculate distribution by Category
  const categoryStats = categories.map((cat) => {
    const count = complaints.filter((c) => c.category === cat).length;
    const percentage = totalComplaints > 0 ? Math.round((count / totalComplaints) * 100) : 0;
    return { name: cat, count, percentage };
  }).filter((item) => item.count > 0).sort((a, b) => b.count - a.count);

  // 3. Calculate distribution by Location
  const locationStats = locationsList.map((loc) => {
    const count = complaints.filter((c) => c.location === loc).length;
    const percentage = totalComplaints > 0 ? Math.round((count / totalComplaints) * 100) : 0;
    return { name: loc, count, percentage };
  }).filter((item) => item.count > 0).sort((a, b) => b.count - a.count);

  // 4. Monthly Trend Data (Simulated/Calculated)
  const monthlyData = [
    { month: "April 2026", reported: 180, resolved: 172, rate: "95%" },
    { month: "May 2026", reported: 210, resolved: 198, rate: "94%" },
    { month: "June 2026", reported: 140, resolved: 135, rate: "96%" },
    { month: "July 2026", reported: 320, resolved: 290, rate: "90%" },
    { month: "August 2026 (Live)", reported: totalComplaints, resolved: resolvedCount, rate: `${resolutionRateCalc}%` }
  ];

  return (
    <div className="analytics-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Campus Analytics</span>
            </div>
            <h1 className="page-title">Campus Maintenance Analytics & KPIs</h1>
            <p className="page-subtitle">
              Transparent operational data, department efficiency benchmarks, and issue resolution metrics.
            </p>
          </div>

          <Link to="/explorer" className="btn btn-secondary">
            🌐 Browse Live Issues
          </Link>
        </div>
      </section>

      <div className="container">
        {/* Top KPI Cards (Mapped or structured) */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", 
          gap: "1.25rem", 
          marginBottom: "2rem" 
        }}>
          <div className="card" style={{ borderTop: "4px solid var(--primary-red)" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Total Grievances
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "var(--primary-red)", marginTop: "0.25rem" }}>
              {totalComplaints}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
              Registered on portal
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #16a34a" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Resolved Rate
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "#16a34a", marginTop: "0.25rem" }}>
              {resolutionRateCalc}%
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
              {resolvedCount} fixed successfully
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #2563eb" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Average Response
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "#2563eb", marginTop: "0.25rem" }}>
              2.8h
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
              Dispatch turnaround time
            </div>
          </div>

          <div className="card" style={{ borderTop: "4px solid #f59e0b" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
              Active Backlog
            </span>
            <div style={{ fontSize: "2.2rem", fontWeight: "900", color: "#f59e0b", marginTop: "0.25rem" }}>
              {totalComplaints - resolvedCount}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
              In review or in progress
            </div>
          </div>
        </div>

        {/* Status Distribution Bar */}
        <div className="card" style={{ marginBottom: "2rem" }}>
          <h3 className="card-title" style={{ marginBottom: "1rem" }}>
            📊 Overall Complaint Status Breakdown
          </h3>

          {/* Segmented Progress Bar */}
          <div style={{ 
            display: "flex", 
            height: "16px", 
            borderRadius: "var(--radius-full)", 
            overflow: "hidden", 
            marginBottom: "1rem",
            backgroundColor: "var(--bg-card-alt)"
          }}>
            <div style={{ width: `${(submittedCount / totalComplaints) * 100}%`, backgroundColor: "#6366f1" }} title={`Submitted: ${submittedCount}`}></div>
            <div style={{ width: `${(reviewCount / totalComplaints) * 100}%`, backgroundColor: "#f59e0b" }} title={`Under Review: ${reviewCount}`}></div>
            <div style={{ width: `${(assignedCount / totalComplaints) * 100}%`, backgroundColor: "#0284c7" }} title={`Assigned: ${assignedCount}`}></div>
            <div style={{ width: `${(progressCount / totalComplaints) * 100}%`, backgroundColor: "#ea580c" }} title={`In Progress: ${progressCount}`}></div>
            <div style={{ width: `${(resolvedCount / totalComplaints) * 100}%`, backgroundColor: "#16a34a" }} title={`Resolved: ${resolvedCount}`}></div>
          </div>

          {/* Legend Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "0.75rem", fontSize: "0.82rem" }}>
            <div><span style={{ color: "#6366f1" }}>●</span> Submitted: <strong>{submittedCount}</strong></div>
            <div><span style={{ color: "#f59e0b" }}>●</span> Under Review: <strong>{reviewCount}</strong></div>
            <div><span style={{ color: "#0284c7" }}>●</span> Assigned: <strong>{assignedCount}</strong></div>
            <div><span style={{ color: "#ea580c" }}>●</span> In Progress: <strong>{progressCount}</strong></div>
            <div><span style={{ color: "#16a34a" }}>●</span> Resolved: <strong>{resolvedCount}</strong></div>
          </div>
        </div>

        {/* 2-Column Section: Category Chart & Location Chart (Pure CSS Bars) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2.5rem" }}>
          {/* Category Bar Chart */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: "1.25rem" }}>
              ⚡ Complaints by Category
            </h3>
            {categoryStats.map((item) => (
              <div key={item.name} className="chart-bar-row">
                <div className="chart-bar-meta">
                  <span>{item.name}</span>
                  <span>{item.count} issues ({item.percentage}%)</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-fill-red" style={{ width: `${Math.max(item.percentage, 8)}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Location Bar Chart */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: "1.25rem" }}>
              📍 Complaints by Campus Location
            </h3>
            {locationStats.map((item) => (
              <div key={item.name} className="chart-bar-row">
                <div className="chart-bar-meta">
                  <span>{item.name}</span>
                  <span>{item.count} issues ({item.percentage}%)</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-fill-blue" style={{ width: `${Math.max(item.percentage, 8)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Performance Leaderboard Table */}
        <div className="card" style={{ marginBottom: "2rem" }}>
          <h3 className="card-title" style={{ marginBottom: "1rem" }}>
            🏢 Department Efficiency & Performance Leaderboard
          </h3>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Department Name</th>
                  <th>Open Issues</th>
                  <th>Resolved Total</th>
                  <th>Resolution Rate</th>
                  <th>Avg Response Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dept) => (
                  <tr key={dept.id}>
                    <td style={{ fontWeight: "700" }}>
                      <span style={{ marginRight: "0.5rem" }}>{dept.icon}</span>
                      {dept.name}
                    </td>
                    <td style={{ color: "var(--primary-red)", fontWeight: "700" }}>
                      {dept.openComplaints}
                    </td>
                    <td style={{ color: "#16a34a", fontWeight: "700" }}>
                      {dept.resolvedComplaints}
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <div style={{ width: "80px" }} className="progress-bar-container">
                          <div className="progress-fill-green" style={{ width: `${dept.resolutionRate}%` }}></div>
                        </div>
                        <span style={{ fontWeight: "700", fontSize: "0.82rem" }}>{dept.resolutionRate}%</span>
                      </div>
                    </td>
                    <td style={{ fontWeight: "600" }}>{dept.avgResponseTime}</td>
                    <td>
                      <span className="badge badge-resolved">Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Complaint Trend Table */}
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: "1rem" }}>
            📅 Monthly Campus Issue Resolution Trend
          </h3>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Academic Period</th>
                  <th>Complaints Lodged</th>
                  <th>Complaints Resolved</th>
                  <th>Efficiency Rate</th>
                  <th>Performance Grade</th>
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((m, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: "700" }}>{m.month}</td>
                    <td>{m.reported} issues</td>
                    <td style={{ color: "#16a34a", fontWeight: "700" }}>{m.resolved} fixed</td>
                    <td>
                      <span className="badge badge-resolved">{m.rate}</span>
                    </td>
                    <td style={{ fontWeight: "700", color: "var(--primary-red)" }}>Grade A+</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CampusAnalytics;
