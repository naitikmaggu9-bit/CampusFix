import React, { useState } from "react";
import { Link } from "react-router-dom";
import { departmentsData } from "../data/sampleData";

function AdminPerformance() {
  const [departments] = useState(departmentsData);

  return (
    <div className="admin-performance-page">
      {/* Page Header */}
      <section className="page-header" style={{ borderBottom: "2px solid var(--primary-red)" }}>
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/admin">Admin Dashboard</Link>
              <span>/</span>
              <span>Performance Center</span>
            </div>
            <h1 className="page-title">Department Performance & Scorecards</h1>
            <p className="page-subtitle">
              Comprehensive institutional evaluation of maintenance teams, turnaround times, and student satisfaction.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Link to="/admin" className="btn btn-secondary">
              ← Admin Home
            </Link>
            <Link to="/admin/complaints" className="btn btn-primary">
              Assign Workorders
            </Link>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Performance Overview Banner */}
        <div style={{ 
          backgroundColor: "var(--bg-card)", 
          border: "1px solid var(--border-color)", 
          borderRadius: "var(--radius-lg)", 
          padding: "1.5rem 2rem", 
          marginBottom: "2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.5rem",
          textAlign: "center",
          boxShadow: "var(--shadow-sm)"
        }}>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "#16a34a" }}>Grade A+</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Overall University Rating</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "var(--primary-red)" }}>2.8 hrs</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Campus Mean Dispatch Time</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "#2563eb" }}>93.4%</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Mean Resolution Rate</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "var(--text-main)" }}>4.7 / 5</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Student Satisfaction</div>
          </div>
        </div>

        {/* Department Scorecards Grid (Mapped using .map()) */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.75rem" }}>
          {departments.map((dept, index) => {
            // Assign dynamic performance badge
            let grade = "Grade A";
            let badgeStyle = "badge-resolved";
            if (dept.resolutionRate >= 95) {
              grade = "Grade A+ (Exemplary)";
            } else if (dept.resolutionRate < 90) {
              grade = "Grade B+ (Satisfactory)";
              badgeStyle = "badge-review";
            }

            return (
              <div key={dept.id} className="card" style={{ display: "flex", flexDirection: "column" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span style={{ fontSize: "2rem" }}>{dept.icon}</span>
                    <div>
                      <h3 style={{ fontSize: "1.15rem", fontWeight: "800" }}>{dept.name}</h3>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                        Officer in Charge: {dept.head}
                      </span>
                    </div>
                  </div>
                  <span className={`badge ${badgeStyle}`}>
                    {grade}
                  </span>
                </div>

                {/* Description */}
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                  {dept.description}
                </p>

                {/* Progress Bar for Resolution Rate */}
                <div style={{ marginBottom: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", fontWeight: "700", marginBottom: "0.25rem" }}>
                    <span>Resolution Efficiency</span>
                    <span style={{ color: "var(--primary-red)" }}>{dept.resolutionRate}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-fill-red" style={{ width: `${dept.resolutionRate}%` }}></div>
                  </div>
                </div>

                {/* Detailed 4-Metric Grid */}
                <div style={{ 
                  display: "grid", 
                  gridTemplateColumns: "1fr 1fr", 
                  gap: "0.75rem", 
                  backgroundColor: "var(--bg-card-alt)",
                  padding: "0.85rem",
                  borderRadius: "var(--radius-md)",
                  marginBottom: "1rem",
                  fontSize: "0.85rem"
                }}>
                  <div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>⚡ Dispatch Speed</div>
                    <strong>{dept.avgResponseTime}</strong>
                  </div>

                  <div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>✅ Resolved Count</div>
                    <strong style={{ color: "#16a34a" }}>{dept.resolvedComplaints} tickets</strong>
                  </div>

                  <div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>⏳ Open Backlog</div>
                    <strong style={{ color: "var(--primary-red)" }}>{dept.openComplaints} tickets</strong>
                  </div>

                  <div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>👥 Active Crew</div>
                    <strong>{dept.staffCount} Technicians</strong>
                  </div>
                </div>

                {/* Footer Action */}
                <div style={{ marginTop: "auto", borderTop: "1px solid var(--border-color)", paddingTop: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.82rem" }}>
                  <span style={{ color: "var(--text-muted)" }}>
                    Direct Hotline: <strong>{dept.phone}</strong>
                  </span>
                  <Link to="/admin/complaints" className="btn btn-secondary btn-sm">
                    View Queue →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AdminPerformance;
