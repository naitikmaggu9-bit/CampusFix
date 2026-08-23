// src/pages/IssueDetails.jsx
// Professional University Grievance Details & Progress Tracking

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import {
  getStoredIssues,
  toggleUpvote,
  addCommentToIssue,
  updateIssueStatus
} from "../data/issueStore";

function IssueDetails() {
  const { id } = useParams();

  const [issue, setIssue] = useState(null);
  const [commentInput, setCommentInput] = useState("");
  const [commenterName, setCommenterName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const allIssues = getStoredIssues();
    const found = allIssues.find((item) => item.id.toUpperCase() === id.toUpperCase());
    setIssue(found || null);
    setLoading(false);
  }, [id]);

  const handleUpvote = () => {
    if (!issue) return;
    const updatedList = toggleUpvote(issue.id);
    const refreshed = updatedList.find((item) => item.id === issue.id);
    setIssue(refreshed);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    const author = commenterName.trim() || "Student Member";
    const updatedList = addCommentToIssue(issue.id, commentInput.trim(), author);
    const refreshed = updatedList.find((item) => item.id === issue.id);
    setIssue(refreshed);
    setCommentInput("");
  };

  const handleStatusChange = (newStatus) => {
    const updatedList = updateIssueStatus(issue.id, newStatus);
    const refreshed = updatedList.find((item) => item.id === issue.id);
    setIssue(refreshed);
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <p>Loading grievance record...</p>
      </div>
    );
  }

  if (!issue) {
    return (
      <div className="container py-5">
        <div className="not-found-card text-center">
          <div className="empty-icon">🔍</div>
          <h2>Grievance Ticket Not Found</h2>
          <p>We could not find any active work order with reference: <code>{id}</code>.</p>
          <div className="mt-4">
            <Link to="/issues" className="btn btn-primary">
              &larr; Return to Complaints Feed
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const STAGES = ["Submitted", "Under Review", "In Progress", "Resolved"];
  const currentStageIndex = STAGES.indexOf(issue.status);

  return (
    <div className="issue-details-page">
      <div className="container">
        {/* Top Breadcrumb Bar */}
        <div className="breadcrumb-nav">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-sep">&gt;</span>
          <Link to="/issues" className="breadcrumb-link">Complaints Registry</Link>
          <span className="breadcrumb-sep">&gt;</span>
          <span className="breadcrumb-current">{issue.id}</span>
        </div>

        {/* Header Summary Card */}
        <div className="details-header-card">
          <div className="details-header-top">
            <div className="details-tags">
              <span className="details-id-badge">{issue.id}</span>
              <span className="category-pill">{issue.category}</span>
            </div>

            <div className="details-badges">
              <StatusBadge type="priority" value={issue.priority} />
              <StatusBadge type="status" value={issue.status} />
            </div>
          </div>

          <h1 className="details-title">{issue.title}</h1>

          <div className="details-meta-row">
            <span className="meta-item">📍 <strong>Campus Location:</strong> {issue.location} ({issue.specificLocation})</span>
            <span className="meta-item">📅 <strong>Logged Date:</strong> {issue.date}</span>
            <span className="meta-item">🏢 <strong>Assigned Desk:</strong> {issue.department}</span>
          </div>

          {/* Quick Actions Bar */}
          <div className="details-action-bar">
            <button
              type="button"
              className="upvote-btn-lg"
              onClick={handleUpvote}
              title="Upvote to accelerate technician dispatch"
            >
              <span className="upvote-arrow">▲</span>
              <span>Upvote Grievance</span>
              <span className="upvote-pill">{issue.upvotes || 0}</span>
            </button>

            {/* Department Status Transition Actions */}
            <div className="viva-status-simulator">
              <span className="simulator-label">🛠️ Work Order Status:</span>
              <div className="simulator-buttons">
                {STAGES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`sim-btn ${issue.status === st ? "active" : ""}`}
                    onClick={() => handleStatusChange(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage Visual Progress Stepper */}
        <div className="progress-stepper-card">
          <h3 className="stepper-title">Grievance Resolution Progress</h3>
          <div className="stepper-track">
            {STAGES.map((stage, idx) => {
              const isCompleted = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              return (
                <div
                  key={stage}
                  className={`stepper-step ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}`}
                >
                  <div className="step-circle">
                    {isCompleted ? "✓" : idx + 1}
                  </div>
                  <span className="step-label">{stage}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid: Description & Reporter Info on Left, Timeline/Comments on Right */}
        <div className="details-content-grid">
          {/* LEFT: Detailed Info */}
          <div className="details-main-col">
            <div className="content-card">
              <h3 className="card-section-heading">Detailed Problem Description</h3>
              <p className="details-description-text">{issue.description}</p>
            </div>

            <div className="content-card">
              <h3 className="card-section-heading">Reporter & Dispatch Details</h3>
              <div className="info-grid-2">
                <div className="info-item">
                  <span className="info-label">Reported By:</span>
                  <span className="info-value">{issue.reportedBy}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Roll No / Staff ID:</span>
                  <span className="info-value">{issue.rollNumber}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Contact Email:</span>
                  <span className="info-value">{issue.email}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Assigned Technician:</span>
                  <span className="info-value">{issue.assignedTechnician}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Activity Log & Remarks */}
          <div className="details-sidebar-col">
            <div className="content-card">
              <h3 className="card-section-heading">
                Resolution Timeline & Remarks ({issue.comments ? issue.comments.length : 0})
              </h3>

              {/* Comments Timeline */}
              <div className="comments-timeline">
                {issue.comments && issue.comments.length > 0 ? (
                  issue.comments.map((c) => (
                    <div key={c.id} className={`timeline-entry ${c.role === "admin" ? "entry-admin" : ""}`}>
                      <div className="timeline-dot"></div>
                      <div className="timeline-bubble">
                        <div className="timeline-meta">
                          <span className="timeline-author">
                            {c.author} {c.role === "admin" && <span className="admin-tag">Staff / Tech</span>}
                          </span>
                          <span className="timeline-time">{c.timestamp}</span>
                        </div>
                        <p className="timeline-text">{c.text}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">No remarks or technician notes logged yet.</p>
                )}
              </div>

              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="add-comment-form">
                <h4 className="comment-form-heading">Add a Student Follow-Up Remark</h4>
                <div className="form-group mb-2">
                  <input
                    type="text"
                    className="form-input form-input-sm"
                    placeholder="Your Name (e.g. Rahul Sharma)"
                    value={commenterName}
                    onChange={(e) => setCommenterName(e.target.value)}
                  />
                </div>
                <div className="form-group mb-2">
                  <textarea
                    className="form-textarea form-textarea-sm"
                    rows="2"
                    placeholder="Provide additional details or progress inquiry..."
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-sm w-100">
                  Submit Remark
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IssueDetails;
