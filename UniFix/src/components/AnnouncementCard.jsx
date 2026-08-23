import React from "react";

// AnnouncementCard Component - Demonstrates conditional rendering with pinned tags
function AnnouncementCard({ announcement }) {
  return (
    <div className="card" style={{ 
      borderLeft: announcement.isPinned ? "4px solid var(--primary-red)" : "1px solid var(--border-color)" 
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <span className="tag" style={{ backgroundColor: "var(--light-red-bg)", color: "var(--primary-red)", borderColor: "var(--red-border)" }}>
            {announcement.category}
          </span>
          {announcement.isPinned && (
            <span className="badge badge-high">📌 Pinned Notice</span>
          )}
        </div>
        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          📅 {announcement.date}
        </span>
      </div>

      <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "var(--text-main)" }}>
        {announcement.title}
      </h3>

      <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.5", marginBottom: "1rem" }}>
        {announcement.description}
      </p>

      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        borderTop: "1px solid var(--border-light)", 
        paddingTop: "0.75rem", 
        fontSize: "0.8rem",
        color: "var(--text-muted)" 
      }}>
        <span>Issued by: <strong>{announcement.author}</strong></span>
        <span className="badge" style={{ backgroundColor: "var(--bg-card-alt)", color: "var(--text-main)" }}>
          {announcement.tag}
        </span>
      </div>
    </div>
  );
}

export default AnnouncementCard;
