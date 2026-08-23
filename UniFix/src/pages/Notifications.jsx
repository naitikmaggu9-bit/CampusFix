import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getStoredNotifications, saveNotifications } from "../data/sampleData";

function Notifications() {
  const [notifications, setNotifications] = useState(getStoredNotifications());
  const [filterType, setFilterType] = useState("all"); // 'all' or 'unread'

  // Mark single as read
  const handleMarkAsRead = (id) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    );
    setNotifications(updated);
    saveNotifications(updated);
  };

  // Mark all as read
  const handleMarkAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(updated);
    saveNotifications(updated);
  };

  // Clear all notifications
  const handleClearAll = () => {
    setNotifications([]);
    saveNotifications([]);
  };

  // Filtered notifications
  const displayed = filterType === "unread" 
    ? notifications.filter((n) => !n.isRead) 
    : notifications;

  const unreadTotal = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="notifications-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Notifications</span>
            </div>
            <h1 className="page-title">Notifications & Status Alerts</h1>
            <p className="page-subtitle">
              Stay informed about live complaint status progressions, department assignments, and community upvotes.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            {unreadTotal > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleMarkAllRead}
              >
                ✓ Mark All Read
              </button>
            )}
            {notifications.length > 0 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleClearAll}
              >
                🗑️ Clear All
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="container" style={{ maxWidth: "800px" }}>
        {/* Filter Tabs */}
        <div className="tabs-nav" style={{ marginBottom: "1.5rem" }}>
          <button
            type="button"
            className={`tab-btn ${filterType === "all" ? "active" : ""}`}
            onClick={() => setFilterType("all")}
          >
            All Alerts ({notifications.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${filterType === "unread" ? "active" : ""}`}
            onClick={() => setFilterType("unread")}
          >
            Unread Only ({unreadTotal})
          </button>
        </div>

        {/* Notifications Feed (Conditional Rendering & Map) */}
        {displayed.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: "4rem 1.5rem" }}>
            <span style={{ fontSize: "3rem" }}>🔔</span>
            <h3 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>No notifications to display</h3>
            <p style={{ color: "var(--text-muted)" }}>
              You're all caught up! Updates regarding your submitted tickets will appear here.
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {displayed.map((item) => (
              <div
                key={item.id}
                className="card"
                style={{
                  padding: "1.25rem",
                  backgroundColor: item.isRead ? "var(--bg-card)" : "var(--light-red-bg)",
                  borderLeft: item.isRead ? "1px solid var(--border-color)" : "4px solid var(--primary-red)"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.35rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: "1.2rem" }}>
                      {item.type === "resolved" ? "✅" : item.type === "upvote" ? "👍" : item.type === "announcement" ? "📢" : "⚡"}
                    </span>
                    <h3 style={{ fontSize: "1rem", fontWeight: "700", color: "var(--text-main)" }}>
                      {item.title}
                    </h3>
                  </div>

                  <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    {item.time}
                  </span>
                </div>

                <p style={{ fontSize: "0.9rem", color: "var(--text-main)", marginLeft: "1.7rem", marginBottom: "0.75rem" }}>
                  {item.message}
                </p>

                <div style={{ marginLeft: "1.7rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  {item.link ? (
                    <Link to={item.link} className="btn btn-primary btn-sm">
                      View Update →
                    </Link>
                  ) : <div></div>}

                  {!item.isRead && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleMarkAsRead(item.id)}
                    >
                      Mark as Read
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
