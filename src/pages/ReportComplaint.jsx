import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  categories, 
  priorities, 
  locationsList, 
  getStoredComplaints, 
  saveComplaints, 
  getCurrentUser,
  getStoredNotifications,
  saveNotifications 
} from "../data/sampleData";

function ReportComplaint() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  // Form State using basic useState
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Electrical");
  const [location, setLocation] = useState(locationsList[0]);
  const [specificLocation, setSpecificLocation] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  // Validation and Submission State
  const [errors, setErrors] = useState({});
  const [submittedId, setSubmittedId] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Preset demo images to make it easy for student testing
  const sampleImages = [
    { label: "⚡ Electrical / AC Issue", url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80" },
    { label: "🚰 Plumbing / Water Leak", url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80" },
    { label: "🪑 Broken Furniture / Desk", url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80" },
    { label: "🌐 Wi-Fi / Router Issue", url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80" }
  ];

  // Handle local file image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Form validation function
  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Complaint title is required.";
    } else if (title.trim().length < 6) {
      newErrors.title = "Title must be at least 6 characters long.";
    }

    if (!specificLocation.trim()) {
      newErrors.specificLocation = "Please specify exact room, floor, or landmark.";
    }

    if (!description.trim()) {
      newErrors.description = "Detailed problem description is required.";
    } else if (description.trim().length < 15) {
      newErrors.description = "Description should be at least 15 characters to help technicians understand.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Generate Complaint ID format: CF-2026-XXXXX
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const newId = `CF-2026-${randomNum}`;

    // Map Category to Responsible Department
    let assignedDepartment = "General Maintenance";
    if (category === "Electrical") assignedDepartment = "Electrical Maintenance";
    else if (category === "Internet / Wi-Fi" || category === "Classroom") assignedDepartment = "IT Support & Wi-Fi";
    else if (category === "Plumbing") assignedDepartment = "Sanitation & Plumbing";
    else if (category === "Cleanliness") assignedDepartment = "Housekeeping";
    else if (category === "Infrastructure") assignedDepartment = "Civil & Infrastructure";
    else if (category === "Security" || category === "Parking") assignedDepartment = "Security";
    else if (category === "Hostel") assignedDepartment = "Hostel Administration";
    else if (category === "Library") assignedDepartment = "Library Services";

    // Format current date (YYYY-MM-DD)
    const today = new Date().toISOString().split("T")[0];

    const newComplaint = {
      id: newId,
      title: title.trim(),
      category: category,
      location: location,
      specificLocation: specificLocation.trim(),
      priority: priority,
      description: description.trim(),
      status: "Submitted",
      upvotes: 1,
      date: today,
      department: assignedDepartment,
      assignedTo: "Pending Assignment",
      reportedBy: `${user ? user.name : "Student"} (Roll: ${user ? user.rollNo : "CS22041"})`,
      image: imagePreview || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80",
      comments: [
        { 
          author: "System", 
          text: `Ticket generated successfully and routed to ${assignedDepartment}.`, 
          time: `${today} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` 
        }
      ]
    };

    // Save to localStorage
    const existing = getStoredComplaints();
    const updated = [newComplaint, ...existing];
    saveComplaints(updated);

    // Also add a new notification
    const existingNotifs = getStoredNotifications();
    const newNotif = {
      id: `notif-${Date.now()}`,
      title: "Complaint Lodged Successfully",
      message: `Your ticket ${newId} (${title.trim()}) has been submitted and queued for review.`,
      time: "Just now",
      isRead: false,
      link: `/track?id=${newId}`,
      type: "status"
    };
    saveNotifications([newNotif, ...existingNotifs]);

    setSubmittedId(newId);
    setShowSuccessModal(true);
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(submittedId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="report-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Report Complaint</span>
          </div>
          <h1 className="page-title">Report a Campus Issue</h1>
          <p className="page-subtitle">
            Submit broken infrastructure, maintenance requests, or facility complaints directly to university departments.
          </p>
        </div>
      </section>

      <div className="container" style={{ maxWidth: "800px" }}>
        <div className="card" style={{ padding: "2.25rem" }}>
          <form onSubmit={handleSubmit}>
            {/* 1. Title */}
            <div className="form-group">
              <label className="form-label" htmlFor="title">
                Complaint Title <span className="required">*</span>
              </label>
              <input
                id="title"
                type="text"
                className="form-control"
                placeholder="e.g. Broken Water Tap in Block B Ground Floor Restroom"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              {errors.title && <div className="form-error">⚠️ {errors.title}</div>}
            </div>

            {/* 2. Category and Priority (2-Col Grid) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              <div className="form-group">
                <label className="form-label" htmlFor="category">
                  Issue Category <span className="required">*</span>
                </label>
                <select
                  id="category"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="priority">
                  Urgency / Priority Level <span className="required">*</span>
                </label>
                <select
                  id="priority"
                  className="form-select"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  {priorities.map((p) => (
                    <option key={p} value={p}>
                      {p} Priority
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 3. Location and Specific Room / Spot */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              <div className="form-group">
                <label className="form-label" htmlFor="location">
                  Campus Area / Building <span className="required">*</span>
                </label>
                <select
                  id="location"
                  className="form-select"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  {locationsList.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="specificLocation">
                  Exact Room / Landmark <span className="required">*</span>
                </label>
                <input
                  id="specificLocation"
                  type="text"
                  className="form-control"
                  placeholder="e.g. 2nd Floor, Room 204, Desk 3"
                  value={specificLocation}
                  onChange={(e) => setSpecificLocation(e.target.value)}
                />
                {errors.specificLocation && (
                  <div className="form-error">⚠️ {errors.specificLocation}</div>
                )}
              </div>
            </div>

            {/* 4. Detailed Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="description">
                Problem Description <span className="required">*</span>
              </label>
              <textarea
                id="description"
                className="form-control"
                placeholder="Describe what is broken, when it started happening, and any specific safety hazards..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
              ></textarea>
              {errors.description && (
                <div className="form-error">⚠️ {errors.description}</div>
              )}
            </div>

            {/* 5. Image Upload & Previews */}
            <div className="form-group">
              <label className="form-label">
                Upload Photo Evidence (Optional)
              </label>
              
              <div className="image-dropzone" onClick={() => document.getElementById("fileInput").click()}>
                <div className="dropzone-icon">📷</div>
                <div style={{ fontWeight: "600", fontSize: "0.92rem", color: "var(--text-main)" }}>
                  Click to select an image from your device
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                  Supports JPG, PNG, WEBP (Max 5MB)
                </div>
                <input
                  id="fileInput"
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                />
              </div>

              {/* Quick Preset Images Selector */}
              <div style={{ marginTop: "0.85rem" }}>
                <div style={{ fontSize: "0.78rem", fontWeight: "700", color: "var(--text-muted)", marginBottom: "0.4rem" }}>
                  Or select a sample demo photo:
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {sampleImages.map((sample, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setImagePreview(sample.url)}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Preview Box (Conditional Rendering) */}
              {imagePreview && (
                <div className="image-preview-box">
                  <img src={imagePreview} alt="Complaint Preview" />
                  <button
                    type="button"
                    className="remove-img-btn"
                    onClick={() => setImagePreview("")}
                    title="Remove Image"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
              <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                🚀 Submit Complaint to Administration
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* SUCCESS MODAL (Conditional Rendering) */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ textAlign: "center" }}>
            <div style={{ 
              width: "60px", 
              height: "60px", 
              borderRadius: "var(--radius-full)", 
              backgroundColor: "var(--status-resolved-bg)", 
              color: "var(--status-resolved-text)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              margin: "0 auto 1rem"
            }}>
              ✓
            </div>

            <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
              Complaint Registered Successfully!
            </h2>

            <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", marginBottom: "1.5rem" }}>
              Your issue has been logged into the university dispatch system and assigned a unique tracking ticket.
            </p>

            <div style={{ 
              backgroundColor: "var(--light-red-bg)", 
              border: "2px dashed var(--primary-red)", 
              borderRadius: "var(--radius-md)", 
              padding: "1rem", 
              marginBottom: "1.75rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <div style={{ textAlign: "left" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: "700" }}>
                  Your Complaint ID
                </span>
                <div style={{ fontSize: "1.3rem", fontWeight: "900", color: "var(--primary-red)" }}>
                  {submittedId}
                </div>
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleCopyId}
              >
                {copied ? "Copied! ✓" : "📋 Copy ID"}
              </button>
            </div>

            <div style={{ display: "flex", gap: "0.75rem", flexDirection: "column" }}>
              <Link to={`/track?id=${submittedId}`} className="btn btn-primary btn-block">
                🔍 Track This Complaint Live
              </Link>
              <Link to="/explorer" className="btn btn-secondary btn-block">
                🌐 Browse Public Issue Explorer
              </Link>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setShowSuccessModal(false);
                  setTitle("");
                  setSpecificLocation("");
                  setDescription("");
                  setImagePreview("");
                }}
              >
                ➕ File Another Complaint
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportComplaint;
