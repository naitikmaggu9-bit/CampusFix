import React from "react";
import { Link } from "react-router-dom";
import { 
  departmentsData, 
  campusLocationsData, 
  announcementsData, 
  successStoriesData, 
  testimonialsData 
} from "../data/sampleData";
import AnnouncementCard from "../components/AnnouncementCard";
import SuccessStoryCard from "../components/SuccessStoryCard";
import TestimonialCard from "../components/TestimonialCard";

// Campus Statistics list - Demonstrating Array .map()
const campusStats = [
  { id: 1, value: "1,250+", label: "Issues Reported", icon: "📋" },
  { id: 2, value: "980+", label: "Issues Resolved", icon: "✅" },
  { id: 3, value: "5,000+", label: "Active Students", icon: "🎓" },
  { id: 4, value: "92%", label: "Resolution Rate", icon: "📈" },
  { id: 5, value: "4.6 / 5", label: "Student Satisfaction", icon: "⭐" },
];

// 4-Step Process list - Demonstrating Array .map()
const processSteps = [
  {
    step: "01",
    title: "Report",
    icon: "📝",
    desc: "Describe the issue, specify category and location, and upload a photo."
  },
  {
    step: "02",
    title: "Track",
    icon: "🔍",
    desc: "Receive a unique Complaint ID and follow transparent 5-stage progress updates."
  },
  {
    step: "03",
    title: "Support",
    icon: "👍",
    desc: "Upvote critical issues reported by peers to escalate urgent campus repairs."
  },
  {
    step: "04",
    title: "Resolve",
    icon: "🛠️",
    desc: "Assigned university departments fix the problem and upload verification."
  }
];

