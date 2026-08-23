import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  getStoredComplaints, 
  saveComplaints, 
  categories, 
  locationsList 
} from "../data/sampleData";
import ComplaintCard from "../components/ComplaintCard";
import StatusBadge from "../components/StatusBadge";

function IssueExplorer() {
  const [complaints, setComplaints] = useState(getStoredComplaints());
  
  // Filter and Sort states using basic useState
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest"); // 'newest', 'upvotes', 'priority'
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'table'

  // Handle Upvotes
  const handleUpvote = (complaintId, newCount) => {
    const updated = complaints.map((c) =>
      c.id === complaintId ? { ...c, upvotes: newCount } : c
    );
    setComplaints(updated);
    saveComplaints(updated);
  };

  // Reset Filters Function
  const handleResetFilters = () => {
    setSearchTerm("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setLocationFilter("All");
    setPriorityFilter("All");
    setSortBy("newest");
  };

  // JavaScript Filtering & Searching (.filter())
  let filteredComplaints = complaints.filter((item) => {
    // 1. Search Query Match
    const q = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);

    // 2. Category Filter
    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;

    // 3. Status Filter
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    // 4. Location Filter
    const matchesLocation =
      locationFilter === "All" || item.location === locationFilter;

    // 5. Priority Filter
    const matchesPriority =
      priorityFilter === "All" || item.priority === priorityFilter;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus &&
      matchesLocation &&
      matchesPriority
    );
  });

  // JavaScript Sorting (.sort())
  filteredComplaints.sort((a, b) => {
    if (sortBy === "upvotes") {
      return (b.upvotes || 0) - (a.upvotes || 0);
    }
    if (sortBy === "priority") {
      const priorityOrder = { High: 3, Medium: 2, Low: 1 };
      return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
    }
    // Default newest (by date or ID)
    return new Date(b.date) - new Date(a.date);
  });

  return (
    <div className="explorer-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Issue Explorer</span>
            </div>
            <h1 className="page-title">Campus Issue Explorer</h1>
            <p className="page-subtitle">
              Browse, filter, and upvote student-reported campus problems in real-time.
            </p>
          </div>

          <Link to="/report" className="btn btn-primary">
            ➕ Report New Issue
          </Link>
        </div>
      </section>

      <div className="container">
        {/* Comprehensive Filter Bar (JavaScript Controlled) */}
        <div className="filter-bar">
          {/* Search Input */}
          <div className="filter-group" style={{ flex: "2 1 280px" }}>
            <span style={{ fontSize: "1.1rem" }}>🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder="Search by keywords, ID, title, or room..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Dropdown */}
          <div className="filter-group">
            <select
              className="form-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="filter-group">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {/* Location Dropdown */}
          <div className="filter-group">
            <select
              className="form-select"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              <option value="All">All Campus Zones</option>
              {locationsList.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="filter-group">
            <select
              className="form-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Sort: Newest First</option>
              <option value="upvotes">Sort: Most Upvoted 👍</option>
              <option value="priority">Sort: Highest Priority 🚨</option>
            </select>
          </div>
        </div>

        {/* Results Bar & View Toggle */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
          <div style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
            Showing <strong>{filteredComplaints.length}</strong> of <strong>{complaints.length}</strong> campus issues
            {(searchTerm || categoryFilter !== "All" || statusFilter !== "All" || locationFilter !== "All") && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginLeft: "0.75rem" }}
                onClick={handleResetFilters}
              >
                Reset Filters ✕
              </button>
            )}
          </div>

          <div style={{ display: "flex", gap: "0.35rem" }}>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "grid" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setViewMode("grid")}
            >
              ⊞ Grid View
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "table" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setViewMode("table")}
            >
              ☰ Table View
            </button>
          </div>
        </div>

        {/* Conditional Rendering: Empty Results State vs Data Views */}
        {filteredComplaints.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: "4rem 1.5rem" }}>
            <span style={{ fontSize: "3rem" }}>🔍</span>
            <h3 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>No matching issues found</h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
              Try adjusting your search query or reset your category/status filters.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
              Clear All Filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          /* Grid Mode (Mapped Array) */
          <div className="complaints-grid">
            {filteredComplaints.map((complaint) => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onUpvote={handleUpvote}
              />
            ))}
          </div>
        ) : (
          /* Table Mode (Mapped Array) */
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>Issue Title</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Upvotes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredComplaints.map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontWeight: "700", color: "var(--primary-red)" }}>
                        {item.id}
                      </td>
                      <td style={{ fontWeight: "600", maxWidth: "260px" }}>
                        {item.title}
                      </td>
                      <td>
                        <span className="tag">{item.category}</span>
                      </td>
                      <td>{item.location}</td>
                      <td>
                        <StatusBadge priority={item.priority} />
                      </td>
                      <td>
                        <StatusBadge status={item.status} />
                      </td>
                      <td style={{ fontWeight: "700" }}>
                        👍 {item.upvotes || 0}
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "0.4rem" }}>
                          <Link to={`/track?id=${item.id}`} className="btn btn-primary btn-sm">
                            Track
                          </Link>
                          <Link to={`/complaint/${item.id}`} className="btn btn-secondary btn-sm">
                            View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default IssueExplorer;
