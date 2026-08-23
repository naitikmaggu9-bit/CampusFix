import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  getStoredComplaints, 
  saveComplaints, 
  categories, 
  departmentsData 
} from "../data/sampleData";
import StatusBadge from "../components/StatusBadge";

function AdminComplaints() {
  const [complaints, setComplaints] = useState(getStoredComplaints());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [toastMessage, setToastMessage] = useState("");

  // Handle Status Update
  const handleStatusChange = (id, newStatus) => {
    const updated = complaints.map((c) => {
      if (c.id === id) {
        const today = new Date().toISOString().split("T")[0];
        const newLog = {
          author: "Admin",
          text: `Status officially updated to '${newStatus}'.`,
          time: `${today} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
        };
        return {
          ...c,
          status: newStatus,
          comments: [...(c.comments || []), newLog]
        };
      }
      return c;
    });

    setComplaints(updated);
    saveComplaints(updated);
    showToast(`Updated ${id} status to '${newStatus}'`);
  };

  // Handle Priority Update
  const handlePriorityChange = (id, newPriority) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, priority: newPriority } : c
    );
    setComplaints(updated);
    saveComplaints(updated);
    showToast(`Updated ${id} priority to '${newPriority}'`);
  };

  // Handle Department Reassignment
  const handleDeptChange = (id, newDept) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, department: newDept } : c
    );
    setComplaints(updated);
    saveComplaints(updated);
    showToast(`Reassigned ${id} to ${newDept}`);
  };

  // Handle Delete / Archive
  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete ticket ${id}?`)) {
      const updated = complaints.filter((c) => c.id !== id);
      setComplaints(updated);
      saveComplaints(updated);
      showToast(`Complaint ${id} removed from system.`);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  // Filter complaints using JavaScript .filter()
  const filtered = complaints.filter((c) => {
    const q = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q) ||
      (c.reportedBy && c.reportedBy.toLowerCase().includes(q));

    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    const matchesPriority = priorityFilter === "All" || c.priority === priorityFilter;
    const matchesCategory = categoryFilter === "All" || c.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  return (
    <div className="admin-complaints-page">
      {/* Page Header */}
      <section className="page-header" style={{ borderBottom: "2px solid var(--primary-red)" }}>
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/admin">Admin Dashboard</Link>
              <span>/</span>
              <span>Complaints Management</span>
            </div>
            <h1 className="page-title">Grievance Dispatch & Status Center</h1>
            <p className="page-subtitle">
              Update live statuses, reassign department tickets, escalate priorities, and manage student complaints.
            </p>
          </div>

          <Link to="/admin" className="btn btn-secondary">
            ← Back to Admin Console
          </Link>
        </div>
      </section>

      <div className="container">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="toast-msg">
            <span>✅</span> {toastMessage}
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="filter-bar">
          <div className="filter-group" style={{ flex: "2 1 240px" }}>
            <span style={{ fontSize: "1.1rem" }}>🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder="Search by ticket ID, student name, location, or problem..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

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

          <div className="filter-group">
            <select
              className="form-select"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>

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
        </div>

        {/* Results Counter */}
        <div style={{ marginBottom: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
          Showing <strong>{filtered.length}</strong> of <strong>{complaints.length}</strong> complaints
        </div>

        {/* Management Table (Array .map) */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Complaint Title & Location</th>
                  <th>Category</th>
                  <th>Priority Level</th>
                  <th>Assigned Department</th>
                  <th>Current Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    {/* Ticket ID */}
                    <td style={{ fontWeight: "700", color: "var(--primary-red)" }}>
                      {item.id}
                      <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{item.date}</div>
                    </td>

                    {/* Title and Location */}
                    <td style={{ maxWidth: "240px" }}>
                      <strong style={{ display: "block", fontSize: "0.9rem" }}>{item.title}</strong>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                        📍 {item.location}
                      </span>
                    </td>

                    {/* Category */}
                    <td>
                      <span className="tag">{item.category}</span>
                    </td>

                    {/* Priority Change Dropdown */}
                    <td>
                      <select
                        className="form-select"
                        value={item.priority}
                        onChange={(e) => handlePriorityChange(item.id, e.target.value)}
                        style={{ 
                          fontSize: "0.78rem", 
                          padding: "0.3rem 0.5rem",
                          fontWeight: "700",
                          backgroundColor: item.priority === "High" ? "#fee2e2" : item.priority === "Medium" ? "#ffedd5" : "#ecfdf5",
                          color: item.priority === "High" ? "#b91c1c" : item.priority === "Medium" ? "#c2410c" : "#047857"
                        }}
                      >
                        <option value="Low">Low Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="High">High Priority</option>
                      </select>
                    </td>

                    {/* Department Reassign Dropdown */}
                    <td>
                      <select
                        className="form-select"
                        value={item.department}
                        onChange={(e) => handleDeptChange(item.id, e.target.value)}
                        style={{ fontSize: "0.78rem", padding: "0.3rem 0.5rem" }}
                      >
                        {departmentsData.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Live Status Changer Dropdown */}
                    <td>
                      <select
                        className="form-select"
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                        style={{ 
                          fontSize: "0.8rem", 
                          padding: "0.35rem 0.6rem",
                          fontWeight: "700",
                          backgroundColor: item.status === "Resolved" ? "var(--status-resolved-bg)" : "var(--status-review-bg)",
                          color: item.status === "Resolved" ? "var(--status-resolved-text)" : "var(--status-review-text)"
                        }}
                      >
                        <option value="Submitted">1. Submitted</option>
                        <option value="Under Review">2. Under Review</option>
                        <option value="Assigned">3. Assigned</option>
                        <option value="In Progress">4. In Progress</option>
                        <option value="Resolved">5. Resolved</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <Link to={`/track?id=${item.id}`} className="btn btn-secondary btn-sm" title="View Step Tracker">
                          Track
                        </Link>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ color: "#ef4444" }}
                          onClick={() => handleDelete(item.id)}
                          title="Delete / Archive"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminComplaints;
