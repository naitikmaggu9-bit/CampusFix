import React from "react";

// StatusBadge Component - Demonstrates conditional rendering with simple CSS classes
function StatusBadge({ status, priority }) {
  // If priority is passed instead of status
  if (priority) {
    let priorityClass = "badge-low";
    if (priority.toLowerCase() === "high") {
      priorityClass = "badge-high";
    } else if (priority.toLowerCase() === "medium") {
      priorityClass = "badge-medium";
    }

    return (
      <span className={`badge ${priorityClass}`}>
        ● {priority} Priority
      </span>
    );
  }

  // Handle status styling
  let badgeClass = "badge-submitted";
  const normalized = status ? status.toLowerCase() : "submitted";

  if (normalized.includes("progress")) {
    badgeClass = "badge-in-progress";
  } else if (normalized.includes("review")) {
    badgeClass = "badge-under-review";
  } else if (normalized.includes("assigned")) {
    badgeClass = "badge-assigned";
  } else if (normalized.includes("resolved")) {
    badgeClass = "badge-resolved";
  }

  return (
    <span className={`badge ${badgeClass}`}>
      {status || "Submitted"}
    </span>
  );
}

export default StatusBadge;
