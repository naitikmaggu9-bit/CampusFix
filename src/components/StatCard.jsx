// src/components/StatCard.jsx
// Concept: Reusable UI Component & Props (Lectures 25-30)

import React from "react";

function StatCard({ title, value, icon, subtitle, colorClass = "stat-blue" }) {
  return (
    <div className={`stat-card ${colorClass}`}>
      <div className="stat-icon-wrapper">{icon}</div>
      <div className="stat-content">
        <h4 className="stat-title">{title}</h4>
        <div className="stat-value">{value}</div>
        {subtitle && <p className="stat-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}

export default StatCard;
