// src/pages/ReportIssue.jsx
// Professional University Grievance Registration Form

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, LOCATIONS, PRIORITIES, saveNewIssue } from "../data/issueStore";
import StatusBadge from "../components/StatusBadge";

function ReportIssue() {
  const [formData, setFormData] = useState({
    title: "",
    category: "Electrical",
    location: LOCATIONS[0],
    specificLocation: "",
    priority: "Medium",
    description: "",
    reportedBy: "",
    rollNumber: "",
    email: ""
  });

  const [errors, setErrors] = useState({});
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Please provide a concise grievance title.";
    } else if (formData.title.trim().length < 5) {
      newErrors.title = "Title must be at least 5 characters.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Please describe the problem in detail.";
    } else if (formData.description.trim().length < 15) {
      newErrors.description = "Description must be at least 15 characters.";
    }

    if (!formData.reportedBy.trim()) {
      newErrors.reportedBy = "Please enter your name.";
    }

    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = "Please enter your University Roll / Staff ID number.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const { createdIssue } = saveNewIssue(formData);
    setSubmittedTicket(createdIssue);

    setFormData({
      title: "",
      category: "Electrical",
      location: LOCATIONS[0],
      specificLocation: "",
      priority: "Medium",
      description: "",
      reportedBy: "",
      rollNumber: "",
      email: ""
    });
  };

  const handleReportAnother = () => {
    setSubmittedTicket(null);
    setErrors({});
  };

  return (
    <div className="report-issue-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header-box">
          <div>
            <span className="section-pill">Official Grievance Registration</span>
            <h1 className="page-title">Log a Campus Maintenance Grievance</h1>
            <p className="page-subtitle">
              Submit electrical, plumbing, Wi-Fi, HVAC, classroom or hostel maintenance requests directly to University Estate Services.
            </p>
          </div>
          <Link to="/issues" className="btn btn-outline btn-sm">
            &larr; Back to Complaints Feed
          </Link>
        </div>

        {/* Success Alert Banner */}
        {submittedTicket && (
          <div className="submission-success-banner" role="alert">
            <div className="success-icon-badge">✅</div>
            <div className="success-banner-content">
              <h3>Grievance Successfully Registered!</h3>
              <p>
                Your complaint has been logged under Work Order Reference: <strong>{submittedTicket.id}</strong> and routed to <strong>{submittedTicket.department}</strong>.
              </p>
              <div className="success-actions">
                <Link to={`/issue/${submittedTicket.id}`} className="btn btn-primary btn-sm">
                  View Work Order Details &rarr;
                </Link>
                <Link to="/issues" className="btn btn-outline btn-sm">
                  Browse All Complaints
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleReportAnother}
                >
                  + Log Another Grievance
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2-Column Layout */}
        <div className="form-preview-grid">
          {/* LEFT: Controlled Form */}
          <div className="form-card">
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="form-section-heading">1. Grievance Information</h2>

              {/* Title Field */}
              <div className="form-group">
                <label htmlFor="title" className="form-label">
                  Issue Summary / Title <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className={`form-input ${errors.title ? "input-error" : ""}`}
                  placeholder="e.g. Split AC not cooling in Lab 302 / Water cooler pipe leaking in Hostel 2"
                  value={formData.title}
                  onChange={handleInputChange}
                />
                {errors.title && <span className="field-error-msg">{errors.title}</span>}
              </div>

              {/* Category & Priority Row */}
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="category" className="form-label">
                    Category <span className="text-danger">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="priority" className="form-label">
                    Urgency Level <span className="text-danger">*</span>
                  </label>
                  <select
                    id="priority"
                    name="priority"
                    className="form-select"
                    value={formData.priority}
                    onChange={handleInputChange}
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p} Priority
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Location & Specific Location */}
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="location" className="form-label">
                    Campus Block / Zone <span className="text-danger">*</span>
                  </label>
                  <select
                    id="location"
                    name="location"
                    className="form-select"
                    value={formData.location}
                    onChange={handleInputChange}
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="specificLocation" className="form-label">
                    Specific Room / Lab / Floor
                  </label>
                  <input
                    type="text"
                    id="specificLocation"
                    name="specificLocation"
                    className="form-input"
                    placeholder="e.g. 3rd Floor, Lab 302, Row 4"
                    value={formData.specificLocation}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Description Field */}
              <div className="form-group">
                <label htmlFor="description" className="form-label">
                  Detailed Description <span className="text-danger">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  className={`form-textarea ${errors.description ? "input-error" : ""}`}
                  placeholder="Explain the problem clearly, when it started, and any safety or class disruptions caused..."
                  value={formData.description}
                  onChange={handleInputChange}
                ></textarea>
                {errors.description && (
                  <span className="field-error-msg">{errors.description}</span>
                )}
                <small className="field-hint">
                  {formData.description.length} characters entered. (Minimum 15 characters recommended).
                </small>
              </div>

              <h2 className="form-section-heading" style={{ marginTop: "1.5rem" }}>
                2. Reporter Details
              </h2>

              <div className="form-row-3">
                <div className="form-group">
                  <label htmlFor="reportedBy" className="form-label">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="reportedBy"
                    name="reportedBy"
                    className={`form-input ${errors.reportedBy ? "input-error" : ""}`}
                    placeholder="e.g. Rahul Sharma"
                    value={formData.reportedBy}
                    onChange={handleInputChange}
                  />
                  {errors.reportedBy && (
                    <span className="field-error-msg">{errors.reportedBy}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="rollNumber" className="form-label">
                    Roll No / Staff ID <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="rollNumber"
                    name="rollNumber"
                    className={`form-input ${errors.rollNumber ? "input-error" : ""}`}
                    placeholder="e.g. CS-2024-042"
                    value={formData.rollNumber}
                    onChange={handleInputChange}
                  />
                  {errors.rollNumber && (
                    <span className="field-error-msg">{errors.rollNumber}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    University Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="student@university.edu"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Submit Actions */}
              <div className="form-submit-row">
                <button type="submit" className="btn btn-primary btn-lg">
                  🚀 Register Grievance Ticket
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    setFormData({
                      title: "",
                      category: "Electrical",
                      location: LOCATIONS[0],
                      specificLocation: "",
                      priority: "Medium",
                      description: "",
                      reportedBy: "",
                      rollNumber: "",
                      email: ""
                    })
                  }
                >
                  Clear Fields
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT: Live Preview Card */}
          <div className="preview-card-column">
            <div className="live-preview-box">
              <div className="preview-header">
                <span className="preview-title">👁️ Live Ticket Preview</span>
                <span className="preview-tag">Official Work Order</span>
              </div>
              <p className="preview-note">
                Live card preview of how your grievance ticket will appear on the dispatch desk.
              </p>

              <div className="preview-ticket-mock">
                <div className="mock-card-header">
                  <span className="mock-badge">UNIFIX-PREVIEW</span>
                  <span className="category-pill">{formData.category}</span>
                </div>

                <div className="mock-badges-row">
                  <StatusBadge type="priority" value={formData.priority} />
                  <StatusBadge type="status" value="Submitted" />
                </div>

                <h3 className="mock-title">
                  {formData.title.trim() || "Your complaint title will appear here..."}
                </h3>

                <p className="mock-desc">
                  {formData.description.trim() ||
                    "Enter a description on the left to see the live ticket description update in real time..."}
                </p>

                <div className="mock-loc">
                  📍 {formData.location}
                  {formData.specificLocation && ` (${formData.specificLocation})`}
                </div>

                <div className="mock-reporter">
                  👤 Reported by: <strong>{formData.reportedBy || "Campus Member"}</strong>
                  {formData.rollNumber && ` • ID: ${formData.rollNumber}`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportIssue;
