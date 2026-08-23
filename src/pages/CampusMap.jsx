import React, { useState } from "react";
import { Link } from "react-router-dom";
import { campusLocationsData, getStoredComplaints } from "../data/sampleData";

function CampusMap() {
  const [locations] = useState(campusLocationsData);
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [complaints] = useState(getStoredComplaints());

  // Filter complaints related to the selected location
  const locationComplaints = complaints.filter(
    (c) =>
      c.location.toLowerCase().includes(selectedLocation.name.toLowerCase()) ||
      selectedLocation.name.toLowerCase().includes(c.location.toLowerCase())
  );

  return (
    <div className="campus-map-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Campus Map</span>
            </div>
            <h1 className="page-title">Interactive Campus Hotspots Map</h1>
            <p className="page-subtitle">
              Visual campus layout showing grievance density, maintenance hotspots, and active facility repairs.
            </p>
          </div>

          <Link to="/report" className="btn btn-primary">
            ➕ Report Issue in this Area
          </Link>
        </div>
      </section>

      <div className="container">
        {/* Map Legend */}
        <div style={{ 
          display: "flex", 
          gap: "1.5rem", 
          backgroundColor: "var(--bg-card)", 
          padding: "0.85rem 1.25rem", 
          borderRadius: "var(--radius-md)", 
          border: "1px solid var(--border-color)",
          marginBottom: "1.5rem",
          alignItems: "center",
          flexWrap: "wrap",
          fontSize: "0.85rem"
        }}>
          <span style={{ fontWeight: "700" }}>🗺️ Issue Density Legend:</span>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span className="pin-indicator pin-high"></span>
            <span>High Issues (10+ Active)</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span className="pin-indicator pin-medium"></span>
            <span>Medium Issues (5-9 Active)</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span className="pin-indicator pin-low"></span>
            <span>Low Issues (&lt;5 Active)</span>
          </div>
        </div>

        {/* Interactive Map Layout Grid + Detail Sidebar */}
        <div className="campus-map-wrapper">
          {/* Visual Campus Blueprint Grid */}
          <div className="map-grid-container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase" }}>
                🏛️ Main University Campus Layout Blueprint
              </span>
              <span className="badge" style={{ backgroundColor: "var(--bg-card-alt)" }}>
                Click any zone to inspect
              </span>
            </div>

            <div className="campus-zones-grid">
              {locations.map((loc) => {
                const isSelected = selectedLocation && selectedLocation.id === loc.id;
                let pinClass = "pin-low";
                if (loc.statusLevel === "high") pinClass = "pin-high";
                else if (loc.statusLevel === "medium") pinClass = "pin-medium";

                return (
                  <div
                    key={loc.id}
                    className={`map-zone-card ${isSelected ? "selected" : ""}`}
                    onClick={() => setSelectedLocation(loc)}
                  >
                    <div className="zone-header">
                      <span className="zone-name">{loc.name}</span>
                      <span className={`pin-indicator ${pinClass}`}></span>
                    </div>

                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      Zone: <strong>{loc.zone}</strong>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light)", paddingTop: "0.4rem" }}>
                      <span className="badge badge-high" style={{ fontSize: "0.7rem" }}>
                        {loc.openComplaints} Open
                      </span>
                      <span style={{ fontSize: "0.75rem", fontWeight: "700", color: "#16a34a" }}>
                        {loc.resolvedPercentage}% Resolved
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Location Inspection Sidebar (Conditional Rendering) */}
          <div className="map-detail-sidebar">
            {selectedLocation ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <span className="tag" style={{ backgroundColor: "var(--light-red-bg)", color: "var(--primary-red)", fontWeight: "700" }}>
                    {selectedLocation.code}
                  </span>
                  <span className="badge badge-assigned">
                    {selectedLocation.zone}
                  </span>
                </div>

                <h2 style={{ fontSize: "1.35rem", fontWeight: "800", marginBottom: "1rem" }}>
                  {selectedLocation.name}
                </h2>

                {/* Key Stats */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "1.5rem", fontSize: "0.88rem" }}>
                  <div style={{ backgroundColor: "var(--bg-card-alt)", padding: "0.75rem", borderRadius: "var(--radius-sm)" }}>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Active Open Issues</div>
                    <div style={{ fontSize: "1.25rem", fontWeight: "800", color: "var(--primary-red)" }}>
                      {selectedLocation.openComplaints} Complaints
                    </div>
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700", fontSize: "0.82rem" }}>
                      <span>Resolution Rate</span>
                      <span style={{ color: "#16a34a" }}>{selectedLocation.resolvedPercentage}%</span>
                    </div>
                    <div className="progress-bar-container">
                      <div className="progress-fill-green" style={{ width: `${selectedLocation.resolvedPercentage}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Most Frequent Issue Type</div>
                    <strong>{selectedLocation.mostCommonIssue}</strong>
                  </div>

                  <div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Responsible Maintenance Unit</div>
                    <strong>{selectedLocation.department}</strong>
                  </div>
                </div>

                {/* Active issues in this location */}
                <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1rem" }}>
                  <h4 style={{ fontSize: "0.95rem", marginBottom: "0.75rem" }}>
                    Active Issues in this Zone ({locationComplaints.length})
                  </h4>

                  {locationComplaints.length > 0 ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                      {locationComplaints.map((item) => (
                        <div
                          key={item.id}
                          style={{
                            padding: "0.6rem 0.75rem",
                            backgroundColor: "var(--bg-card-alt)",
                            borderRadius: "var(--radius-sm)",
                            fontSize: "0.82rem"
                          }}
                        >
                          <div style={{ fontWeight: "700", color: "var(--text-main)" }}>
                            {item.title}
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.25rem", color: "var(--text-muted)" }}>
                            <span>🆔 {item.id}</span>
                            <Link to={`/track?id=${item.id}`} style={{ fontWeight: "700" }}>
                              Track →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                      No active critical issues reported for this specific area today.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p style={{ color: "var(--text-muted)" }}>Select a zone on the map to inspect.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CampusMap;
