// src/App.jsx
// ============================================================================
// UNIFIX - University Campus Grievance & Maintenance Portal
// Main React Router Application Configuration
// ============================================================================

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Universal Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CampusAlertBanner from "./components/CampusAlertBanner";

// Application Pages
import Home from "./pages/Home";
import ReportIssue from "./pages/ReportIssue";
import IssueExplorer from "./pages/IssueExplorer";
import IssueDetails from "./pages/IssueDetails";
import Departments from "./pages/Departments";
import Announcements from "./pages/Announcements";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      {/* 1. Live Campus 24/7 Operations Bar */}
      <CampusAlertBanner />

      {/* 2. Universal Navigation Header */}
      <Navbar />

      {/* 3. Main Routed Application Content */}
      <main className="main-content">
        <Routes>
          {/* Home Landing Page */}
          <Route path="/" element={<Home />} />

          {/* Issue Explorer & Tracking (Search, Filter, Upvote) */}
          <Route path="/issues" element={<IssueExplorer />} />
          <Route path="/track" element={<Navigate to="/issues" replace />} />
          <Route path="/explorer" element={<Navigate to="/issues" replace />} />

          {/* Grievance Reporting Form */}
          <Route path="/report" element={<ReportIssue />} />

          {/* Dynamic Issue Details Page with URL Param :id */}
          <Route path="/issue/:id" element={<IssueDetails />} />
          <Route path="/complaint/:id" element={<IssueDetails />} />

          {/* Campus Departments Directory */}
          <Route path="/departments" element={<Departments />} />

          {/* Maintenance Bulletins & Scheduled Outages */}
          <Route path="/announcements" element={<Announcements />} />

          {/* Helpdesk, FAQ & Campus Guidelines */}
          <Route path="/help" element={<Help />} />

          {/* 404 Catch-All Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* 4. University Estate Footer */}
      <Footer />
    </Router>
  );
}

export default App;
