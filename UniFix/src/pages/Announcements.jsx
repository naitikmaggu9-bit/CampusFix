import React, { useState } from "react";
import { Link } from "react-router-dom";
import { announcementsData } from "../data/sampleData";
import AnnouncementCard from "../components/AnnouncementCard";

const ANN_CATEGORIES = [
  "All",
  "Maintenance",
  "IT Support",
  "Campus Life",
  "Academic",
  "Security"
];

function Announcements() {
  const [announcements] = useState(announcementsData);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter announcements using JavaScript .filter()
  const filtered = announcements.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="announcements-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Announcements</span>
            </div>
            <h1 className="page-title">Campus Bulletins & Notices</h1>
            <p className="page-subtitle">
              Official university administration circulars, scheduled utility shutdowns, and maintenance schedules.
            </p>
          </div>

          <Link to="/help" className="btn btn-secondary">
            ❓ Grievance Helpdesk
          </Link>
        </div>
      </section>

      <div className="container">
        {/* Filter and Search Bar */}
        <div className="filter-bar">
          <div className="filter-group" style={{ flex: "2 1 280px" }}>
            <span style={{ fontSize: "1.1rem" }}>🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder="Search circulars by keyword, department, or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {ANN_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Bulletins" : `${cat} Notices`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Announcements Feed (Array .map) */}
        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
            <span style={{ fontSize: "2.5rem" }}>📢</span>
            <h3 style={{ marginTop: "0.75rem", marginBottom: "0.5rem" }}>No notices found</h3>
            <p style={{ color: "var(--text-muted)" }}>
              No official bulletins matched your filter parameters.
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
            {filtered.map((ann) => (
              <AnnouncementCard key={ann.id} announcement={ann} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Announcements;
