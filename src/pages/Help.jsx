// src/pages/Help.jsx
// Campus Helpdesk, FAQ Accordion & Facilities Guidelines

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CAMPUS_FAQS } from "../data/issueStore";

function Help() {
  const [openFaqId, setOpenFaqId] = useState(1);
  const [inquiryText, setInquiryText] = useState("");
  const [inquiryName, setInquiryName] = useState("");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryText.trim()) return;
    setInquirySubmitted(true);
    setInquiryText("");
  };

  return (
    <div className="help-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header-box">
          <div>
            <span className="section-pill">Campus Support Center</span>
            <h1 className="page-title">Helpdesk, FAQs & Guidelines</h1>
            <p className="page-subtitle">
              Learn how grievance redressal operates, check standard resolution timelines, or submit a general support inquiry.
            </p>
          </div>
          <Link to="/report" className="btn btn-primary">
            + Log a Grievance Ticket
          </Link>
        </div>

        {/* 2-Column Layout */}
        <div className="help-grid">
          {/* LEFT: FAQ Accordion */}
          <div className="faq-section-col">
            <h2 className="help-section-heading">Frequently Asked Questions</h2>
            <div className="faq-accordion-list">
              {CAMPUS_FAQS.map((faq) => (
                <div
                  key={faq.id}
                  className={`faq-item-card ${openFaqId === faq.id ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={openFaqId === faq.id}
                  >
                    <span className="faq-question-text">{faq.question}</span>
                    <span className="faq-toggle-icon">
                      {openFaqId === faq.id ? "−" : "+"}
                    </span>
                  </button>
                  {openFaqId === faq.id && (
                    <div className="faq-answer-content">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Escalation Hierarchy Card */}
            <div className="escalation-hierarchy-box">
              <h3 className="hierarchy-title">🏛️ Campus Resolution Escalation Matrix</h3>
              <div className="hierarchy-steps">
                <div className="hierarchy-step">
                  <span className="step-badge">Level 1</span>
                  <div>
                    <strong>On-Site Duty Technician</strong>
                    <p className="text-muted">Initial inspection & repair within 4 hours</p>
                  </div>
                </div>
                <div className="hierarchy-step">
                  <span className="step-badge">Level 2</span>
                  <div>
                    <strong>Department Assistant Engineer</strong>
                    <p className="text-muted">Escalated if unresolved after 24 hours</p>
                  </div>
                </div>
                <div className="hierarchy-step">
                  <span className="step-badge">Level 3</span>
                  <div>
                    <strong>University Estate Officer / Dean</strong>
                    <p className="text-muted">Institutional review for systemic infrastructure issues</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Quick Help Inquiry Form & Hotlines */}
          <div className="help-sidebar-col">
            <div className="help-inquiry-card">
              <h3 className="inquiry-title">General Facilities Helpdesk</h3>
              <p className="inquiry-sub">
                Have a question regarding campus facility policies or need special access permissions? Leave a query for the estate desk.
              </p>

              {inquirySubmitted ? (
                <div className="inquiry-success-alert">
                  <span>✅</span>
                  <p>Inquiry received! The Estate Management Helpdesk will respond to your registered student email within 1 business day.</p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="inquiry-form">
                  <div className="form-group mb-2">
                    <label className="form-label">Your Name / Roll No</label>
                    <input
                      type="text"
                      className="form-input form-input-sm"
                      placeholder="e.g. Rahul Sharma (CS-2024-042)"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                    />
                  </div>

                  <div className="form-group mb-2">
                    <label className="form-label">Inquiry Message</label>
                    <textarea
                      className="form-textarea form-textarea-sm"
                      rows="4"
                      placeholder="Type your question or request..."
                      value={inquiryText}
                      onChange={(e) => setInquiryText(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-sm w-100">
                    Send Helpdesk Message
                  </button>
                </form>
              )}
            </div>

            {/* Emergency Hotline Card */}
            <div className="emergency-hotlines-card">
              <h3 className="hotlines-heading">🚨 24/7 Campus Dispatch Numbers</h3>
              <ul className="hotlines-list">
                <li><strong>Control Room:</strong> Ext. 100 / 011-23456789</li>
                <li><strong>Electrical Desk:</strong> Ext. 204</li>
                <li><strong>Water & Plumbing:</strong> Ext. 208</li>
                <li><strong>IT Infrastructure:</strong> Ext. 301</li>
                <li><strong>Hostel Warden Care:</strong> Ext. 500</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Help;
