// src/components/QuickTrackWidget.jsx
// Fast Ticket Lookup & Instant Status Verification

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function QuickTrackWidget() {
  const [ticketIdInput, setTicketIdInput] = useState("");
  const [inputError, setInputError] = useState("");
  const navigate = useNavigate();

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const cleanId = ticketIdInput.trim().toUpperCase();
    if (!cleanId) {
      setInputError("Please enter a Ticket ID (e.g. UNIFIX-101)");
      return;
    }
    // Format to standard UNIFIX-XXX if just numbers entered
    const formattedId = cleanId.startsWith("UNIFIX-")
      ? cleanId
      : `UNIFIX-${cleanId}`;

    setInputError("");
    navigate(`/issue/${formattedId}`);
  };

  return (
    <div className="quick-track-card">
      <div className="quick-track-header">
        <div className="track-icon-badge">🔍</div>
        <div>
          <h3 className="track-title">Quick Ticket Tracker</h3>
          <p className="track-subtitle">Enter your 6-digit grievance reference number</p>
        </div>
      </div>

      <form onSubmit={handleTrackSubmit} className="quick-track-form">
        <div className="track-input-group">
          <input
            type="text"
            className={`track-input ${inputError ? "input-error" : ""}`}
            placeholder="e.g. UNIFIX-101 or 102"
            value={ticketIdInput}
            onChange={(e) => {
              setTicketIdInput(e.target.value);
              if (inputError) setInputError("");
            }}
          />
          <button type="submit" className="btn btn-primary track-btn">
            Track Status &rarr;
          </button>
        </div>
        {inputError && <p className="field-error-msg">{inputError}</p>}
      </form>

      <div className="quick-track-hints">
        <span>Sample tickets:</span>
        <button
          type="button"
          className="hint-pill-btn"
          onClick={() => navigate("/issue/UNIFIX-101")}
        >
          UNIFIX-101 (AC Repair)
        </button>
        <button
          type="button"
          className="hint-pill-btn"
          onClick={() => navigate("/issue/UNIFIX-103")}
        >
          UNIFIX-103 (Hostel Leak)
        </button>
      </div>
    </div>
  );
}

export default QuickTrackWidget;
