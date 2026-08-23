// src/components/StatusBadge.jsx
// Concept: Reusable Component & Conditional Rendering (Lectures 25-30)

import React from "react";

/**
 * Reusable badge for displaying Issue Status or Issue Priority
 * @param {string} type - 'status' or 'priority'
 * @param {string} value - e.g. 'In Progress', 'High', 'Submitted'
 */
function StatusBadge({ type = "status", value = "Submitted" }) {
  // Normalize string for class naming
  const normalized = String(value).toLowerCase().replace(/\s+/g, "-");
  
  const getIcon = () => {
    switch (value) {
      case "Submitted": return "📥";
      case "Under Review": return "🔎";
      case "In Progress": return "⚡";
      case "Resolved": return "✅";
      case "Critical": return "🚨";
      case "High": return "🔴";
      case "Medium": return "🟠";
      case "Low": return "🟢";
      default: return "📌";
    }
  };

  return (
    <span className={`badge badge-${type} badge-${type}-${normalized}`}>
      <span className="badge-icon">{getIcon()}</span>
      <span className="badge-text">{value}</span>
    </span>
  );
}

export default StatusBadge;
