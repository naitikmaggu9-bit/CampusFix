import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getStoredLostFound, saveLostFound, locationsList } from "../data/sampleData";

const LF_CATEGORIES = [
  "All",
  "ID Card",
  "Wallet",
  "Phone",
  "Books",
  "Bag",
  "Keys",
  "Electronics",
  "Other"
];

function LostFound() {
  const [items, setItems] = useState(getStoredLostFound());
  const [activeTab, setActiveTab] = useState("Lost"); // 'Lost' or 'Found'
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal State for adding new item
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("Lost"); // 'Lost' or 'Found'
  
  // New Item Form State
  const [itemName, setItemName] = useState("");
  const [itemCat, setItemCat] = useState("ID Card");
  const [itemLoc, setItemLoc] = useState(locationsList[0]);
  const [itemDesc, setItemDesc] = useState("");
  const [itemContact, setItemContact] = useState("");
  const [itemImage, setItemImage] = useState("");

  // Filter items using JavaScript .filter()
  const filteredItems = items.filter((item) => {
    const matchesTab = item.type === activeTab;
    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);

    return matchesTab && matchesCategory && matchesSearch;
  });

  // Handle Mark as Claimed / Resolved
  const handleMarkClaimed = (id) => {
    const updated = items.map((it) =>
      it.id === id ? { ...it, status: "Resolved" } : it
    );
    setItems(updated);
    saveLostFound(updated);
  };

  // Handle New Item Submission
  const handleCreateItem = (e) => {
    e.preventDefault();
    if (!itemName.trim() || !itemDesc.trim()) return;

    const today = new Date().toISOString().split("T")[0];
    const newItem = {
      id: `LF-${Date.now().toString().slice(-4)}`,
      type: modalType,
      name: itemName.trim(),
      category: itemCat,
      location: itemLoc,
      date: today,
      description: itemDesc.trim(),
      contact: itemContact.trim() || "security@campusfix.edu",
      status: "Open",
      image: itemImage || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80"
    };

    const updated = [newItem, ...items];
    setItems(updated);
    saveLostFound(updated);

    // Reset and close
    setShowModal(false);
    setItemName("");
    setItemDesc("");
    setItemContact("");
    setItemImage("");
  };

  return (
    <div className="lost-found-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Lost & Found Hub</span>
            </div>
            <h1 className="page-title">Campus Lost & Found Hub</h1>
            <p className="page-subtitle">
              Report misplaced student belongings or deposit items found on campus to help them reach their owners.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setModalType("Lost");
                setShowModal(true);
              }}
            >
              📢 Report Lost Item
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setModalType("Found");
                setShowModal(true);
              }}
            >
              🎁 Report Found Item
            </button>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Tab Switcher (Conditional Rendering) */}
        <div className="tabs-nav" style={{ marginBottom: "1.5rem" }}>
          <button
            type="button"
            className={`tab-btn ${activeTab === "Lost" ? "active" : ""}`}
            onClick={() => setActiveTab("Lost")}
          >
            🔍 Lost Items ({items.filter((i) => i.type === "Lost").length})
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "Found" ? "active" : ""}`}
            onClick={() => setActiveTab("Found")}
          >
            🎁 Found Items ({items.filter((i) => i.type === "Found").length})
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="filter-bar">
          <div className="filter-group" style={{ flex: "2 1 280px" }}>
            <span style={{ fontSize: "1.1rem" }}>🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder={`Search ${activeTab.toLowerCase()} items (e.g. calculator, keys, AirPods)...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <select
              className="form-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {LF_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Items Grid (Conditional Rendering & Array .map) */}
        {filteredItems.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: "4rem 1.5rem" }}>
            <span style={{ fontSize: "3rem" }}>📭</span>
            <h3 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>
              No {activeTab.toLowerCase()} items matching your query
            </h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
              Have you lost or found something recently? Create a report to notify fellow students.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setModalType(activeTab);
                setShowModal(true);
              }}
            >
              Post a New {activeTab} Report
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {filteredItems.map((item) => (
              <div key={item.id} className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ height: "180px", position: "relative", overflow: "hidden", backgroundColor: "#e2e8f0" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80";
                    }}
                  />
                  <div style={{ position: "absolute", top: "10px", left: "10px", display: "flex", gap: "0.5rem" }}>
                    <span className="tag" style={{ backgroundColor: "rgba(255, 255, 255, 0.9)" }}>
                      {item.category}
                    </span>
                    <span className={`badge ${item.status === "Resolved" ? "badge-resolved" : "badge-high"}`}>
                      ● {item.status === "Resolved" ? "Returned / Claimed" : "Open"}
                    </span>
                  </div>
                </div>

                <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.35rem" }}>
                    📅 {item.date} • 📍 {item.location}
                  </div>

                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "0.5rem", color: "var(--text-main)" }}>
                    {item.name}
                  </h3>

                  <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "1rem", flex: 1 }}>
                    {item.description}
                  </p>

                  <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.82rem" }}>
                    <span style={{ color: "var(--primary-red)", fontWeight: "600" }}>
                      ✉️ {item.contact}
                    </span>

                    {item.status === "Open" && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleMarkClaimed(item.id)}
                      >
                        ✓ Mark Claimed
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* REPORT LOST/FOUND MODAL (Conditional Rendering) */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>

            <h2 style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>
              {modalType === "Lost" ? "📢 Report a Lost Item" : "🎁 Deposit / Report a Found Item"}
            </h2>
            <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
              Provide accurate details so the item can be matched and returned safely.
            </p>

            <form onSubmit={handleCreateItem}>
              <div className="form-group">
                <label className="form-label" htmlFor="itemName">
                  Item Name / Title <span className="required">*</span>
                </label>
                <input
                  id="itemName"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Casio fx-991CW Calculator or Black Leather Wallet"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="itemCat">
                    Category <span className="required">*</span>
                  </label>
                  <select
                    id="itemCat"
                    className="form-select"
                    value={itemCat}
                    onChange={(e) => setItemCat(e.target.value)}
                  >
                    {LF_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="itemLoc">
                    Campus Location <span className="required">*</span>
                  </label>
                  <select
                    id="itemLoc"
                    className="form-select"
                    value={itemLoc}
                    onChange={(e) => setItemLoc(e.target.value)}
                  >
                    {locationsList.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="itemDesc">
                  Detailed Description & Identifying Marks <span className="required">*</span>
                </label>
                <textarea
                  id="itemDesc"
                  className="form-control"
                  placeholder="Color, brand, distinguishing stickers, contents, or where it was deposited..."
                  value={itemDesc}
                  onChange={(e) => setItemDesc(e.target.value)}
                  required
                  rows="3"
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="itemContact">
                  Contact Email / Phone <span className="required">*</span>
                </label>
                <input
                  id="itemContact"
                  type="text"
                  className="form-control"
                  placeholder="e.g. student@campusfix.edu or Ext. 102"
                  value={itemContact}
                  onChange={(e) => setItemContact(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: "1rem" }}>
                Submit {modalType} Report →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default LostFound;
