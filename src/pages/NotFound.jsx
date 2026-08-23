// src/pages/NotFound.jsx
// 404 Error Page

import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container text-center py-5">
        <div className="not-found-box">
          <div className="error-code">404</div>
          <h1 className="error-title">Page Not Found</h1>
          <p className="error-desc">
            The campus service or grievance route you are trying to access does not exist or may have been moved.
          </p>
          <div className="error-actions">
            <Link to="/" className="btn btn-primary">
              🏠 Back to Home
            </Link>
            <Link to="/issues" className="btn btn-outline">
              📋 Browse Complaints Feed
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
