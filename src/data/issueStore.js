// src/data/issueStore.js
// ============================================================================
// UNIFIX - University Campus Grievance & Maintenance Data Store
// Real-time localStorage persistence and state management
// ============================================================================

export const CATEGORIES = [
  "All",
  "Electrical",
  "Plumbing",
  "Internet / Wi-Fi",
  "Classroom & Lab",
  "Hostel & Living",
  "Cleanliness",
  "Infrastructure"
];

export const LOCATIONS = [
  "Computer Science Labs (Block C)",
  "Central Library",
  "Boys Hostel (Block 1 & 2)",
  "Girls Hostel Complex",
  "Main Academic Block A",
  "Campus Cafeteria & Food Court",
  "Mechanical Workshop",
  "Sports Complex & Gym",
  "Auditorium & Seminar Halls"
];

export const PRIORITIES = ["Low", "Medium", "High", "Critical"];

export const STATUSES = ["Submitted", "Under Review", "In Progress", "Resolved"];

// Initial baseline complaints
export const INITIAL_ISSUES = [
  {
    id: "UNIFIX-101",
    title: "Split AC Unit Malfunctioning in Computer Lab 302",
    category: "Electrical",
    location: "Computer Science Labs (Block C)",
    specificLocation: "3rd Floor, Lab 302, Row 4",
    priority: "High",
    status: "In Progress",
    description: "The primary split AC in Lab 302 is making a loud buzzing sound and blowing warm air. During the afternoon practical sessions (2 PM to 5 PM), the lab temperature becomes uncomfortably high for 60 students.",
    reportedBy: "Rahul Sharma",
    rollNumber: "CS-2024-042",
    email: "rahul.s@university.edu",
    date: "2026-08-20",
    upvotes: 28,
    department: "Electrical Maintenance",
    assignedTechnician: "Mr. Rajesh Kumar (Sr. Electrician)",
    comments: [
      { id: 1, author: "Dispatch Desk", role: "admin", text: "Grievance ticket created and assigned to Electrical Maintenance Department.", timestamp: "Aug 20, 2026 • 10:15 AM" },
      { id: 2, author: "Rajesh Kumar", role: "technician", text: "Inspected the unit. Capacitor replacement is required. Parts ordered from campus inventory.", timestamp: "Aug 21, 2026 • 11:30 AM" }
    ]
  },
  {
    id: "UNIFIX-102",
    title: "Wi-Fi Access Point Dropping Connections in Central Library 1st Floor",
    category: "Internet / Wi-Fi",
    location: "Central Library",
    specificLocation: "1st Floor, Periodicals & Reference Section",
    priority: "Medium",
    status: "Under Review",
    description: "Students seated near the reference journals are experiencing frequent Wi-Fi disconnects and high latency (>400ms). Router access point AP-LIB-04 appears to be resetting every 10 minutes.",
    reportedBy: "Ananya Roy",
    rollNumber: "IT-2024-019",
    email: "ananya.r@university.edu",
    date: "2026-08-21",
    upvotes: 34,
    department: "IT Infrastructure Support",
    assignedTechnician: "Network Operations Team",
    comments: [
      { id: 1, author: "IT Helpdesk", role: "admin", text: "Ticket acknowledged. IT Network team reviewing access point telemetry logs.", timestamp: "Aug 21, 2026 • 02:00 PM" }
    ]
  },
  {
    id: "UNIFIX-103",
    title: "Water Cooler Leakage Causing Slippery Floor in Boys Hostel",
    category: "Plumbing",
    location: "Boys Hostel (Block 1 & 2)",
    specificLocation: "Block 1, Ground Floor Water Station",
    priority: "Critical",
    status: "Submitted",
    description: "The commercial RO water cooler drain pipe is cracked and leaking water across the main corridor. This is creating a serious slipping hazard near the staircase.",
    reportedBy: "Vikram Malhotra",
    rollNumber: "ME-2024-088",
    email: "vikram.m@university.edu",
    date: "2026-08-22",
    upvotes: 45,
    department: "Sanitation & Plumbing",
    assignedTechnician: "Pending Dispatch",
    comments: [
      { id: 1, author: "Hostel Warden Office", role: "admin", text: "High priority flag set. Sanitation supervisor alerted for immediate response.", timestamp: "Aug 22, 2026 • 09:10 AM" }
    ]
  },
  {
    id: "UNIFIX-104",
    title: "HDMI Projector Flickering in Academic Hall LH-04",
    category: "Classroom & Lab",
    location: "Main Academic Block A",
    specificLocation: "Lecture Hall LH-04, Podium Projector",
    priority: "Medium",
    status: "In Progress",
    description: "The ceiling-mounted EPSON projector displays intermittent purple lines and cuts out during presentations. Affects daily Morning Operating Systems lectures.",
    reportedBy: "Prof. S. Sengupta",
    rollNumber: "FAC-CS-102",
    email: "sengupta@university.edu",
    date: "2026-08-22",
    upvotes: 19,
    department: "Audio-Visual & Media Cell",
    assignedTechnician: "Media Lab Staff",
    comments: [
      { id: 1, author: "AV Cell", role: "technician", text: "Replacement HDMI cable tested. Wall socket connector being replaced.", timestamp: "Aug 22, 2026 • 04:45 PM" }
    ]
  },
  {
    id: "UNIFIX-105",
    title: "Broken Desks & Detached Wooden Tops in Tutorial Room TR-12",
    category: "Infrastructure",
    location: "Main Academic Block A",
    specificLocation: "2nd Floor, Room TR-12, Rows 3 & 4",
    priority: "Low",
    status: "Resolved",
    description: "Two wooden desks had loose screws and separated wooden tops. Reported to prevent scratches or injury.",
    reportedBy: "Pooja Verma",
    rollNumber: "EC-2024-015",
    email: "pooja.v@university.edu",
    date: "2026-08-19",
    upvotes: 12,
    department: "Carpentry & Infrastructure",
    assignedTechnician: "Campus Carpenter Team",
    comments: [
      { id: 1, author: "Estate Office", role: "admin", text: "Ticket assigned to carpentry crew.", timestamp: "Aug 19, 2026 • 11:00 AM" },
      { id: 2, author: "Estate Office", role: "admin", text: "Desks repaired, tightened and re-varnished. Resolved.", timestamp: "Aug 20, 2026 • 03:30 PM" }
    ]
  }
];

