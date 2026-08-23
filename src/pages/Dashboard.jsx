import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  getStoredComplaints, 
  getCurrentUser, 
  announcementsData 
} from "../data/sampleData";
import DashboardCard from "../components/DashboardCard";
import StatusBadge from "../components/StatusBadge";
import ComplaintCard from "../components/ComplaintCard";

function Dashboard() {
  const user = getCurrentUser();
  const [complaints, setComplaints] = useState(getStoredComplaints());
  const [activeTab, setActiveTab] = useState("myComplaints"); // 'myComplaints' or 'allRecent'

  // Student specific complaints (filtered using JavaScript .filter)
  const myComplaints = complaints.filter(
    (c) => c.reportedBy && c.reportedBy.toLowerCase().includes(user.name.toLowerCase().split(" ")[0])
  );

  // Fallback: if student has no complaints, show first 3 complaints
  const displayedMyComplaints = myComplaints.length > 0 ? myComplaints : complaints.slice(0, 3);

  // Statistics calculation using pure JavaScript
  const totalCount = displayedMyComplaints.length;
  const inProgressCount = displayedMyComplaints.filter((c) => c.status === "In Progress" || c.status === "Under Review" || c.status === "Assigned").length;
  const resolvedCount = displayedMyComplaints.filter((c) => c.status === "Resolved").length;
  const totalUpvotes = displayedMyComplaints.reduce((acc, curr) => acc + (curr.upvotes || 0), 0);

  return (
    <div className="dashboard-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Student Dashboard</span>
            </div>
            <h1 className="page-title">Welcome back, {user ? user.name : "Student"} 👋</h1>
            <p className="page-subtitle">
              {user ? user.department : "Engineering"} • Roll: {user ? user.rollNo : "CS22041"} • {user ? user.semester : "4th Sem"}
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link to="/report" className="btn btn-primary">
              ➕ Report New Issue
            </Link>
            <Link to="/track" className="btn btn-secondary">
              🔍 Track by ID
            </Link>
          </div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <div className="container">
        {/* Urgent Maintenance Notice Banner */}
        <div style={{ 
          backgroundColor: "var(--light-red-bg)", 
          borderLeft: "4px solid var(--primary-red)", 
          padding: "1rem 1.25rem", 
          borderRadius: "var(--radius-md)", 
          marginBottom: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem"
        }}>
          <div>
            <strong style={{ color: "var(--primary-red)" }}>📢 Campus Notice: </strong>
            <span style={{ color: "var(--text-main)", fontSize: "0.92rem" }}>
              Water pipeline maintenance scheduled for Hostel Block 1 & 2 today 2 PM - 5 PM.
            </span>
          </div>
          <Link to="/announcements" className="btn btn-outline btn-sm">
            View All Notices
          </Link>
        </div>

        {/* 4 KPI Metrics (Rendered using DashboardCard components) */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", 
          gap: "1.25rem", 
          marginBottom: "2.5rem" 
        }}>
          <DashboardCard
            title="My Reported Issues"
            value={totalCount}
            icon="📝"
            subtitle="Total tickets filed by you"
            color="var(--primary-red)"
          />
          <DashboardCard
            title="In Progress"
            value={inProgressCount}
            icon="⏳"
            subtitle="Currently assigned to technicians"
            color="#d97706"
          />
          <DashboardCard
            title="Resolved"
            value={resolvedCount}
            icon="✅"
            subtitle="Verified & completed fixes"
            color="#16a34a"
          />
          <DashboardCard
            title="Total Upvotes"
            value={totalUpvotes}
            icon="👍"
            subtitle="Peer support received"
            color="#2563eb"
          />
        </div>

        {/* Two-Column Section: My Complaints vs Quick Announcements */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem", alignItems: "start" }}>
          {/* Left Column: Complaints Feed */}
          <div>
            {/* Tabs for My Issues vs Recent Campus Feed */}
            <div className="tabs-nav">
              <button
                type="button"
                className={`tab-btn ${activeTab === "myComplaints" ? "active" : ""}`}
                onClick={() => setActiveTab("myComplaints")}
              >
                📋 My Active Complaints ({displayedMyComplaints.length})
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "allRecent" ? "active" : ""}`}
                onClick={() => setActiveTab("allRecent")}
              >
                🌐 Campus Recent Issues ({complaints.length})
              </button>
            </div>

            {/* Conditional Rendering: My Complaints Tab */}
            {activeTab === "myComplaints" && (
              <div>
                {displayedMyComplaints.length === 0 ? (
                  <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
                    <span style={{ fontSize: "2.5rem" }}>🎉</span>
                    <h3 style={{ marginTop: "0.75rem", marginBottom: "0.5rem" }}>No active issues reported</h3>
                    <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      You have not reported any issues yet or all your complaints have been resolved.
                    </p>
                    <Link to="/report" className="btn btn-primary">
                      Report a New Issue Now
                    </Link>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {displayedMyComplaints.map((item) => (
                      <div key={item.id} className="card" style={{ padding: "1.25rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
                          <div>
                            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: "600" }}>
                              🆔 {item.id} • 📅 {item.date}
                            </span>
                            <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginTop: "0.2rem" }}>
                              {item.title}
                            </h3>
                          </div>
                          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                            <StatusBadge priority={item.priority} />
                            <StatusBadge status={item.status} />
                          </div>
                        </div>

                        <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                          {item.description}
                        </p>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem", fontSize: "0.82rem" }}>
                          <span>📍 <strong>Location:</strong> {item.location}</span>
                          <div style={{ display: "flex", gap: "0.5rem" }}>
                            <Link to={`/track?id=${item.id}`} className="btn btn-primary btn-sm">
                              Track Status →
                            </Link>
                            <Link to={`/complaint/${item.id}`} className="btn btn-secondary btn-sm">
                              Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Conditional Rendering: All Recent Tab */}
            {activeTab === "allRecent" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.25rem" }}>
                {complaints.slice(0, 4).map((comp) => (
                  <ComplaintCard key={comp.id} complaint={comp} />
                ))}
                <div style={{ textAlign: "center", marginTop: "1rem" }}>
                  <Link to="/explorer" className="btn btn-secondary">
                    View All {complaints.length} Issues in Explorer →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Quick Links, Announcements & Profile Summary */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Quick Actions Card */}
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: "1rem" }}>⚡ Quick Operations</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                <Link to="/report" className="btn btn-primary btn-block" style={{ justifyContent: "flex-start" }}>
                  📝 Report New Complaint
                </Link>
                <Link to="/track" className="btn btn-secondary btn-block" style={{ justifyContent: "flex-start" }}>
                  🔍 Track Ticket Status
                </Link>
                <Link to="/lost-found" className="btn btn-secondary btn-block" style={{ justifyContent: "flex-start" }}>
                  🎁 Lost & Found Hub
                </Link>
                <Link to="/map" className="btn btn-secondary btn-block" style={{ justifyContent: "flex-start" }}>
                  📍 Campus Hotspot Map
                </Link>
                <Link to="/community" className="btn btn-secondary btn-block" style={{ justifyContent: "flex-start" }}>
                  💬 Community Polls
                </Link>
              </div>
            </div>

            {/* Recent Notices */}
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 className="card-title" style={{ fontSize: "1rem" }}>📢 Recent Bulletins</h3>
                <Link to="/announcements" style={{ fontSize: "0.78rem", fontWeight: "700" }}>View All</Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {announcementsData.slice(0, 3).map((ann) => (
                  <div key={ann.id} style={{ borderBottom: "1px solid var(--border-light)", paddingBottom: "0.75rem" }}>
                    <span className="tag" style={{ fontSize: "0.7rem", marginBottom: "0.25rem" }}>{ann.category}</span>
                    <h4 style={{ fontSize: "0.88rem", fontWeight: "600", marginTop: "0.25rem" }}>{ann.title}</h4>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>📅 {ann.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
