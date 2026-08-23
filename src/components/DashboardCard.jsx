import React from "react";

// DashboardCard Component - Stat metrics with clean card styling
function DashboardCard({ title, value, icon, subtitle, color }) {
  const cardBorderTop = color ? `4px solid ${color}` : "4px solid var(--primary-red)";

  return (
    <div className="card" style={{ borderTop: cardBorderTop }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
        <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
          {title}
        </span>
        <span style={{ fontSize: "1.5rem" }}>{icon}</span>
      </div>

      <div style={{ fontSize: "2rem", fontWeight: "900", color: color || "var(--primary-red)", lineHeight: "1.2" }}>
        {value}
      </div>

      {subtitle && (
        <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}

export default DashboardCard;