// Campus Departments Directory
export const CAMPUS_DEPARTMENTS = [
  {
    id: "dept-elec",
    name: "Electrical Maintenance",
    head: "Er. Ramesh Verma",
    phone: "Ext. 204 / 011-23456721",
    email: "electrical@university.edu",
    location: "Substation Building, Ground Floor",
    activeTickets: 8,
    slaRate: "94%",
    avgHours: "4.2 hrs",
    status: "Operational"
  },
  {
    id: "dept-plumb",
    name: "Sanitation & Water Works",
    head: "Mr. Suresh Yadav",
    phone: "Ext. 208 / 011-23456722",
    email: "sanitation@university.edu",
    location: "Pump House Annex",
    activeTickets: 5,
    slaRate: "91%",
    avgHours: "3.5 hrs",
    status: "Operational"
  },
  {
    id: "dept-it",
    name: "IT & Network Infrastructure",
    head: "Dr. K. Narayanan",
    phone: "Ext. 301 / 011-23456730",
    email: "it-support@university.edu",
    location: "Computer Center, 2nd Floor",
    activeTickets: 12,
    slaRate: "97%",
    avgHours: "2.1 hrs",
    status: "Operational"
  },
  {
    id: "dept-infra",
    name: "Civil & Carpentry Works",
    head: "Mr. Baljit Singh",
    phone: "Ext. 115 / 011-23456715",
    email: "estate.civil@university.edu",
    location: "Estate Office, Workshop Block",
    activeTickets: 6,
    slaRate: "89%",
    avgHours: "6.8 hrs",
    status: "Operational"
  },
  {
    id: "dept-av",
    name: "Audio-Visual & Smart Classrooms",
    head: "Ms. Sunita Rao",
    phone: "Ext. 402 / 011-23456740",
    email: "av-cell@university.edu",
    location: "Auditorium Control Booth",
    activeTickets: 4,
    slaRate: "96%",
    avgHours: "1.8 hrs",
    status: "Operational"
  },
  {
    id: "dept-hostel",
    name: "Hostel Facilities & Living Care",
    head: "Chief Warden Office",
    phone: "Ext. 500 / 011-23456750",
    email: "hostelcare@university.edu",
    location: "Central Hostel Admin Office",
    activeTickets: 14,
    slaRate: "88%",
    avgHours: "5.4 hrs",
    status: "High Load"
  }
];

// Official Campus Maintenance Bulletins & Announcements
export const CAMPUS_ANNOUNCEMENTS = [
  {
    id: "ANN-2026-04",
    title: "Scheduled High-Voltage Transformer Maintenance (Academic Block A & C)",
    category: "Electrical Outage",
    date: "August 24, 2026",
    time: "06:00 AM – 08:30 AM",
    urgency: "High",
    description: "Preventative servicing of the primary 11kV step-down transformer will occur early morning. Backup diesel generators will power essential labs during this window.",
    department: "Electrical Maintenance Department"
  },
  {
    id: "ANN-2026-03",
    title: "Routine Overhead Water Tank Chlorination & Cleaning (Hostel Blocks 1 & 2)",
    category: "Water Works",
    date: "August 25, 2026",
    time: "10:00 AM – 02:00 PM",
    urgency: "Medium",
    description: "Annual hygiene certification and sanitization of central overhead reservoirs. Water supply will remain paused for 4 hours.",
    department: "Sanitation & Water Works"
  },
  {
    id: "ANN-2026-02",
    title: "Campus-Wide Wi-Fi 6 Access Point Firmware Rollout",
    category: "IT Network",
    date: "August 26, 2026",
    time: "11:00 PM – 01:00 AM",
    urgency: "Low",
    description: "Overnight network upgrades to increase throughput across Central Library, Student Center, and Cafeteria hotspots.",
    department: "IT Infrastructure Support"
  }
];

