import React, { useState } from "react";
import { Link } from "react-router-dom";
import { departmentsData } from "../data/sampleData";
import DepartmentCard from "../components/DepartmentCard";

function Departments() {
  const [departments] = useState(departmentsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");

  // Filter departments using JavaScript .filter()
  let filtered = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.head.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort departments using JavaScript .sort()
  if (sortOption === "resolution") {
    filtered = [...filtered].sort((a, b) => b.resolutionRate - a.resolutionRate);
  } else if (sortOption === "fastest") {
    filtered = [...filtered].sort((a, b) => parseFloat(a.avgResponseTime) - parseFloat(b.avgResponseTime));
  } else if (sortOption === "openIssues") {
    filtered = [...filtered].sort((a, b) => b.openComplaints - a.openComplaints);
  }

  return (
    <div className="departments-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Departments</span>
            </div>
            <h1 className="page-title">Campus Maintenance Departments</h1>
            <p className="page-subtitle">
              Overview of university administrative departments, response service level agreements (SLAs), and contacts.
            </p>
          </div>

          <Link to="/report" className="btn btn-primary">
            📝 Report Issue to a Department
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
              placeholder="Search by department name, code (e.g. IT, ELEC), or lead officer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <select
              className="form-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default">Sort: Default Order</option>
              <option value="resolution">Sort: Highest Resolution Rate 🏆</option>
              <option value="fastest">Sort: Fastest Response Time ⚡</option>
              <option value="openIssues">Sort: Most Active Issues 📋</option>
            </select>
          </div>
        </div>

        {/* Summary Stats Bar */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: "1rem", 
          marginBottom: "2rem" 
        }}>
          <div className="card" style={{ padding: "1rem", textAlign: "center" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "var(--primary-red)" }}>8</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Active Departments</div>
          </div>
          <div className="card" style={{ padding: "1rem", textAlign: "center" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "#16a34a" }}>93.5%</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Avg. University SLA Rate</div>
          </div>
          <div className="card" style={{ padding: "1rem", textAlign: "center" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "#2563eb" }}>2.7 hrs</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Avg. Dispatch Time</div>
          </div>
          <div className="card" style={{ padding: "1rem", textAlign: "center" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "var(--text-main)" }}>148</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Total Support Staff</div>
          </div>
        </div>

        {/* Departments Grid (Generated dynamically via .map()) */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
          {filtered.map((dept) => (
            <DepartmentCard key={dept.id} department={dept} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Departments;
