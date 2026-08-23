import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  getStoredPolls, 
  savePolls, 
  getStoredSuggestions, 
  saveSuggestions, 
  getStoredComplaints 
} from "../data/sampleData";

function Community() {
  const [polls, setPolls] = useState(getStoredPolls());
  const [suggestions, setSuggestions] = useState(getStoredSuggestions());
  const [complaints] = useState(getStoredComplaints());

  // New Suggestion Form State
  const [sugTitle, setSugTitle] = useState("");
  const [sugCategory, setSugCategory] = useState("Feature Request");
  const [sugDesc, setSugDesc] = useState("");
  const [showSugForm, setShowSugForm] = useState(false);

  // Top upvoted complaints
  const topComplaints = [...complaints]
    .sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0))
    .slice(0, 4);

  // Handle Voting in Poll using pure JavaScript and useState
  const handleVote = (pollId, optionId) => {
    const updatedPolls = polls.map((p) => {
      if (p.id === pollId) {
        // If already voted, ignore
        if (p.userVoted) return p;

        const updatedOptions = p.options.map((opt) => {
          if (opt.id === optionId) {
            return { ...opt, votes: opt.votes + 1 };
          }
          return opt;
        });

        return {
          ...p,
          options: updatedOptions,
          totalVotes: p.totalVotes + 1,
          userVoted: optionId
        };
      }
      return p;
    });

    setPolls(updatedPolls);
    savePolls(updatedPolls);
  };

  // Handle Suggestion Upvote
  const handleSugUpvote = (sugId) => {
    const updated = suggestions.map((s) =>
      s.id === sugId ? { ...s, upvotes: s.upvotes + 1 } : s
    );
    setSuggestions(updated);
    saveSuggestions(updated);
  };

  // Handle Submit Suggestion
  const handleAddSuggestion = (e) => {
    e.preventDefault();
    if (!sugTitle.trim() || !sugDesc.trim()) return;

    const today = new Date().toISOString().split("T")[0];
    const newSug = {
      id: `sug-${Date.now()}`,
      title: sugTitle.trim(),
      author: "Student (You)",
      date: today,
      category: sugCategory,
      upvotes: 1,
      description: sugDesc.trim()
    };

    const updated = [newSug, ...suggestions];
    setSuggestions(updated);
    saveSuggestions(updated);

    setSugTitle("");
    setSugDesc("");
    setShowSugForm(false);
  };

  return (
    <div className="community-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container page-header-flex">
          <div>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Community</span>
            </div>
            <h1 className="page-title">Campus Voice & Student Discussions</h1>
            <p className="page-subtitle">
              Participate in active campus polls, propose infrastructure suggestions, and support peer initiatives.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowSugForm(!showSugForm)}
          >
            💡 {showSugForm ? "Close Form" : "Post a Campus Suggestion"}
          </button>
        </div>
      </section>

      <div className="container">
        {/* Suggestion Form Drawer (Conditional Rendering) */}
        {showSugForm && (
          <div className="card" style={{ marginBottom: "2rem", borderLeft: "4px solid var(--primary-red)" }}>
            <h3 className="card-title" style={{ marginBottom: "1rem" }}>
              💡 Propose a New Campus Improvement Idea
            </h3>
            <form onSubmit={handleAddSuggestion}>
              <div className="form-group">
                <label className="form-label" htmlFor="sugTitle">
                  Idea Title <span className="required">*</span>
                </label>
                <input
                  id="sugTitle"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Install Solar Phone Charging Kiosks in Central Quad"
                  value={sugTitle}
                  onChange={(e) => setSugTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="sugCat">
                  Category
                </label>
                <select
                  id="sugCat"
                  className="form-select"
                  value={sugCategory}
                  onChange={(e) => setSugCategory(e.target.value)}
                >
                  <option value="Feature Request">Feature Request</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Campus Life">Campus Life</option>
                  <option value="Academics">Academics & Library</option>
                  <option value="Sustainability">Green Campus</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="sugDesc">
                  How will this benefit students? <span className="required">*</span>
                </label>
                <textarea
                  id="sugDesc"
                  className="form-control"
                  placeholder="Explain the student need, estimated scope, and expected impact..."
                  value={sugDesc}
                  onChange={(e) => setSugDesc(e.target.value)}
                  required
                  rows="3"
                ></textarea>
              </div>

              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button type="submit" className="btn btn-primary">
                  Publish Suggestion to Community
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowSugForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: "2rem", alignItems: "start" }}>
          {/* Left Column: Polls and Student Suggestions */}
          <div>
            {/* Interactive Campus Polls */}
            <div style={{ marginBottom: "2.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h2 style={{ fontSize: "1.35rem", fontWeight: "800" }}>
                  🗳️ Live Campus Polls
                </h2>
                <span className="badge badge-resolved">Live Voting</span>
              </div>

              {polls.map((poll) => (
                <div key={poll.id} className="poll-card">
                  <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "1rem", color: "var(--text-main)" }}>
                    {poll.question}
                  </h3>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {poll.options.map((opt) => {
                      const percentage = poll.totalVotes > 0 ? Math.round((opt.votes / poll.totalVotes) * 100) : 0;
                      const isVoted = poll.userVoted === opt.id;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`poll-option-btn ${isVoted ? "voted" : ""}`}
                          onClick={() => handleVote(poll.id, opt.id)}
                          disabled={Boolean(poll.userVoted)}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <span>{isVoted ? "✔" : "○"}</span>
                            <span>{opt.text}</span>
                          </div>
                          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "700" }}>
                            {opt.votes} votes ({percentage}%)
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    <span>Total Participants: <strong>{poll.totalVotes} Students</strong></span>
                    {poll.userVoted && <span style={{ color: "#16a34a", fontWeight: "700" }}>Your vote has been recorded ✓</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Student Suggestions Forum */}
            <div>
              <h2 style={{ fontSize: "1.35rem", fontWeight: "800", marginBottom: "1rem" }}>
                💡 Community Improvement Proposals
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {suggestions.map((sug) => (
                  <div key={sug.id} className="card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span className="tag" style={{ color: "var(--primary-red)", borderColor: "var(--red-border)" }}>
                        {sug.category}
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                        📅 {sug.date}
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                      {sug.title}
                    </h3>

                    <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "1rem", lineHeight: "1.6" }}>
                      {sug.description}
                    </p>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem", fontSize: "0.82rem" }}>
                      <span>Proposed by: <strong>{sug.author}</strong></span>
                      <button
                        type="button"
                        className="upvote-btn"
                        onClick={() => handleSugUpvote(sug.id)}
                      >
                        👍 <span>{sug.upvotes} Upvotes</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: High Priority Issues Ticker */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card">
              <h3 className="card-title" style={{ fontSize: "1.05rem", marginBottom: "1rem" }}>
                🔥 Most Supported Issues
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                Campus complaints with the highest student backing requiring priority action.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {topComplaints.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: "0.75rem",
                      backgroundColor: "var(--bg-card-alt)",
                      borderRadius: "var(--radius-md)",
                      fontSize: "0.85rem"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
                      <span style={{ fontWeight: "700", color: "var(--primary-red)" }}>{item.id}</span>
                      <span style={{ fontWeight: "700" }}>👍 {item.upvotes}</span>
                    </div>
                    <div style={{ fontWeight: "600", marginBottom: "0.35rem" }}>{item.title}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "0.78rem" }}>
                      <span>{item.location}</span>
                      <Link to={`/track?id=${item.id}`} style={{ fontWeight: "700" }}>Track →</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Guidelines Card */}
            <div className="card" style={{ backgroundColor: "var(--light-red-bg)", borderColor: "var(--red-border)" }}>
              <h4 style={{ color: "var(--primary-red)", marginBottom: "0.5rem" }}>📜 Student Community Norms</h4>
              <ul style={{ paddingLeft: "1.25rem", fontSize: "0.82rem", color: "var(--text-main)", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <li>Keep discussions focused on campus facilities and student welfare.</li>
                <li>Respect all university maintenance personnel and department officers.</li>
                <li>Avoid duplicate suggestions by searching existing proposals.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Community;
