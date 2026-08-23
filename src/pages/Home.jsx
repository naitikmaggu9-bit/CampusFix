// src/pages/Home.jsx
// Professional University Campus Grievance & Maintenance Homepage

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import IssueCard from "../components/IssueCard";
import QuickTrackWidget from "../components/QuickTrackWidget";
import DepartmentStatusWidget from "../components/DepartmentStatusWidget";
import { getStoredIssues, toggleUpvote, CAMPUS_ANNOUNCEMENTS } from "../data/issueStore";

function Home() {
  const [issues, setIssues] = useState([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("All");

  useEffect(() => {
    setIssues(getStoredIssues());
  }, []);

  const handleUpvote = (issueId) => {
    const updated = toggleUpvote(issueId);
    setIssues(updated);
  };

  const totalCount = issues.length;
  const inProgressCount = issues.filter((i) => i.status === "In Progress" || i.status === "Under Review").length;
  const resolvedCount = issues.filter((i) => i.status === "Resolved").length;
  const pendingCount = issues.filter((i) => i.status === "Submitted").length;

  const filteredPreview = activeCategoryFilter === "All"
    ? issues.slice(0, 4)
    : issues.filter((i) => i.category === activeCategoryFilter).slice(0, 4);

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-official-badge">
              <span className="shield-icon">🛡️</span>
              <span>Official Campus Grievance & Maintenance Redressal Portal</span>
            </div>

            <h1 className="hero-title">
              Fast, Transparent <br />
              <span className="text-highlight">Campus Facility Care</span>
            </h1>

            <p className="hero-subtitle">
              UniFix bridges students, faculty, and estate management. Log electrical, plumbing, Wi-Fi, classroom, or hostel issues with instant tracking and verified resolution.
            </p>

            <div className="hero-cta-group">
              <Link to="/report" className="btn btn-primary btn-lg">
                📝 Log a Grievance Ticket
              </Link>
              <Link to="/issues" className="btn btn-outline btn-lg">
                🔍 Explore All Campus Issues ({totalCount})
              </Link>
            </div>

            <div className="hero-trust-badges">
              <span className="trust-item">⚡ 4.2h Average SLA Response</span>
              <span className="trust-item">🔒 Verified Student Tracking</span>
              <span className="trust-item">🏢 6 Active Campus Departments</span>
            </div>
          </div>

          {/* Quick Track Widget in Hero */}
          <div className="hero-side-card">
            <QuickTrackWidget />
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC STATS OVERVIEW */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <StatCard
              title="Total Logged Grievances"
              value={totalCount}
              icon="📋"
              subtitle="Registered across all campus blocks"
              colorClass="stat-blue"
            />
            <StatCard
              title="Active Work Orders"
              value={inProgressCount}
              icon="⚡"
              subtitle="Technicians dispatched on-site"
              colorClass="stat-amber"
            />
            <StatCard
              title="Resolved & Verified"
              value={resolvedCount}
              icon="✅"
              subtitle="Successfully inspected and closed"
              colorClass="stat-green"
            />
            <StatCard
              title="New Submissions"
              value={pendingCount}
              icon="⏳"
              subtitle="In supervisor triage queue"
              colorClass="stat-red"
            />
          </div>
        </div>
      </section>

      {/* 3. 4-STEP RESOLUTION LIFECYCLE */}
      <section className="workflow-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-pill">Transparent Workflow</span>
            <h2 className="section-title">How Campus Grievances Are Resolved</h2>
            <p className="section-subtitle">A standardized 4-stage lifecycle from initial report to verified inspection.</p>
          </div>

          <div className="workflow-grid-4">
            <div className="workflow-step-card">
              <div className="step-number">01</div>
              <div className="step-icon">📝</div>
              <h3 className="step-title">1. Ticket Registration</h3>
              <p className="step-desc">
                Submit issue details, exact campus block, and photo evidence. An official Ticket ID is immediately assigned.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-number">02</div>
              <div className="step-icon">🏢</div>
              <h3 className="step-title">2. Department Triage</h3>
              <p className="step-desc">
                The central control desk verifies the complaint and routes it to the specialized facility department.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-number">03</div>
              <div className="step-icon">🛠️</div>
              <h3 className="step-title">3. Technician Dispatch</h3>
              <p className="step-desc">
                Assigned electricians, plumbers, or network engineers perform on-site diagnosis and repair work.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-number">04</div>
              <div className="step-icon">✅</div>
              <h3 className="step-title">4. Closure & Feedback</h3>
              <p className="step-desc">
                Work order is marked resolved, verified by supervisors, and updated on the public student dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIVE DEPARTMENT SERVICE STATUS */}
      <section className="departments-preview-section">
        <div className="container">
          <DepartmentStatusWidget />
        </div>
      </section>

      {/* 5. RECENT CAMPUS GRIEVANCES */}
      <section className="recent-issues-section">
        <div className="container">
          <div className="recent-header">
            <div>
              <span className="section-pill">Public Grievance Feed</span>
              <h2 className="section-title">Recent Campus Complaints</h2>
              <p className="section-subtitle">Real-time issues logged across academic blocks and hostels</p>
            </div>

            <div className="recent-actions">
              <Link to="/issues" className="btn btn-outline">
                Browse All Complaints ({totalCount}) &rarr;
              </Link>
            </div>
          </div>

          {/* Quick Category Filter Pills */}
          <div className="category-filter-bar">
            {["All", "Electrical", "Plumbing", "Internet / Wi-Fi", "Classroom & Lab", "Hostel & Living"].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-pill-btn ${activeCategoryFilter === cat ? "active" : ""}`}
                onClick={() => setActiveCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Issue Cards Grid */}
          <div className="issues-grid">
            {filteredPreview.length > 0 ? (
              filteredPreview.map((issue) => (
                <IssueCard
                  key={issue.id}
                  issue={issue}
                  onUpvote={handleUpvote}
                />
              ))
            ) : (
              <div className="empty-state-box">
                <p>No grievances found under category "{activeCategoryFilter}".</p>
              </div>
            )}
          </div>

          <div className="section-footer-cta text-center">
            <Link to="/report" className="btn btn-primary btn-lg">
              + Have a Problem to Report? Log a Grievance Now
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CAMPUS MAINTENANCE BULLETINS TICKER */}
      <section className="announcements-banner-section">
        <div className="container">
          <div className="announcement-banner-card">
            <div className="announcement-banner-header">
              <span className="banner-icon">📢</span>
              <div>
                <h3 className="banner-title">Scheduled Campus Maintenance Bulletins</h3>
                <p className="banner-sub">Upcoming infrastructure servicing schedules across university premises</p>
              </div>
            </div>

            <div className="announcements-summary-list">
              {CAMPUS_ANNOUNCEMENTS.slice(0, 2).map((ann) => (
                <div key={ann.id} className="ann-summary-item">
                  <span className="ann-badge-pill">{ann.category}</span>
                  <div className="ann-summary-content">
                    <h4>{ann.title}</h4>
                    <span className="ann-time-tag">📅 {ann.date} &bull; ⏰ {ann.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="ann-banner-footer">
              <Link to="/announcements" className="btn btn-light btn-sm">
                View All Maintenance Bulletins &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