function Home() {
  // Sort top 3 departments by resolution rate using pure JavaScript
  const topDepartments = [...departmentsData]
    .sort((a, b) => b.resolutionRate - a.resolutionRate)
    .slice(0, 3);

  // Take recent 2 success stories and 3 testimonials
  const recentStories = successStoriesData.slice(0, 2);
  const recentTestimonials = testimonialsData.slice(0, 3);
  const recentAnnouncements = announcementsData.slice(0, 3);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-tag">
              🎓 Official Campus Grievance & Facility Portal
            </span>
            <h1 className="hero-heading">
              Fixing Campus Problems, <span className="red-text">Together.</span>
            </h1>
            <p className="hero-subtitle">
              Report campus issues, track their progress in real-time, support important complaints, 
              and help build a better, safer university experience.
            </p>
            <div className="hero-btn-group">
              <Link to="/report" className="btn btn-primary btn-lg">
                📝 Report an Issue
              </Link>
              <Link to="/track" className="btn btn-outline btn-lg">
                🔍 Track Complaint
              </Link>
              <Link to="/explorer" className="btn btn-secondary btn-lg">
                🌐 Explore Issues
              </Link>
            </div>
          </div>

          {/* Hero Live Hotspot Preview Card */}
          <div className="hero-preview-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h3 style={{ fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                📍 Live Campus Hotspots
              </h3>
              <span className="badge badge-high" style={{ animation: "pulse 2s infinite" }}>
                ● Real-time
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {campusLocationsData.slice(0, 4).map((loc) => (
                <div 
                  key={loc.id} 
                  style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "space-between",
                    padding: "0.65rem 0.85rem",
                    backgroundColor: "var(--bg-card-alt)",
                    borderRadius: "var(--radius-md)",
                    fontSize: "0.88rem"
                  }}
                >
                  <span style={{ fontWeight: "600" }}>{loc.name}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      {loc.resolvedPercentage}% resolved
                    </span>
                    <span className="badge badge-high">
                      {loc.openComplaints} open
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "1rem", textAlign: "center" }}>
              <Link to="/map" style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--primary-red)" }}>
                View Interactive Campus Map →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Campus Statistics Grid (Mapped using .map) */}
      <section className="container">
        <div className="stats-grid">
          {campusStats.map((item) => (
            <div key={item.id} className="stat-card">
              <div style={{ fontSize: "1.75rem", marginBottom: "0.35rem" }}>{item.icon}</div>
              <div className="stat-number">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How Campus Fix Works (4 Steps mapped) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How Campus Fix Works</h2>
            <p>A simple, transparent 4-stage grievance resolution process built for students and faculty.</p>
          </div>

          <div className="steps-grid">
            {processSteps.map((step) => (
              <div key={step.step} className="step-card">
                <div className="step-badge">{step.step}</div>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{step.icon}</div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>{step.title}</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Campus Health & Quick KPI Overview */}
      <section className="section section-bg-alt">
        <div className="container">
          <div className="section-header">
            <h2>Campus Health Scorecard</h2>
            <p>Real-time performance indicators measuring university maintenance health.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            <div className="card" style={{ textAlign: "center", borderTop: "4px solid #16a34a" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: "900", color: "#16a34a" }}>94 / 100</div>
              <h3 style={{ fontSize: "1.1rem", marginTop: "0.25rem" }}>Campus Health Score</h3>
              <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>Based on average resolution SLA and student satisfaction index.</p>
            </div>

            <div className="card" style={{ textAlign: "center", borderTop: "4px solid var(--primary-red)" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: "900", color: "var(--primary-red)" }}>92%</div>
              <h3 style={{ fontSize: "1.1rem", marginTop: "0.25rem" }}>Resolution Rate</h3>
              <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>980 out of 1,250 grievances successfully closed this term.</p>
            </div>

            <div className="card" style={{ textAlign: "center", borderTop: "4px solid #2563eb" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: "900", color: "#2563eb" }}>2.8 hrs</div>
              <h3 style={{ fontSize: "1.1rem", marginTop: "0.25rem" }}>Avg. Response Time</h3>
              <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>Average time from student ticket submission to technician dispatch.</p>
            </div>

            <div className="card" style={{ textAlign: "center", borderTop: "4px solid #f59e0b" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: "900", color: "#f59e0b" }}>42</div>
              <h3 style={{ fontSize: "1.1rem", marginTop: "0.25rem" }}>Open Backlog</h3>
              <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>Active issues currently under review or work in progress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Top Performing Departments */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Top Performing Departments</h2>
            <p>Leading campus maintenance teams recognized for fastest resolution times and quality fixes.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {topDepartments.map((dept) => (
              <div key={dept.id} className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: "1.75rem" }}>{dept.icon}</span>
                    <h3 style={{ fontSize: "1.15rem" }}>{dept.name}</h3>
                  </div>
                  <span className="badge badge-resolved">Top Rated</span>
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: "700" }}>
                    <span>Resolution Efficiency</span>
                    <span style={{ color: "var(--primary-red)" }}>{dept.resolutionRate}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-fill-red" style={{ width: `${dept.resolutionRate}%` }}></div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--text-muted)", borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem" }}>
                  <span>Turnaround: <strong>{dept.avgResponseTime}</strong></span>
                  <span>Resolved: <strong>{dept.resolvedComplaints} issues</strong></span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/departments" className="btn btn-secondary">
              View All 8 Departments →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Hall of Improvements (Success Stories Preview) */}
      <section className="section section-bg-alt">
        <div className="container">
          <div className="section-header">
            <h2>Hall of Improvements</h2>
            <p>Real campus problems reported by students that were successfully repaired and resolved.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "1.5rem" }}>
            {recentStories.map((story) => (
              <SuccessStoryCard key={story.id} story={story} />
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/improvements" className="btn btn-primary">
              Explore All Success Stories →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Student Feedback & Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Student Feedback & Experiences</h2>
            <p>What students across engineering, science, and arts departments say about Campus Fix.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {recentTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Announcements Preview */}
      <section className="section section-bg-alt">
        <div className="container">
          <div className="section-header">
            <h2>Latest Campus Bulletins</h2>
            <p>Important maintenance notices, water supply schedules, and administrative announcements.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {recentAnnouncements.map((ann) => (
              <AnnouncementCard key={ann.id} announcement={ann} />
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/announcements" className="btn btn-secondary">
              View All Campus Announcements →
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section className="section" style={{ backgroundColor: "var(--bg-card)", borderTop: "1px solid var(--border-color)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "700px" }}>
          <span style={{ fontSize: "2.5rem" }}>🚨</span>
          <h2 style={{ fontSize: "2.2rem", marginTop: "0.5rem", marginBottom: "0.75rem" }}>
            Something broken on campus?
          </h2>
          <p style={{ fontSize: "1.05rem", color: "var(--text-muted)", marginBottom: "1.75rem" }}>
            Do not let faulty equipment, plumbing leaks, or Wi-Fi dead zones disrupt your education. 
            Report it in under 60 seconds and track the fix!
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/report" className="btn btn-primary btn-lg">
              📝 Report an Issue Now
            </Link>
            <Link to="/track" className="btn btn-outline btn-lg">
              🔍 Track an Existing Issue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
