import React, { useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

// ComplaintCard Component - Demonstrates basic useState and conditional rendering
function ComplaintCard({ complaint, onUpvote }) {
  const [upvoted, setUpvoted] = useState(false);
  const [votes, setVotes] = useState(complaint.upvotes || 0);

  const handleVoteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!upvoted) {
      const newCount = votes + 1;
      setVotes(newCount);
      setUpvoted(true);
      if (onUpvote) {
        onUpvote(complaint.id, newCount);
      }
    } else {
      const newCount = votes - 1;
      setVotes(newCount);
      setUpvoted(false);
      if (onUpvote) {
        onUpvote(complaint.id, newCount);
      }
    }
  };

  // Fallback placeholder image if no image is attached
  const displayImage = complaint.image || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80";

  return (
    <div className="complaint-card">
      <div className="complaint-img-container">
        <img 
          src={displayImage} 
          alt={complaint.title} 
          className="complaint-img" 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80";
          }}
        />
        <div className="card-top-badges">
          <span className="tag">{complaint.category}</span>
          <StatusBadge priority={complaint.priority} />
        </div>
      </div>

      <div className="complaint-body">
        <div className="complaint-meta">
          <span>🆔 {complaint.id}</span>
          <span>📅 {complaint.date}</span>
        </div>

        <h3 className="complaint-title">{complaint.title}</h3>
        
        <p className="complaint-desc">{complaint.description}</p>

        <div className="complaint-location">
          <span>📍 {complaint.location}</span>
        </div>

        <div className="complaint-footer">
          <StatusBadge status={complaint.status} />

          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <button 
              type="button"
              className={`upvote-btn ${upvoted ? "upvoted" : ""}`}
              onClick={handleVoteClick}
              title="Upvote this complaint"
            >
              <span>👍</span>
              <span>{votes}</span>
            </button>

            <Link to={`/complaint/${complaint.id}`} className="btn btn-secondary btn-sm">
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComplaintCard;
