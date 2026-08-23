import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getStoredComplaints, saveComplaints } from "../data/sampleData";
import StatusBadge from "../components/StatusBadge";

// 5 Lifecycle stages
const STAGES = [
  { key: "Submitted", label: "1. Submitted", icon: "📝", desc: "Grievance ticket created by student" },
  { key: "Under Review", label: "2. Under Review", icon: "🧐", desc: "Reviewed by Maintenance Admin" },
  { key: "Assigned", label: "3. Assigned", icon: "👷", desc: "Department technician assigned" },
  { key: "In Progress", label: "4. In Progress", icon: "🔧", desc: "On-site repair and work underway" },
  { key: "Resolved", label: "5. Resolved", icon: "✅", desc: "Fixed, inspected, and verified" }
];

function TrackComplaint() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get("id") || "CF-2026-00125";

  const [searchId, setSearchId] = useState(initialId);
  const [complaints, setComplaints] = useState(getStoredComplaints());
  const [searchedComplaint, setSearchedComplaint] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [newComment, setNewComment] = useState("");

  // Search logic using JavaScript .find()
  const handleSearch = (idToLook) => {
    const targetId = (idToLook || searchId).trim().toUpperCase();
    if (!targetId) return;

    const found = complaints.find((c) => c.id.toUpperCase() === targetId);
    if (found) {
      setSearchedComplaint(found);
      setNotFound(false);
    } else {
      setSearchedComplaint(null);
      setNotFound(true);
    }
  };

  // Run initial search on page load
  useEffect(() => {
    if (initialId) {
      handleSearch(initialId);
    }
  }, [initialId]);

  // Determine stage progress level (1 to 5) for conditional rendering
  const getStageIndex = (status) => {
    const s = status ? status.toLowerCase() : "";
    if (s.includes("resolved")) return 4;
    if (s.includes("progress")) return 3;
    if (s.includes("assigned")) return 2;
    if (s.includes("review")) return 1;
    return 0; // Submitted
  };

  // Upvote handling
  const handleUpvote = () => {
    if (!searchedComplaint) return;
    const updatedVotes = (searchedComplaint.upvotes || 0) + 1;
    const updatedComplaint = { ...searchedComplaint, upvotes: updatedVotes };

    const updatedList = complaints.map((c) =>
      c.id === searchedComplaint.id ? updatedComplaint : c
    );

    setComplaints(updatedList);
    setSearchedComplaint(updatedComplaint);
    saveComplaints(updatedList);
  };

  // Add Comment handling
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !searchedComplaint) return;

    const today = new Date().toISOString().split("T")[0];
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const commentObj = {
      author: "Student (You)",
      text: newComment.trim(),
      time: `${today} ${timeStr}`
    };

    const existingComments = searchedComplaint.comments || [];
    const updatedComplaint = {
      ...searchedComplaint,
      comments: [...existingComments, commentObj]
    };

    const updatedList = complaints.map((c) =>
      c.id === searchedComplaint.id ? updatedComplaint : c
    );

    setComplaints(updatedList);
    setSearchedComplaint(updatedComplaint);
    saveComplaints(updatedList);
    setNewComment("");
  };

  const currentStageIdx = searchedComplaint ? getStageIndex(searchedComplaint.status) : 0;

  return (
    <div className="track-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Track Complaint</span>
          </div>
          <h1 className="page-title">Live Complaint Tracker</h1>
          <p className="page-subtitle">
            Enter your unique Complaint ID to check real-time resolution stages and administrative updates.
          </p>
        </div>
      </section>

      <div className="container" style={{ maxWidth: "900px" }}>
        {/* Search Bar Box */}
        <div className="card" style={{ marginBottom: "2rem" }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
          >
            <input
              type="text"
              className="form-control"
              placeholder="Enter Complaint ID (e.g. CF-2026-00125)"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              style={{ flex: 1, minWidth: "240px", fontWeight: "700" }}
            />
            <button type="submit" className="btn btn-primary btn-lg">
              🔍 Track Status
            </button>
          </form>

          {/* Quick Select Buttons for Sample IDs */}
          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", fontSize: "0.82rem" }}>
            <span style={{ fontWeight: "700", color: "var(--text-muted)" }}>Try sample tickets:</span>
            {complaints.slice(0, 4).map((c) => (
              <button
                key={c.id}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSearchId(c.id);
                  handleSearch(c.id);
                }}
              >
                {c.id}
              </button>
            ))}
          </div>
        </div>

        {/* Not Found State (Conditional Rendering) */}
        {notFound && (
          <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem", borderLeft: "4px solid #ef4444" }}>
            <span style={{ fontSize: "3rem" }}>🔍</span>
            <h3 style={{ color: "var(--primary-red)", marginTop: "0.75rem" }}>
              Complaint ID Not Found
            </h3>
            <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
              We could not find any grievance registered under <strong>{searchId}</strong>. Please check for typos.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <Link to="/explorer" className="btn btn-secondary">
                Browse Public Complaints Feed →
              </Link>
            </div>
          </div>
        )}

        {/* Complaint Details and Timeline (Conditional Rendering) */}
        {searchedComplaint && (
          <div>
            {/* Header Card */}
            <div className="card" style={{ marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.5rem" }}>
                    <span className="tag" style={{ backgroundColor: "var(--light-red-bg)", color: "var(--primary-red)", fontWeight: "700" }}>
                      🆔 {searchedComplaint.id}
                    </span>
                    <span className="tag">{searchedComplaint.category}</span>
                    <StatusBadge priority={searchedComplaint.priority} />
                  </div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: "800" }}>
                    {searchedComplaint.title}
                  </h2>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <StatusBadge status={searchedComplaint.status} />
                  <button
                    type="button"
                    className="upvote-btn"
                    onClick={handleUpvote}
                    title="Upvote this complaint"
                  >
                    👍 <span>{searchedComplaint.upvotes || 0} Upvotes</span>
                  </button>
                </div>
              </div>

              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "1.25rem" }}>
                {searchedComplaint.description}
              </p>

              {/* 4-Item Details Grid */}
              <div style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
                gap: "1rem", 
                backgroundColor: "var(--bg-card-alt)", 
                padding: "1rem", 
                borderRadius: "var(--radius-md)",
                fontSize: "0.85rem" 
              }}>
                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>📍 Campus Location</div>
                  <div style={{ fontWeight: "700", marginTop: "2px" }}>{searchedComplaint.location}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{searchedComplaint.specificLocation}</div>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>🏢 Responsible Dept</div>
                  <div style={{ fontWeight: "700", marginTop: "2px" }}>{searchedComplaint.department}</div>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>👷 Assigned Technician</div>
                  <div style={{ fontWeight: "700", marginTop: "2px" }}>{searchedComplaint.assignedTo || "Under Assignment"}</div>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>📅 Date Reported</div>
                  <div style={{ fontWeight: "700", marginTop: "2px" }}>{searchedComplaint.date}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>By: {searchedComplaint.reportedBy}</div>
                </div>
              </div>
            </div>

            {/* 5-Stage Visual Progress Tracker (Conditional Rendering) */}
            <div className="tracker-container">
              <h3 style={{ fontSize: "1.15rem", marginBottom: "1.5rem", textAlign: "center" }}>
                Resolution Progress Timeline
              </h3>

              <div className="timeline-steps">
                {STAGES.map((stg, index) => {
                  let stepStatus = "pending";
                  if (index < currentStageIdx) stepStatus = "completed";
                  else if (index === currentStageIdx) stepStatus = "active";

                  return (
                    <div key={stg.key} className={`timeline-step ${stepStatus}`}>
                      <div className="step-icon-circle">
                        {stepStatus === "completed" ? "✓" : stg.icon}
                      </div>
                      <div className="step-label">{stg.label}</div>
                      <div className="step-sublabel">{stg.desc}</div>
                    </div>
                  );
                })}
              </div>

              <div style={{ 
                textAlign: "center", 
                marginTop: "1.5rem", 
                padding: "0.75rem", 
                backgroundColor: "var(--bg-card-alt)", 
                borderRadius: "var(--radius-md)", 
                fontSize: "0.85rem" 
              }}>
                Current Status: <strong>{searchedComplaint.status}</strong> • Department target SLA: <strong>24-48 Hours</strong>
              </div>
            </div>

            {/* Timeline Notes & Comments Section */}
            <div className="card" style={{ marginTop: "1.5rem" }}>
              <h3 className="card-title" style={{ marginBottom: "1rem" }}>
                💬 Activity Log & Official Remarks
              </h3>

              {searchedComplaint.comments && searchedComplaint.comments.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  {searchedComplaint.comments.map((comm, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "0.85rem 1rem",
                        backgroundColor: comm.author.includes("Admin") || comm.author.includes("Tech") ? "var(--light-red-bg)" : "var(--bg-card-alt)",
                        borderLeft: comm.author.includes("Admin") || comm.author.includes("Tech") ? "3px solid var(--primary-red)" : "3px solid #94a3b8",
                        borderRadius: "var(--radius-sm)"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: "700", marginBottom: "0.25rem" }}>
                        <span>{comm.author}</span>
                        <span style={{ color: "var(--text-muted)", fontWeight: "normal" }}>{comm.time}</span>
                      </div>
                      <p style={{ fontSize: "0.88rem", color: "var(--text-main)" }}>{comm.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
                  No official remarks posted yet. The maintenance team will post status updates here.
                </p>
              )}

              {/* Add Comment / Student Update */}
              <form onSubmit={handleAddComment}>
                <label className="form-label" htmlFor="newComment">
                  Add Student Remark / Follow-up Note:
                </label>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <input
                    id="newComment"
                    type="text"
                    className="form-control"
                    placeholder="Type an update or reply to technician..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary">
                    Post Note
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackComplaint;
