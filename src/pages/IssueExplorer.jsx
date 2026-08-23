// src/pages/IssueExplorer.jsx
// Professional Campus Grievance Explorer & Work Orders Feed

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import IssueCard from "../components/IssueCard";
import { CATEGORIES, STATUSES, PRIORITIES, getStoredIssues, toggleUpvote } from "../data/issueStore";

function IssueExplorer() {
  const [issues, setIssues] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");
  const [sortBy, setSortBy] = useState("recent");

  useEffect(() => {
    setIssues(getStoredIssues());
  }, []);

  const handleUpvote = (issueId) => {
    const updated = toggleUpvote(issueId);
    setIssues(updated);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedStatus("All");
    setSelectedPriority("All");
    setSortBy("recent");
  };

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      searchQuery.trim() === "" ||
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.reportedBy.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || issue.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "All" || issue.status === selectedStatus;

    const matchesPriority =
      selectedPriority === "All" || issue.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
  });

  const sortedIssues = [...filteredIssues].sort((a, b) => {
    if (sortBy === "upvotes") {
      return (b.upvotes || 0) - (a.upvotes || 0);
    }
    if (sortBy === "priority") {
      const priorityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 };
      return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
    }
    return b.id.localeCompare(a.id);
  });

  return (
    <div className="explorer-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header-box">
          <div>
            <span className="section-pill">Public Grievance Registry</span>
            <h1 className="page-title">Explore Campus Complaints</h1>
            <p className="page-subtitle">
              Browse, search, and upvote active campus grievances. Verified complaints with multiple upvotes receive expedited technician dispatch.
            </p>
          </div>
          <div className="page-header-actions">
            <Link to="/report" className="btn btn-primary">
              + Log New Grievance
            </Link>
          </div>
        </div>

        {/* Filter and Search Control Bar */}
        <div className="explorer-control-card">
          {/* Top Search Input */}
          <div className="search-bar-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search by issue title, ticket ID (e.g. UNIFIX-101), location, or reporter..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery("")}
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="filter-pill-row">
            <span className="filter-row-label">Category:</span>
            <div className="pill-scroll-container">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`category-pill-btn ${selectedCategory === category ? "active" : ""}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Dropdown Filters Row */}
          <div className="secondary-filters-row">
            {/* Status Filter */}
            <div className="filter-select-group">
              <label htmlFor="filter-status">Status:</label>
              <select
                id="filter-status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Statuses</option>
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority Filter */}
            <div className="filter-select-group">
              <label htmlFor="filter-priority">Priority:</label>
              <select
                id="filter-priority"
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Priorities</option>
                {PRIORITIES.map((pr) => (
                  <option key={pr} value={pr}>
                    {pr}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Order */}
            <div className="filter-select-group">
              <label htmlFor="filter-sort">Sort By:</label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="recent">Most Recent First</option>
                <option value="upvotes">Most Upvoted First ▲</option>
                <option value="priority">Highest Priority First</option>
              </select>
            </div>

            {/* Clear Filters Button */}
            {(searchQuery || selectedCategory !== "All" || selectedStatus !== "All" || selectedPriority !== "All" || sortBy !== "recent") && (
              <button
                type="button"
                className="btn btn-outline btn-sm clear-filters-btn"
                onClick={handleClearFilters}
              >
                ✕ Clear All Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Counter Bar */}
        <div className="results-count-bar">
          <span className="results-text">
            Showing <strong>{sortedIssues.length}</strong> of <strong>{issues.length}</strong> registered complaints
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
            {selectedStatus !== "All" && ` (${selectedStatus})`}
          </span>
          <span className="upvote-hint-text">
            💡 Click <strong>▲ Upvote</strong> on any card to push it up the supervisor dispatch queue.
          </span>
        </div>

        {/* Dynamic Issues Grid */}
        <div className="issues-grid">
          {sortedIssues.length > 0 ? (
            sortedIssues.map((issue) => (
              <IssueCard
                key={issue.id}
                issue={issue}
                onUpvote={handleUpvote}
              />
            ))
          ) : (
            <div className="empty-results-box">
              <div className="empty-icon">📭</div>
              <h3>No matching complaints found</h3>
              <p>Try adjusting your search keywords or resetting active filters.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleClearFilters}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default IssueExplorer;
