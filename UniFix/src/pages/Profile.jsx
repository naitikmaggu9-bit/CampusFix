import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser, setCurrentUser, getStoredComplaints, getStoredLostFound } from "../data/sampleData";
import ComplaintCard from "../components/ComplaintCard";

function Profile() {
  const [user, setUser] = useState(getCurrentUser());
  const [isEditing, setIsEditing] = useState(false);
  const [complaints] = useState(getStoredComplaints());
  const [lostFound] = useState(getStoredLostFound());

  // Edit form states
  const [name, setName] = useState(user ? user.name : "Rahul Sharma");
  const [email, setEmail] = useState(user ? user.email : "student@campusfix.com");
  const [department, setDepartment] = useState(user ? user.department : "Computer Science & Engineering");
  const [semester, setSemester] = useState(user ? user.semester : "4th Semester");
  const [phone, setPhone] = useState(user ? user.phone : "+91 98765 12345");
  const [successMessage, setSuccessMessage] = useState("");

  const [activeTab, setActiveTab] = useState("myComplaints");

  // Save profile edits
  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updatedUser = {
      ...user,
      name,
      email,
      department,
      semester,
      phone,
      avatar: name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    };

    setUser(updatedUser);
    setCurrentUser(updatedUser);
    setIsEditing(false);
    setSuccessMessage("Profile updated successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  // Student specific activity
  const myComplaints = complaints.filter(
    (c) => c.reportedBy && c.reportedBy.toLowerCase().includes(user.name.toLowerCase().split(" ")[0])
  );
  const displayedComplaints = myComplaints.length > 0 ? myComplaints : complaints.slice(0, 3);

  return (
    <div className="profile-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Student Profile</span>
            </div>
            <h1 className="page-title">Student Profile & Activity</h1>
            <p className="page-subtitle">
              Manage your university contact credentials, active complaints, and participation history.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsEditing(!isEditing)}
          >
            ✏️ {isEditing ? "Cancel Edit" : "Edit Profile Info"}
          </button>
        </div>
      </section>

      <div className="container">
        {/* Success Toast */}
        {successMessage && (
          <div className="toast-msg">
            <span>✅</span> {successMessage}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem", alignItems: "start" }}>
          {/* Left Column: Student Identity Card / Edit Form */}
          <div className="card" style={{ borderTop: "4px solid var(--primary-red)" }}>
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <div style={{ 
                width: "72px", 
                height: "72px", 
                borderRadius: "var(--radius-full)", 
                backgroundColor: "var(--primary-red)", 
                color: "white", 
                fontSize: "1.75rem", 
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem",
                boxShadow: "0 4px 10px rgba(220, 38, 38, 0.3)"
              }}>
                {user ? user.avatar || "RS" : "RS"}
              </div>

              <h2 style={{ fontSize: "1.35rem", fontWeight: "800", color: "var(--text-main)" }}>
                {user ? user.name : "Student Name"}
              </h2>
              <span className="badge badge-assigned" style={{ marginTop: "0.35rem" }}>
                Roll No: {user ? user.rollNo || "CS22041" : "CS22041"}
              </span>
            </div>

            {/* Profile Info View vs Edit Form (Conditional Rendering) */}
            {!isEditing ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontSize: "0.88rem", borderTop: "1px solid var(--border-light)", paddingTop: "1rem" }}>
                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Academic Department</div>
                  <strong>{user ? user.department : "Computer Science"}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Current Term</div>
                  <strong>{user ? user.semester : "4th Semester"} ({user ? user.year : "2nd Year"})</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Institutional Email</div>
                  <strong>{user ? user.email : "student@campusfix.com"}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Mobile Contact</div>
                  <strong>{user ? user.phone : "+91 98765 12345"}</strong>
                </div>

                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>System Role</div>
                  <strong style={{ color: "var(--primary-red)" }}>Verified Student Scholar</strong>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveProfile} style={{ borderTop: "1px solid var(--border-light)", paddingTop: "1rem" }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="dept">Department</label>
                  <input
                    id="dept"
                    type="text"
                    className="form-control"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="sem">Semester</label>
                  <input
                    id="sem"
                    type="text"
                    className="form-control"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="ph">Phone</label>
                  <input
                    id="ph"
                    type="text"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Save Changes
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Student Activity Feed */}
          <div>
            <div className="tabs-nav" style={{ marginBottom: "1.5rem" }}>
              <button
                type="button"
                className={`tab-btn ${activeTab === "myComplaints" ? "active" : ""}`}
                onClick={() => setActiveTab("myComplaints")}
              >
                📋 My Grievance Tickets ({displayedComplaints.length})
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "lostFound" ? "active" : ""}`}
                onClick={() => setActiveTab("lostFound")}
              >
                🎁 Lost & Found Submissions
              </button>
            </div>

            {/* Conditional Rendering of Activity Tabs */}
            {activeTab === "myComplaints" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {displayedComplaints.map((item) => (
                  <div key={item.id} className="card" style={{ padding: "1.25rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span className="tag" style={{ color: "var(--primary-red)", borderColor: "var(--red-border)" }}>
                        🆔 {item.id}
                      </span>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>📅 {item.date}</span>
                    </div>

                    <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.4rem" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                      {item.description}
                    </p>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem" }}>
                      <span>📍 {item.location}</span>
                      <Link to={`/track?id=${item.id}`} className="btn btn-primary btn-sm">
                        Track Live Status →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "lostFound" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {lostFound.slice(0, 3).map((item) => (
                  <div key={item.id} className="card" style={{ padding: "1.25rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span className="badge badge-high">{item.type} Item</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>📅 {item.date}</span>
                    </div>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.4rem" }}>
                      {item.name}
                    </h3>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
