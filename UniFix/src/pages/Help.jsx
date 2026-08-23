import React, { useState } from "react";
import { Link } from "react-router-dom";

const FAQ_ITEMS = [
  {
    question: "How do I submit a campus complaint on Campus Fix?",
    answer: "Navigate to the 'Report Issue' page from the top navigation. Fill in the required fields including issue title, category, campus location, specific room number, priority, and problem description. You can also upload a photo of the broken item. Once submitted, you'll receive a unique tracking ID (e.g. CF-2026-00125)."
  },
  {
    question: "How do I track my complaint progress?",
    answer: "Visit the 'Track Complaint' page and enter your unique Complaint ID. The live 5-stage progress indicator will show you the exact status: Submitted → Under Review → Assigned → In Progress → Resolved, along with timestamps and technician remarks."
  },
  {
    question: "Can I upload an image or photo proof with my grievance?",
    answer: "Yes! The complaint submission form allows you to attach JPG, PNG, or WEBP photos. You can also pick from demo presets if testing the platform during presentations."
  },
  {
    question: "How does the upvoting mechanism work?",
    answer: "Students can click the '👍 Support / Upvote' button on any public issue in the Issue Explorer. Issues with high upvotes are automatically flagged as community hotspots, prioritizing them on department dispatch queues."
  },
  {
    question: "How do I report or claim a Lost & Found item?",
    answer: "Visit the 'Lost & Found' section and click 'Report Lost Item' or 'Report Found Item'. Provide identifying details and contact information. Once an item is returned to its rightful owner, you can mark it as 'Claimed/Resolved'."
  },
  {
    question: "Who resolves the reported campus complaints?",
    answer: "Campus Fix routes tickets automatically to 8 specialized university maintenance departments (Electrical Maintenance, IT Support & Wi-Fi, Civil & Infrastructure, Sanitation & Plumbing, Security, Housekeeping, Hostel Administration, and Library Services)."
  },
  {
    question: "What is the expected resolution turnaround time?",
    answer: "Emergency safety and water issues are typically inspected within 2 to 4 hours. General civil and electrical repairs are targeted for completion within 24 to 48 hours according to university SLAs."
  },
  {
    question: "How do I test Admin features during project evaluation?",
    answer: "You can switch to the Admin Portal using the 'Admin Portal' link in the top navigation bar or log in with email: admin@campusfix.com and password: admin123."
  }
];

function Help() {
  const [openIndex, setOpenIndex] = useState(0); // Open first question by default
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState(false);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const handleHelpSubmit = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;
    setSubmittedQuery(true);
    setTimeout(() => {
      setSubmittedQuery(false);
      setTicketSubject("");
      setTicketMessage("");
    }, 4000);
  };

  return (
    <div className="help-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Help & FAQ</span>
            </div>
            <h1 className="page-title">Help Center & Frequently Asked Questions</h1>
            <p className="page-subtitle">
              Learn how Campus Fix works, understand escalation SLAs, or contact the Central Grievance Helpdesk.
            </p>
          </div>

          <Link to="/report" className="btn btn-primary">
            📝 Submit Complaint
          </Link>
        </div>
      </section>

      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: "2rem", alignItems: "start" }}>
          {/* Left Column: FAQ Accordion (Conditional Rendering & Map) */}
          <div>
            <h2 style={{ fontSize: "1.35rem", fontWeight: "800", marginBottom: "1.25rem" }}>
              ❓ Frequently Asked Questions
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={index} className="faq-item">
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => toggleAccordion(index)}
                    >
                      <span>{item.question}</span>
                      <span style={{ color: "var(--primary-red)", fontSize: "1.2rem", fontWeight: "bold" }}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {/* Conditional Rendering of FAQ Answer */}
                    {isOpen && (
                      <div className="faq-answer">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact Helpdesk Form & Emergency Numbers */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Quick Contact Form */}
            <div className="card" style={{ borderTop: "4px solid var(--primary-red)" }}>
              <h3 className="card-title" style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                📩 Contact Campus Helpdesk
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                Have an inquiry about portal policies or need help using Campus Fix?
              </p>

              {submittedQuery ? (
                <div style={{ backgroundColor: "#dcfce7", color: "#166534", padding: "1rem", borderRadius: "var(--radius-md)", fontSize: "0.88rem", fontWeight: "600", textAlign: "center" }}>
                  ✅ Inquiry received! Helpdesk reference #HD-{Math.floor(1000 + Math.random() * 9000)} created.
                </div>
              ) : (
                <form onSubmit={handleHelpSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="subj">Subject / Query Topic</label>
                    <input
                      id="subj"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Question regarding Wi-Fi SLA"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="msg">Detailed Message</label>
                    <textarea
                      id="msg"
                      className="form-control"
                      placeholder="Describe your inquiry..."
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      required
                      rows="3"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    Send Helpdesk Message
                  </button>
                </form>
              )}
            </div>

            {/* Emergency Hotline Card */}
            <div className="card" style={{ backgroundColor: "var(--light-red-bg)", borderColor: "var(--red-border)" }}>
              <h4 style={{ color: "var(--primary-red)", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                🚨 24/7 Campus Emergency Lines
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.85rem" }}>
                <div><strong>Main Security Gate:</strong> +91 98765 00100</div>
                <div><strong>Electrical Emergency:</strong> +91 98765 00101</div>
                <div><strong>Plumbing Breakdown:</strong> +91 98765 00102</div>
                <div><strong>Health Center / Ambulance:</strong> Ext. 404</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Help;