// Campus FAQs & Helpdesk
export const CAMPUS_FAQS = [
  {
    id: 1,
    category: "Reporting Issues",
    question: "How long does it typically take for a reported issue to be acknowledged?",
    answer: "Most campus tickets are reviewed and dispatched to the corresponding department within 2 to 4 business hours. Urgent critical issues (water leaks, power hazards) trigger immediate emergency alerts."
  },
  {
    id: 2,
    category: "Priority & Upvoting",
    question: "What does the 'Upvote' button do?",
    answer: "Upvoting allows other students and faculty in the same area to verify that an issue affects multiple people. Highly upvoted tickets are automatically highlighted on the supervisor dispatch queue."
  },
  {
    id: 3,
    category: "Emergency Hazards",
    question: "What should I do in case of an acute campus emergency (fire, sparking wires, major gas leak)?",
    answer: "Do not wait for standard ticket processing. Immediately dial the 24/7 Campus Control Room at Ext. 100 or 011-23456789."
  },
  {
    id: 4,
    category: "Tracking Status",
    question: "How can I track the resolution progress of my submitted complaint?",
    answer: "Every grievance is assigned a unique tracking ID (e.g. UNIFIX-101). You can use the Quick Track search bar or navigate to 'Explore Complaints' to view real-time technician remarks and status stages."
  }
];

const STORAGE_KEY = "unifix_active_issues";

/**
 * Retrieve all issues from LocalStorage or initialize with default sample data
 */
export function getStoredIssues() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    console.error("Error loading issues from localStorage:", err);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ISSUES));
  return INITIAL_ISSUES;
}

/**
 * Save a new issue to LocalStorage
 */
export function saveNewIssue(newIssueData) {
  const currentIssues = getStoredIssues();
  const nextIdNumber = 100 + currentIssues.length + 1;
  const createdIssue = {
    id: `UNIFIX-${nextIdNumber}`,
    title: newIssueData.title,
    category: newIssueData.category || "Infrastructure",
    location: newIssueData.location || LOCATIONS[0],
    specificLocation: newIssueData.specificLocation || "Campus premises",
    priority: newIssueData.priority || "Medium",
    status: "Submitted",
    description: newIssueData.description,
    reportedBy: newIssueData.reportedBy || "Campus Member",
    rollNumber: newIssueData.rollNumber || "UNREGISTERED",
    email: newIssueData.email || "user@university.edu",
    date: new Date().toISOString().split("T")[0],
    upvotes: 1,
    department: getDepartmentForCategory(newIssueData.category),
    assignedTechnician: "Under Department Review",
    comments: [
      {
        id: Date.now(),
        author: "Central Dispatch",
        role: "admin",
        text: "Complaint registered successfully into the campus grievance ledger.",
        timestamp: "Just now"
      }
    ]
  };

  const updatedList = [createdIssue, ...currentIssues];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return { createdIssue, updatedList };
}

/**
 * Toggle upvote count for a given issue
 */
export function toggleUpvote(issueId) {
  const currentIssues = getStoredIssues();
  const updatedList = currentIssues.map((issue) => {
    if (issue.id === issueId) {
      return { ...issue, upvotes: (issue.upvotes || 0) + 1 };
    }
    return issue;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return updatedList;
}

/**
 * Add a comment or remark to an issue
 */
export function addCommentToIssue(issueId, commentText, authorName = "Student") {
  const currentIssues = getStoredIssues();
  const updatedList = currentIssues.map((issue) => {
    if (issue.id === issueId) {
      const newComment = {
        id: Date.now(),
        author: authorName,
        role: "student",
        text: commentText,
        timestamp: "Just now"
      };
      return {
        ...issue,
        comments: [...(issue.comments || []), newComment]
      };
    }
    return issue;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return updatedList;
}

/**
 * Update the status of an issue
 */
export function updateIssueStatus(issueId, newStatus) {
  const currentIssues = getStoredIssues();
  const updatedList = currentIssues.map((issue) => {
    if (issue.id === issueId) {
      const statusComment = {
        id: Date.now(),
        author: "Facilities Supervisor",
        role: "admin",
        text: `Work order status updated to: "${newStatus}"`,
        timestamp: "Just now"
      };
      return {
        ...issue,
        status: newStatus,
        comments: [...(issue.comments || []), statusComment]
      };
    }
    return issue;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return updatedList;
}

/**
 * Reset local storage to initial dataset
 */
export function resetToDefaultIssues() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ISSUES));
  return INITIAL_ISSUES;
}

/**
 * Helper to map issue categories to campus departments
 */
export function getDepartmentForCategory(category) {
  switch (category) {
    case "Electrical":
      return "Electrical Maintenance";
    case "Plumbing":
      return "Sanitation & Water Works";
    case "Internet / Wi-Fi":
      return "IT & Network Infrastructure";
    case "Classroom & Lab":
      return "Audio-Visual & Smart Classrooms";
    case "Hostel & Living":
      return "Hostel Facilities & Living Care";
    case "Cleanliness":
      return "Housekeeping & Hygiene Cell";
    default:
      return "Civil & Carpentry Works";
  }
}
