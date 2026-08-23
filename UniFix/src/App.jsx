import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Main Student Portal Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ReportComplaint from "./pages/ReportComplaint";
import TrackComplaint from "./pages/TrackComplaint";
import IssueExplorer from "./pages/IssueExplorer";
import ComplaintDetails from "./pages/ComplaintDetails";
import CampusMap from "./pages/CampusMap";
import Departments from "./pages/Departments";
import CampusAnalytics from "./pages/CampusAnalytics";
import LostFound from "./pages/LostFound";
import Community from "./pages/Community";
import Announcements from "./pages/Announcements";
import HallOfImprovements from "./pages/HallOfImprovements";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Help from "./pages/Help";

// Admin Portal Pages
import AdminDashboard from "./admin/AdminDashboard";
import AdminComplaints from "./admin/AdminComplaints";
import AdminAnalytics from "./admin/AdminAnalytics";
import AdminPerformance from "./admin/AdminPerformance";

function App() {
  return (
    <Router>
      {/* Universal Top Navigation */}
      <Navbar />

      {/* Main Routed Content Area */}
      <main className="main-content">
        <Routes>
          {/* Main Public & Student Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/report" element={<ReportComplaint />} />
          <Route path="/track" element={<TrackComplaint />} />
          <Route path="/explorer" element={<IssueExplorer />} />
          <Route path="/complaint/:id" element={<ComplaintDetails />} />
          <Route path="/map" element={<CampusMap />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/analytics" element={<CampusAnalytics />} />
          <Route path="/lost-found" element={<LostFound />} />
          <Route path="/community" element={<Community />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/improvements" element={<HallOfImprovements />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/help" element={<Help />} />

          {/* Administration Control Center Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/complaints" element={<AdminComplaints />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/performance" element={<AdminPerformance />} />

          {/* Fallback route */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Universal University Footer */}
      <Footer />
    </Router>
  );
}

export default App;
