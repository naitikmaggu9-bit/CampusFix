# 🏛️ UniFix — Smart Campus Grievance & Maintenance Portal
> **Centralized University Campus Grievance Redressal and Facilities Care System**

---

## 📌 Overview
**UniFix** is an enterprise-grade university facility maintenance and grievance redressal platform. It enables students, faculty, and administrative staff to report infrastructure, electrical, plumbing, sanitation, IT network, and smart-classroom issues in seconds, track real-time technician dispatches, and verify repairs.

---

## 🚀 Key Modules & Architecture

1. **Grievance Registration Desk (`/report`):**
   - Interactive, validated complaint registration with campus block categorization, urgency ranking, and real-time live work order preview.
2. **Campus Complaints Feed (`/issues`):**
   - Public transparency ledger with real-time keyword search, category filtering, priority triage, and student upvoting.
3. **Dynamic Work Order Tracker (`/issue/:id`):**
   - 4-stage resolution stepper (*Submitted* &rarr; *Under Review* &rarr; *In Progress* &rarr; *Resolved*), reporter information, and interactive technician remarks timeline.
4. **Department Directory & Service Desks (`/departments`):**
   - Contact extensions, duty officers, SLA compliance rates, and average turnaround times for all 6 campus maintenance departments.
5. **Campus Maintenance Bulletins (`/announcements`):**
   - Official circulars regarding scheduled power transformer maintenance, water reservoir chlorination, and IT Wi-Fi upgrades.
6. **Support Center & FAQs (`/help`):**
   - Interactive FAQ accordion, 3-tier campus escalation matrix, and direct helpdesk messaging.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Launch development server
npm run dev
```

Open your browser at **`http://localhost:5173/`** (or `http://localhost:5174/`).

---

## 📂 Project Structure

```
UniFix/
├── index.html                           # Semantic HTML5 head, meta tags, and typography
├── src/
│   ├── main.jsx                         # Application root mount
│   ├── App.jsx                          # Main routing & layout configuration
│   ├── index.css                        # Professional University Red & White design system
│   │
│   ├── components/
│   │   ├── Navbar.jsx                   # Top header navigation with live operational status
│   │   ├── Footer.jsx                   # University Estate footer with emergency numbers
│   │   ├── CampusAlertBanner.jsx        # 24/7 Operations bar & emergency dispatch ticker
│   │   ├── QuickTrackWidget.jsx         # Fast ticket lookup & instant status verification
│   │   ├── DepartmentStatusWidget.jsx   # Live operational status of campus service desks
│   │   ├── IssueCard.jsx                # Reusable complaint card with upvotes & details
│   │   ├── StatusBadge.jsx              # Status and priority badge component
│   │   └── StatCard.jsx                 # KPI metrics card component
│   │
│   ├── pages/
│   │   ├── Home.jsx                     # Hero, quick tracker, live stats, workflow & feeds
│   │   ├── ReportIssue.jsx              # Grievance registration form & live preview
│   │   ├── IssueExplorer.jsx            # Complaints registry with search, filters & upvotes
│   │   ├── IssueDetails.jsx             # Dynamic work order view with 4-stage progress tracker
│   │   ├── Departments.jsx              # Campus facilities directory & service desk contacts
│   │   ├── Announcements.jsx            # Scheduled maintenance bulletins & outage notices
│   │   ├── Help.jsx                     # Support center, interactive FAQ accordion & matrix
│   │   └── NotFound.jsx                 # 404 page handler
│   │
│   └── data/
│       └── issueStore.js                # Core campus data store & localStorage persistence
```
