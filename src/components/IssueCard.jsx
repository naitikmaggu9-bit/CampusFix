// src/components/IssueCard.jsx
// Concept: Component Composition, Props, and Event Handling (Lectures 19-30)

import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function IssueCard({ issue, onUpvote }) {
  const handleUpvoteClick = (e) => {
    e.preventDefault(); // Prevents parent link navigation if clicked inside
    e.stopPropagation();
    if (onUpvote) {
      onUpvote(issue.id);
    }
  };

  return (
    <article className="issue-card">
      {/* Top Meta Header */}
      <div className="issue-card-header">
        <div className="issue-card-tags">
          <span className="issue-id-tag">{issue.id}</span>
          <span className="category-pill">{issue.category}</span>
        </div>
        <div className="issue-card-badges">
          <StatusBadge type="priority" value={issue.priority} />
          <StatusBadge type="status" value={issue.status} />
        </div>
      </div>

      {/* Main Title and Body */}
      <div className="issue-card-body">
        <h3 className="issue-card-title">
          <Link to={`/issue/${issue.id}`} className="issue-title-link">
            {issue.title}
          </Link>
        </h3>
        
        <p className="issue-card-desc">
          {issue.description.length > 140
            ? `${issue.description.substring(0, 140)}...`
            : issue.description}
        </p>

        <div className="issue-location-info">
          <span className="loc-icon">📍</span>
          <span className="loc-text">{issue.location} &bull; <small>{issue.specificLocation}</small></span>
        </div>
      </div>

      {/* Card Footer with Reporter, Date, and Upvote Button */}
      <div className="issue-card-footer">
        <div className="reporter-meta">
          <span className="reporter-avatar">{issue.reportedBy.charAt(0)}</span>
          <div className="reporter-details">
            <span className="reporter-name">{issue.reportedBy}</span>
            <span className="reported-date">📅 {issue.date}</span>
          </div>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="upvote-btn"
            onClick={handleUpvoteClick}
            title="Upvote this campus issue to increase priority"
          >
            <span className="upvote-arrow">▲</span>
            <span className="upvote-count">{issue.upvotes || 0}</span>
          </button>

          <Link to={`/issue/${issue.id}`} className="btn-view-details">
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}

export default IssueCard;
