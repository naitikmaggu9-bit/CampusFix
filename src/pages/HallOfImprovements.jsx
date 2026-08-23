import React, { useState } from "react";
import { Link } from "react-router-dom";
import { successStoriesData, departmentsData } from "../data/sampleData";
import SuccessStoryCard from "../components/SuccessStoryCard";

function HallOfImprovements() {
  const [stories] = useState(successStoriesData);
  const [departmentFilter, setDepartmentFilter] = useState("All");

  // Filter stories
  const filtered = stories.filter(
    (s) => departmentFilter === "All" || s.department === departmentFilter
  );

  return (
    <div className="improvements-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Hall of Improvements</span>
            </div>
            <h1 className="page-title">🏆 Campus Hall of Improvements</h1>
            <p className="page-subtitle">
              Celebrating verified campus transformations, resolved infrastructure problems, and facility upgrades.
            </p>
          </div>

          <Link to="/report" className="btn btn-primary">
            📝 Report Another Issue
          </Link>
        </div>
      </section>

      <div className="container">
        {/* Metric Banner */}
        <div style={{ 
          backgroundColor: "var(--light-red-bg)", 
          border: "1px solid var(--red-border)", 
          borderRadius: "var(--radius-lg)", 
          padding: "1.5rem 2rem", 
          marginBottom: "2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.5rem",
          textAlign: "center"
        }}>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "var(--primary-red)" }}>980+</div>
            <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-main)" }}>Issues Fully Resolved</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "#16a34a" }}>10,000+</div>
            <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-main)" }}>Students Positively Impacted</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "#2563eb" }}>45 Days</div>
            <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-main)" }}>Average Project Lifecycle</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: "950", color: "var(--text-main)" }}>100%</div>
            <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-main)" }}>Student Verified Outcomes</div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar" style={{ marginBottom: "2rem" }}>
          <div className="filter-group">
            <span style={{ fontWeight: "700", fontSize: "0.9rem" }}>Filter by Department:</span>
            <select
              className="form-select"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              style={{ maxWidth: "300px" }}
            >
              <option value="All">All Departments</option>
              {departmentsData.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Success Stories Grid (Array .map) */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "2rem" }}>
          {filtered.map((story) => (
            <SuccessStoryCard key={story.id} story={story} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HallOfImprovements;
