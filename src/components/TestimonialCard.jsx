import React from "react";

// TestimonialCard Component - Student feedback cards
function TestimonialCard({ testimonial }) {
  // Render star ratings using JavaScript Array.from or repeat
  const stars = "★".repeat(testimonial.rating);

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ color: "#eab308", fontSize: "1.1rem", marginBottom: "0.75rem", letterSpacing: "2px" }}>
        {stars}
      </div>

      <p style={{ fontSize: "0.92rem", fontStyle: "italic", color: "var(--text-main)", marginBottom: "1.25rem", flex: 1, lineHeight: "1.6" }}>
        "{testimonial.quote}"
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem" }}>
        <div style={{ 
          width: "38px", 
          height: "38px", 
          borderRadius: "var(--radius-full)", 
          backgroundColor: "var(--primary-red)", 
          color: "white", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          fontWeight: "700", 
          fontSize: "0.85rem" 
        }}>
          {testimonial.avatar}
        </div>
        <div>
          <div style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--text-main)" }}>
            {testimonial.name}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {testimonial.department} • {testimonial.year}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
