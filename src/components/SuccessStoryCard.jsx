import React from "react";

// SuccessStoryCard Component - Hall of Improvements cards
function SuccessStoryCard({ story }) {
  return (
    <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ height: "180px", overflow: "hidden", position: "relative" }}>
        <img 
          src={story.image} 
          alt={story.title} 
          style={{ width: "100%", height: "100%", objectFit: "cover" }} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80";
          }}
        />
        <div style={{ position: "absolute", bottom: "10px", right: "10px" }}>
          <span className="badge badge-resolved">
            ✔ Successfully Fixed
          </span>
        </div>
      </div>

      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <span className="tag" style={{ color: "var(--primary-red)", borderColor: "var(--red-border)" }}>
            🏢 {story.department}
          </span>
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {story.resolutionDate}
          </span>
        </div>

        <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "1rem", color: "var(--text-main)" }}>
          {story.title}
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.88rem", marginBottom: "1.25rem" }}>
          <div style={{ backgroundColor: "#fef2f2", padding: "0.6rem 0.8rem", borderRadius: "var(--radius-sm)", borderLeft: "3px solid #ef4444" }}>
            <strong style={{ color: "#991b1b" }}>Problem: </strong>
            <span style={{ color: "#7f1d1d" }}>{story.problem}</span>
          </div>

          <div style={{ backgroundColor: "#f0fdf4", padding: "0.6rem 0.8rem", borderRadius: "var(--radius-sm)", borderLeft: "3px solid #22c55e" }}>
            <strong style={{ color: "#14532d" }}>Action Taken: </strong>
            <span style={{ color: "#166534" }}>{story.actionTaken}</span>
          </div>

          <div style={{ backgroundColor: "#eff6ff", padding: "0.6rem 0.8rem", borderRadius: "var(--radius-sm)", borderLeft: "3px solid #3b82f6" }}>
            <strong style={{ color: "#1e3a8a" }}>Result: </strong>
            <span style={{ color: "#1e40af" }}>{story.result}</span>
          </div>
        </div>

        <div style={{ marginTop: "auto", borderTop: "1px solid var(--border-color)", paddingTop: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "0.82rem", fontWeight: "700", color: "var(--primary-red)" }}>
            🎓 {story.studentsBenefited}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SuccessStoryCard;
