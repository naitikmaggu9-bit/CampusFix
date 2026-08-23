import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getStoredComplaints, saveComplaints } from "../data/sampleData";
import StatusBadge from "../components/StatusBadge";

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState(getStoredComplaints());
  const [newCommentText, setNewCommentText] = useState("");

  // Find complaint by ID using JavaScript .find()
  const complaint = complaints.find(
    (c) => c.id.toUpperCase() === (id || "").toUpperCase()
  );

  // Handle upvote
  const handleUpvote = () => {
    if (!complaint) return;
    const updated = complaints.map((c) =>
      c.id === complaint.id ? { ...c, upvotes: (c.upvotes || 0) + 1 } : c
    );
    setComplaints(updated);
    saveComplaints(updated);
  };

  // Handle student comment
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newCommentText.trim() || !complaint) return;

    const today = new Date().toISOString().split("T")[0];
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const commentObj = {
      author: "Student (You)",
      text: newCommentText.trim(),
      time: `${today} ${timeStr}`
    };

    const updated = complaints.map((c) => {
      if (c.id === complaint.id) {
        return {
          ...c,
          comments: [...(c.comments || []), commentObj]
        };
      }
      return c;
    });

    setComplaints(updated);
    saveComplaints(updated);
    setNewCommentText("");
  };

  if (!complaint) {
    return (
      <div className="container" style={{ padding: "4rem 1.5rem", textAlign: "center" }}>
        <span style={{ fontSize: "3rem" }}>⚠️</span>
        <h2 style={{ marginTop: "1rem" }}>Complaint Not Found</h2>
        <p style={{ color: "var(--text-muted)", marginTop: "0.5rem", marginBottom: "1.5rem" }}>
          No complaint matching ticket ID <strong>{id}</strong> exists in the database.
        </p>
        <Link to="/explorer" className="btn btn-primary">
          Return to Issue Explorer
        </Link>
      </div>
    );
  }

  const displayImage = complaint.image || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80";

  return (
    <div className="complaint-details-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/explorer">Explorer</Link>
              <span>/</span>
              <span>{complaint.id}</span>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.35rem" }}>
              <span className="tag" style={{ backgroundColor: "var(--light-red-bg)", color: "var(--primary-red)", fontWeight: "700" }}>
                🆔 {complaint.id}
              </span>
              <StatusBadge status={complaint.status} />
              <StatusBadge priority={complaint.priority} />
            </div>
            <h1 className="page-title">{complaint.title}</h1>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Link to={`/track?id=${complaint.id}`} className="btn btn-primary">
              🔍 Live Step Tracker
            </Link>
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
              ← Back
            </button>
          </div>
        </div>
      </section>

      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: "2rem", alignItems: "start" }}>
          {/* Left Main Content */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Photo Preview Card */}
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <img
                src={displayImage}
                alt={complaint.title}
                style={{ width: "100%", maxHeight: "380px", objectFit: "cover" }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80";
                }}
              />
            </div>

            {/* Description Card */}
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: "0.75rem" }}>
                Detailed Problem Description
              </h3>
              <p style={{ fontSize: "0.95rem", color: "var(--text-main)", lineHeight: "1.7" }}>
                {complaint.description}
              </p>
            </div>

            {/* Comments / Activity Feed */}
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: "1rem" }}>
                💬 Official Remarks & Student Activity ({complaint.comments ? complaint.comments.length : 0})
              </h3>

              {complaint.comments && complaint.comments.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "1.5rem" }}>
                  {complaint.comments.map((comm, idx) => (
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
                  No remarks posted yet.
                </p>
              )}

              {/* Add Comment Form */}
              <form onSubmit={handleCommentSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="comment">
                    Post a comment or update:
                  </label>
                  <textarea
                    id="comment"
                    className="form-control"
                    placeholder="Provide additional details or ask a question to the maintenance department..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    rows="3"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Submit Remark
                </button>
              </form>
            </div>
          </div>

          {/* Right Sidebar Meta Information */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Upvote & Action Box */}
            <div className="card" style={{ textAlign: "center", borderTop: "4px solid var(--primary-red)" }}>
              <div style={{ fontSize: "2rem", fontWeight: "900", color: "var(--primary-red)", marginBottom: "0.25rem" }}>
                👍 {complaint.upvotes || 0}
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                Students have supported this issue
              </p>
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={handleUpvote}
              >
                👍 Support / Upvote Issue
              </button>
            </div>

            {/* Ticket Metadata Box */}
            <div className="card">
              <h3 className="card-title" style={{ fontSize: "1rem", marginBottom: "1rem" }}>
                📋 Ticket Metadata
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", fontSize: "0.88rem" }}>
                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Category</div>
                  <strong>{complaint.category}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Building & Zone</div>
                  <strong>{complaint.location}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Specific Location</div>
                  <strong>{complaint.specificLocation || "Not specified"}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Assigned Department</div>
                  <strong>{complaint.department}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Assigned Staff</div>
                  <strong>{complaint.assignedTo || "Pending Dispatch"}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Reported By</div>
                  <strong>{complaint.reportedBy || "Student"}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Date Lodged</div>
                  <strong>{complaint.date}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComplaintDetails;
