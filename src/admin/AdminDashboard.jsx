import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  getStoredComplaints, 
  saveComplaints, 
  getStoredLostFound 
} from "../data/sampleData";
import DashboardCard from "../components/DashboardCard";
import StatusBadge from "../components/StatusBadge";

function AdminDashboard() {
  const [complaints, setComplaints] = useState(getStoredComplaints());
  const [lostFound] = useState(getStoredLostFound());
  const [toastMessage, setToastMessage] = useState("");

  // Statistics calculation using JavaScript
  const totalCount = complaints.length;
  const submittedCount = complaints.filter((c) => c.status === "Submitted").length;
  const reviewCount = complaints.filter((c) => c.status === "Under Review").length;
  const progressCount = complaints.filter((c) => c.status === "In Progress" || c.status === "Assigned").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;
  const highPriorityCount = complaints.filter((c) => c.priority === "High" && c.status !== "Resolved").length;
  const openBacklog = totalCount - resolvedCount;

  // Urgent complaints (High priority that are not resolved)
  const urgentComplaints = complaints.filter(
    (c) => c.priority === "High" && c.status !== "Resolved"
  );

  // Quick status update helper
  const handleQuickStatusChange = (complaintId, newStatus) => {
    const updated = complaints.map((c) =>
      c.id === complaintId ? { ...c, status: newStatus } : c
    );
    setComplaints(updated);
    saveComplaints(updated);
    setToastMessage(`Complaint ${complaintId} status updated to '${newStatus}'`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div className="admin-dashboard-page">
      {/* Page Header */}
      <section className="page-header" style={{ borderBottom: "2px solid var(--primary-red)" }}>
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Administration Control Center</span>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.35rem" }}>
              <span className="badge badge-high">⚙️ Admin Console</span>
              <span className="badge badge-resolved">Live Dispatch System</span>
            </div>
            <h1 className="page-title">University Administration Dashboard</h1>
            <p className="page-subtitle">
              Central management console for tracking department workloads, technician assignments, and campus health.
            </p>
          </div>

          {/* Admin Sub-navigation Links */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <Link to="/admin/complaints" className="btn btn-primary">
              📋 Manage All Complaints
            </Link>
            <Link to="/admin/analytics" className="btn btn-secondary">
              📊 Admin Analytics
            </Link>
            <Link to="/admin/performance" className="btn btn-secondary">
              🏆 Dept Performance
            </Link>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Toast Message */}
        {toastMessage && (
          <div className="toast-msg">
            <span>✅</span> {toastMessage}
          </div>
        )}

        {/* Admin KPI Stat Cards (Array / Grid) */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "1.25rem", 
          marginBottom: "2.5rem" 
        }}>
          <DashboardCard
            title="Total Logged"
            value={totalCount}
            icon="📁"
            subtitle="All grievances registered"
            color="var(--text-main)"
          />
          <DashboardCard
            title="Pending Review"
            value={submittedCount}
            icon="📥"
            subtitle="Needs admin triage"
            color="#6366f1"
          />
          <DashboardCard
            title="In Progress"
            value={progressCount}
            icon="🔧"
            subtitle="Technicians deployed"
            color="#d97706"
          />
          <DashboardCard
            title="Resolved Fixes"
            value={resolvedCount}
            icon="✅"
            subtitle="Inspected & verified"
            color="#16a34a"
          />
          <DashboardCard
            title="High Priority"
            value={highPriorityCount}
            icon="🚨"
            subtitle="Critical safety hazards"
            color="var(--primary-red)"
          />
          <DashboardCard
            title="Active Backlog"
            value={openBacklog}
            icon="⏳"
            subtitle="Pending total completion"
            color="#b45309"
          />
        </div>

        {/* Urgent Action Dispatch Queue (Conditional Rendering) */}
        <div className="card" style={{ marginBottom: "2.5rem", borderTop: "4px solid var(--primary-red)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div>
              <h2 style={{ fontSize: "1.25rem", fontWeight: "800", color: "var(--primary-red)" }}>
                🚨 High-Priority Urgent Dispatch Queue ({urgentComplaints.length})
              </h2>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                Critical issues requiring immediate technician assignment and administrative attention.
              </p>
            </div>

            <Link to="/admin/complaints" className="btn btn-outline btn-sm">
              View All Complaints →
            </Link>
          </div>

          {urgentComplaints.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>
              🎉 No high-priority backlogs currently pending! All critical issues resolved.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>Issue Description</th>
                    <th>Zone / Location</th>
                    <th>Responsible Dept</th>
                    <th>Current Status</th>
                    <th>Quick Dispatch Action</th>
                  </tr>
                </thead>
                <tbody>
                  {urgentComplaints.map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontWeight: "700", color: "var(--primary-red)" }}>
                        {item.id}
                      </td>
                      <td style={{ maxWidth: "260px" }}>
                        <strong>{item.title}</strong>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{item.reportedBy}</div>
                      </td>
                      <td>{item.location}</td>
                      <td>
                        <span className="tag">{item.department}</span>
                      </td>
                      <td>
                        <StatusBadge status={item.status} />
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "0.35rem" }}>
                          {item.status !== "In Progress" && (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => handleQuickStatusChange(item.id, "In Progress")}
                            >
                              Deploy Tech
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => handleQuickStatusChange(item.id, "Resolved")}
                          >
                            Mark Resolved
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 2-Column Administrative Summary */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          {/* Quick Management Shortcuts */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: "1rem" }}>
              🛠️ Administration Modules
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link to="/admin/complaints" className="btn btn-secondary btn-block" style={{ justifyContent: "space-between" }}>
                <span>📋 All Complaints Table & Status Updater</span>
                <span>→</span>
              </Link>
              <Link to="/admin/analytics" className="btn btn-secondary btn-block" style={{ justifyContent: "space-between" }}>
                <span>📊 Department Workload & Analytics</span>
                <span>→</span>
              </Link>
              <Link to="/admin/performance" className="btn btn-secondary btn-block" style={{ justifyContent: "space-between" }}>
                <span>🏆 Department Performance Scorecards</span>
                <span>→</span>
              </Link>
              <Link to="/explorer" className="btn btn-secondary btn-block" style={{ justifyContent: "space-between" }}>
                <span>🌐 Public Issue Explorer View</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Lost & Found Administration Summary */}
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h3 className="card-title" style={{ fontSize: "1.1rem" }}>
                🎁 Lost & Found Status ({lostFound.length})
              </h3>
              <Link to="/lost-found" style={{ fontSize: "0.8rem", fontWeight: "700" }}>Manage Hub →</Link>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {lostFound.slice(0, 3).map((lf) => (
                <div key={lf.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.6rem", backgroundColor: "var(--bg-card-alt)", borderRadius: "var(--radius-sm)", fontSize: "0.85rem" }}>
                  <div>
                    <strong>{lf.name}</strong>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{lf.type} Item • {lf.location}</div>
                  </div>
                  <span className={`badge ${lf.status === "Resolved" ? "badge-resolved" : "badge-high"}`}>
                    {lf.status === "Resolved" ? "Claimed" : "Unclaimed"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
