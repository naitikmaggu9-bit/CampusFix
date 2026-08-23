import React from "react";

// DepartmentCard Component - Demonstrates props and array .map usage in parent
function DepartmentCard({ department }) {
  return (
    <div className="card" style={{ display: "flex", flexDirection: "column" }}>
      <div className="card-header" style={{ marginBottom: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontSize: "2rem" }}>{department.icon}</span>
          <div>
            <h3 className="card-title" style={{ fontSize: "1.1rem" }}>{department.name}</h3>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "600" }}>
              Code: {department.code} • {department.staffCount} Staff Members
            </span>
          </div>
        </div>
        <span className="badge badge-resolved">
          ● {department.status}
        </span>
      </div>

      <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
        {department.description}
      </p>

      {/* Resolution Rate Progress */}
      <div style={{ marginBottom: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", fontWeight: "700" }}>
          <span>Resolution Rate</span>
          <span style={{ color: "var(--primary-red)" }}>{department.resolutionRate}%</span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-fill-red" 
            style={{ width: `${department.resolutionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(3, 1fr)", 
        gap: "0.5rem", 
        textAlign: "center",
        backgroundColor: "var(--bg-card-alt)",
        padding: "0.75rem",
        borderRadius: "var(--radius-md)",
        marginBottom: "1rem"
      }}>
        <div>
          <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "var(--primary-red)" }}>
            {department.openComplaints}
          </div>
          <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Open Issues</div>
        </div>
        <div>
          <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "#16a34a" }}>
            {department.resolvedComplaints}
          </div>
          <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Resolved</div>
        </div>
        <div>
          <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "var(--text-main)" }}>
            {department.avgResponseTime}
          </div>
          <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Avg. Response</div>
        </div>
      </div>

      {/* Contact info footer */}
      <div style={{ marginTop: "auto", fontSize: "0.8rem", color: "var(--text-muted)", borderTop: "1px solid var(--border-color)", paddingTop: "0.75rem" }}>
        <div><strong>Lead:</strong> {department.head}</div>
        <div><strong>Email:</strong> {department.email}</div>
      </div>
    </div>
  );
}

export default DepartmentCard;
