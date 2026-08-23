# CAMPUS FIX — Smart Campus Grievance & Improvement Platform
> **Tagline:** *Report. Track. Improve Your Campus.*

A complete, functional, and responsive university maintenance and grievance resolution platform built using **HTML5, Vanilla CSS, JavaScript (ES6+), and Beginner-Level React**.

---

## 🎓 2nd-Year Project Viva & Technical Overview

This project is specifically structured to demonstrate four fundamental concepts of React alongside strong core HTML, CSS, and JavaScript fundamentals:

### The 4 Mandatory React Concepts Demonstrated:
1. **Array `.map()` Syntax:**
   - Used across complaint cards, department metrics, announcements, lost & found items, category filters, statistics counters, and administrative dispatch tables.
2. **Conditional Rendering:**
   - Demonstrating `condition ? <ComponentA /> : <ComponentB />`, active tabs (`activeTab === 'Lost' && ...`), empty state placeholders, stage-by-stage 5-stage progress indicator, and authentication states.
3. **State Management with basic `useState`:**
   - Demonstrating state management for search queries, filter dropdowns, sorting options, interactive upvoting counters, modal open/close dialogs, accordion toggles, poll voting, and form submissions.
4. **React Routing (`react-router-dom`):**
   - Implemented using `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useNavigate`, and `useParams` for 21 clean client-side routes.

---

## 🎨 Design System & Theme: WHITE + RED
- **Primary Color:** University Red (`#dc2626`)
- **Backgrounds:** Clean White (`#ffffff`) and Soft Off-White (`#f8fafc`)
- **Typography:** Modern Inter / System UI with clear visual hierarchy
- **Components:** Status badges, pure CSS progress bars, interactive campus layout map, responsive cards, and accessible forms.

---

## 🚀 How to Run the Project

```bash
# 1. Navigate to the project directory
cd UniFix

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## 🔑 Demo Login Credentials

### Student Portal:
- **Email:** `student@campusfix.com`
- **Password:** `student123`

### Administration Portal:
- **Email:** `admin@campusfix.com`
- **Password:** `admin123`

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx            # Responsive navigation bar with mobile toggle and badges
│   ├── Footer.jsx            # University footer with emergency hotlines
│   ├── ComplaintCard.jsx     # Reusable complaint card with interactive upvote
│   ├── DepartmentCard.jsx    # Department scorecard with resolution progress bar
│   ├── StatusBadge.jsx       # Color-coded semantic status/priority badge
│   ├── AnnouncementCard.jsx  # Campus notice card with pinned tags
│   ├── DashboardCard.jsx     # KPI metric summary card
│   ├── SuccessStoryCard.jsx  # Hall of Improvements Before/After card
│   └── TestimonialCard.jsx   # Student feedback card with star ratings
│
├── pages/
│   ├── Home.jsx              # Hero, stats, 4-step lifecycle, health scorecard, hotspots
│   ├── Login.jsx             # Role-based student/admin authentication
│   ├── Dashboard.jsx         # Student control center, personal complaints, quick actions
│   ├── ReportComplaint.jsx   # Grievance registration form with image preview & ticket generation
│   ├── TrackComplaint.jsx    # 5-stage visual progress tracker with activity remarks
│   ├── IssueExplorer.jsx     # Searchable, filterable complaints feed (Grid/Table view)
│   ├── ComplaintDetails.jsx  # Deep dive view with comment system
│   ├── CampusMap.jsx         # Pure HTML/CSS interactive campus layout & hotspot inspector
│   ├── Departments.jsx       # 8 Department directory with performance metrics
│   ├── CampusAnalytics.jsx   # Category charts, location bars, and status distributions
│   ├── LostFound.jsx         # Lost & Found hub with reporting modals and claim actions
│   ├── Community.jsx         # Interactive student polls and proposal suggestions
│   ├── Announcements.jsx     # Official campus bulletins and emergency circulars
│   ├── HallOfImprovements.jsx# Verified campus transformations & success stories
│   ├── Notifications.jsx     # Real-time status update alerts and unread flags
│   ├── Profile.jsx           # Student profile editor and activity history
│   └── Help.jsx              # Collapsible FAQ accordion and helpdesk ticketing
│
├── admin/
│   ├── AdminDashboard.jsx    # High-priority dispatch queue and administrative KPI overview
│   ├── AdminComplaints.jsx   # Full complaints management table with inline status changers
│   ├── AdminAnalytics.jsx    # SLA compliance rates and backlog velocity
│   └── AdminPerformance.jsx  # Department scorecards and staffing benchmarks
│
├── data/
│   └── sampleData.js         # Preloaded rich datasets & localStorage synchronization
│
├── App.jsx                   # Master routing configuration (21 routes)
├── main.jsx                  # React application root mount
└── index.css                 # Comprehensive White + Red styling system
```

---

## 🛠️ Technology Stack
- **Structure:** HTML5 Semantic Elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<footer>`)
- **Styling:** Vanilla CSS3 (CSS Variables, Flexbox, CSS Grid, Media Queries)
- **Logic:** JavaScript ES6+ (Arrays, Objects, `.map()`, `.filter()`, `.find()`, `.sort()`, `.reduce()`, `localStorage`, Date handling)
- **Framework:** React 19 + `react-router-dom` (Beginner-friendly `useState` and Routing)
