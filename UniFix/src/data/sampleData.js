// sampleData.js - Preloaded Mock Data and LocalStorage Utilities for CAMPUS FIX

export const categories = [
  "Electrical",
  "Plumbing",
  "Cleanliness",
  "Infrastructure",
  "Internet / Wi-Fi",
  "Classroom",
  "Hostel",
  "Library",
  "Canteen",
  "Security",
  "Parking",
  "Other"
];

export const priorities = ["Low", "Medium", "High"];

export const locationsList = [
  "Main Academic Block",
  "Engineering Block A",
  "Central Library",
  "Computer Center / Labs",
  "Boys Hostel (Block 1 & 2)",
  "Girls Hostel Complex",
  "Campus Cafeteria & Food Court",
  "Sports Complex & Gym",
  "Main Parking & Gate 1",
  "Auditorium & Seminar Halls"
];

// Initial complaints list
export const initialComplaints = [
  {
    id: "CF-2026-00125",
    title: "Air Conditioning unit not working in Computer Lab 302",
    category: "Electrical",
    location: "Computer Center / Labs",
    specificLocation: "3rd Floor, Lab 302, Row 4",
    priority: "High",
    description: "The primary split AC unit in Lab 302 is emitting a humming sound and not cooling. During the 2 PM - 5 PM practical sessions, the lab becomes uncomfortably hot for 60 students.",
    status: "In Progress",
    upvotes: 42,
    date: "2026-08-18",
    department: "Electrical Maintenance",
    assignedTo: "Rajesh Kumar (Senior Technician)",
    reportedBy: "Rahul Sharma (Roll: CS22041)",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "Admin", text: "Assigned to Electrical Department. Technician dispatched.", time: "2026-08-18 11:30 AM" },
      { author: "Rahul Sharma", text: "Thank you for the quick response! Lab temperature is rising.", time: "2026-08-18 01:15 PM" },
      { author: "Rajesh Kumar (Tech)", text: "Compressor capacitor replacement in progress. Expected fix today.", time: "2026-08-19 10:00 AM" }
    ]
  },
  {
    id: "CF-2026-00126",
    title: "Wi-Fi Dead Zone & Dropped Signals in Central Library 1st Floor",
    category: "Internet / Wi-Fi",
    location: "Central Library",
    specificLocation: "1st Floor, Journal & Periodicals Section",
    priority: "Medium",
    description: "Students seated near the reference journals are experiencing frequent Wi-Fi disconnects and high latency (>500ms). Router access point AP-LIB-04 appears to be offline.",
    status: "Under Review",
    upvotes: 38,
    date: "2026-08-19",
    department: "IT Support & Wi-Fi",
    assignedTo: "Network Operations Team",
    reportedBy: "Ananya Roy (Roll: IT22019)",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "Admin", text: "Ticket acknowledged. IT Network engineer reviewing access point logs.", time: "2026-08-19 09:00 AM" }
    ]
  },
  {
    id: "CF-2026-00127",
    title: "Water Cooler Leakage & Stagnant Water in Boys Hostel Block 2",
    category: "Plumbing",
    location: "Boys Hostel (Block 1 & 2)",
    specificLocation: "Block 2, Ground Floor Lobby",
    priority: "High",
    description: "The commercial RO water cooler drain pipe is cracked and overflowing onto the main corridor floor. It is creating a slipping hazard and hygiene concerns.",
    status: "Submitted",
    upvotes: 56,
    date: "2026-08-20",
    department: "Sanitation & Plumbing",
    assignedTo: "Pending Assignment",
    reportedBy: "Vikram Malhotra (Roll: ME22088)",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80",
    comments: []
  },
  {
    id: "CF-2026-00128",
    title: "Broken Bench and Desks in Lecture Hall LH-04",
    category: "Infrastructure",
    location: "Main Academic Block",
    specificLocation: "Room LH-04, 2nd Row Left Side",
    priority: "Low",
    description: "The wooden desk top is detached from the steel frame. Sharp screws are exposed which may cause injury to students during morning lectures.",
    status: "Resolved",
    upvotes: 18,
    date: "2026-08-14",
    department: "Civil & Infrastructure",
    assignedTo: "Civil Carpentry Team",
    reportedBy: "Kavita Nair (Roll: EC22055)",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "Admin", text: "Carpentry team assigned.", time: "2026-08-15 08:30 AM" },
      { author: "Civil Carpentry Team", text: "Desk welded, new top installed and sanded. Resolved.", time: "2026-08-16 04:00 PM" }
    ]
  },
  {
    id: "CF-2026-00129",
    title: "Flickering Overhead LED Lights in Engineering Workshop",
    category: "Electrical",
    location: "Engineering Block A",
    specificLocation: "Mechanical Workshop Bay 3",
    priority: "Medium",
    description: "Two 40W industrial LED bay fixtures are continuously flickering, causing severe eye strain when operating lathe machines and precision tools.",
    status: "Assigned",
    upvotes: 29,
    date: "2026-08-17",
    department: "Electrical Maintenance",
    assignedTo: "Suresh Patil (Electrician)",
    reportedBy: "Rohan Gupta (Roll: ME22012)",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "Admin", text: "Assigned to Bay 3 maintenance supervisor.", time: "2026-08-17 02:00 PM" }
    ]
  },
  {
    id: "CF-2026-00130",
    title: "Washroom Cleanliness and Soap Dispenser Empty on 2nd Floor",
    category: "Cleanliness",
    location: "Main Academic Block",
    specificLocation: "2nd Floor East Wing Restroom",
    priority: "High",
    description: "Sanitizer and soap dispensers have been empty for two days. Floor cleaning required after heavy rainy day foot traffic.",
    status: "In Progress",
    upvotes: 64,
    date: "2026-08-19",
    department: "Housekeeping",
    assignedTo: "Anita Devi (Housekeeping Lead)",
    reportedBy: "Pooja Hegde (Roll: CS22091)",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "Anita Devi", text: "Supplies refilled. Deep sanitization in progress.", time: "2026-08-20 09:30 AM" }
    ]
  },
  {
    id: "CF-2026-00131",
    title: "Faulty HDMI Projector Cable in Seminar Hall 1",
    category: "Classroom",
    location: "Auditorium & Seminar Halls",
    specificLocation: "Seminar Hall 1, Podium A",
    priority: "Medium",
    description: "The HDMI cable at the podium has a loose connector. Presenters' screens keep flickering black every few minutes during guest lectures.",
    status: "Resolved",
    upvotes: 21,
    date: "2026-08-12",
    department: "IT Support & Wi-Fi",
    assignedTo: "AV Support Team",
    reportedBy: "Siddharth Jain (Roll: MBA23004)",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "AV Support Team", text: "New braided 4K HDMI cable and adapter installed at podium.", time: "2026-08-13 11:00 AM" }
    ]
  },
  {
    id: "CF-2026-00132",
    title: "Streetlight Blown Out Near North Gate Parking Area",
    category: "Security",
    location: "Main Parking & Gate 1",
    specificLocation: "North Gate Pathway Pole #8",
    priority: "High",
    description: "The high-intensity LED street light pole near the two-wheeler parking lot is completely dark. Students leaving evening library sessions find the walkway pitch dark.",
    status: "Under Review",
    upvotes: 75,
    date: "2026-08-19",
    department: "Security",
    assignedTo: "Campus Security Patrol",
    reportedBy: "Meera Sen (Roll: EE22045)",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "Security Control", text: "Night patrol increased in the area. Electrical team notified for bulb replacement.", time: "2026-08-19 08:45 PM" }
    ]
  },
  {
    id: "CF-2026-00133",
    title: "Food Court Table Drainage Blockage & Water Accumulation",
    category: "Canteen",
    location: "Campus Cafeteria & Food Court",
    specificLocation: "Outdoor Seating Area Near Juice Counter",
    priority: "Medium",
    description: "Drain near the handwash sinks is clogged with food residue causing water buildup during peak lunchtime hours.",
    status: "Submitted",
    upvotes: 31,
    date: "2026-08-20",
    department: "Sanitation & Plumbing",
    assignedTo: "Pending Assignment",
    reportedBy: "Akash Deep (Roll: CE22030)",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",
    comments: []
  },
  {
    id: "CF-2026-00134",
    title: "Broken Treadmill Belt in Boys Sports Complex Gym",
    category: "Infrastructure",
    location: "Sports Complex & Gym",
    specificLocation: "Cardio Section, Treadmill #3",
    priority: "Low",
    description: "Treadmill belt slips whenever speed exceeds 8 km/h. Requires tension adjustment and lubrication.",
    status: "Resolved",
    upvotes: 15,
    date: "2026-08-10",
    department: "Civil & Infrastructure",
    assignedTo: "Sports Equipment Vendor",
    reportedBy: "Karthik Raja (Roll: ME22067)",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80",
    comments: [
      { author: "Sports Dept", text: "Service technician repaired treadmill drive belt.", time: "2026-08-11 03:00 PM" }
    ]
  }
];

// 8 Campus Departments
export const departmentsData = [
  {
    id: "dept-1",
    name: "Electrical Maintenance",
    code: "ELEC",
    head: "Er. Ramesh Chandra",
    email: "electrical@campusfix.edu",
    phone: "+91 98765 43210",
    icon: "⚡",
    openComplaints: 8,
    resolvedComplaints: 340,
    resolutionRate: 94,
    avgResponseTime: "3.2 hrs",
    status: "Active",
    staffCount: 14,
    description: "Responsible for power distribution, generators, lighting, HVAC, and electrical equipment across all campus blocks."
  },
  {
    id: "dept-2",
    name: "IT Support & Wi-Fi",
    code: "IT",
    head: "Dr. Sandeep Kulkarni",
    email: "itsupport@campusfix.edu",
    phone: "+91 98765 43211",
    icon: "🌐",
    openComplaints: 5,
    resolvedComplaints: 412,
    resolutionRate: 96,
    avgResponseTime: "2.5 hrs",
    status: "Active",
    staffCount: 18,
    description: "Manages campus Wi-Fi network, computer labs, smart podiums, servers, biometric systems, and portal infrastructure."
  },
  {
    id: "dept-3",
    name: "Civil & Infrastructure",
    code: "CIVIL",
    head: "Er. Mahendra Singh",
    email: "infrastructure@campusfix.edu",
    phone: "+91 98765 43212",
    icon: "🏗️",
    openComplaints: 11,
    resolvedComplaints: 285,
    resolutionRate: 88,
    avgResponseTime: "4.1 hrs",
    status: "Active",
    staffCount: 22,
    description: "Oversees structural repairs, classroom furniture, painting, roads, pathways, and civil construction maintenance."
  },
  {
    id: "dept-4",
    name: "Sanitation & Plumbing",
    code: "PLUMB",
    head: "Mr. Balram Yadav",
    email: "plumbing@campusfix.edu",
    phone: "+91 98765 43213",
    icon: "🚰",
    openComplaints: 6,
    resolvedComplaints: 260,
    resolutionRate: 90,
    avgResponseTime: "3.5 hrs",
    status: "Active",
    staffCount: 12,
    description: "Maintains water supply, RO water purification plants, restrooms, pipeline leaks, and campus drainage networks."
  },
  {
    id: "dept-5",
    name: "Security & Surveillance",
    code: "SEC",
    head: "Col. (Retd.) R. V. Pillai",
    email: "security@campusfix.edu",
    phone: "+91 98765 43214",
    icon: "🛡️",
    openComplaints: 3,
    resolvedComplaints: 195,
    resolutionRate: 95,
    avgResponseTime: "1.8 hrs",
    status: "Active",
    staffCount: 30,
    description: "Ensures round-the-clock student safety, CCTV surveillance, gate entry access control, and vehicle parking security."
  },
  {
    id: "dept-6",
    name: "Housekeeping",
    code: "HK",
    head: "Mrs. Shashi Sharma",
    email: "housekeeping@campusfix.edu",
    phone: "+91 98765 43215",
    icon: "🧹",
    openComplaints: 4,
    resolvedComplaints: 380,
    resolutionRate: 97,
    avgResponseTime: "1.5 hrs",
    status: "Active",
    staffCount: 28,
    description: "Handles daily sanitation, classroom dusting, waste segregation, green campus drives, and hygiene audits."
  },
  {
    id: "dept-7",
    name: "Hostel Administration",
    code: "HOSTEL",
    head: "Prof. Arvind Joshi",
    email: "hosteladmin@campusfix.edu",
    phone: "+91 98765 43216",
    icon: "🏢",
    openComplaints: 7,
    resolvedComplaints: 210,
    resolutionRate: 89,
    avgResponseTime: "3.8 hrs",
    status: "Active",
    staffCount: 16,
    description: "Manages student accommodations, mess facilities, laundry rooms, recreational halls, and resident student welfare."
  },
  {
    id: "dept-8",
    name: "Library Services",
    code: "LIB",
    head: "Dr. Nalini Swaminathan",
    email: "library@campusfix.edu",
    phone: "+91 98765 43217",
    icon: "📚",
    openComplaints: 2,
    resolvedComplaints: 160,
    resolutionRate: 98,
    avgResponseTime: "2.0 hrs",
    status: "Active",
    staffCount: 10,
    description: "Maintains digital library systems, reading room climate, book inventory scanners, and quiet study zones."
  }
];

// 8 Campus Map Locations
export const campusLocationsData = [
  {
    id: "loc-1",
    name: "Main Academic Block",
    code: "MAB",
    openComplaints: 12,
    resolvedPercentage: 92,
    mostCommonIssue: "Air Conditioning & Furniture",
    department: "Civil & Electrical Maintenance",
    zone: "North Wing",
    statusLevel: "medium"
  },
  {
    id: "loc-2",
    name: "Computer Center / Labs",
    code: "CCL",
    openComplaints: 8,
    resolvedPercentage: 95,
    mostCommonIssue: "Wi-Fi Connectivity & Software",
    department: "IT Support & Wi-Fi",
    zone: "Central Quad",
    statusLevel: "medium"
  },
  {
    id: "loc-3",
    name: "Central Library",
    code: "LIB",
    openComplaints: 4,
    resolvedPercentage: 98,
    mostCommonIssue: "Reading Light Bulbs & Silence",
    department: "Library Services & Electrical",
    zone: "West Campus",
    statusLevel: "low"
  },
  {
    id: "loc-4",
    name: "Boys Hostel (Block 1 & 2)",
    code: "BH",
    openComplaints: 14,
    resolvedPercentage: 86,
    mostCommonIssue: "Water Pressure & Wi-Fi Range",
    department: "Hostel Admin & Plumbing",
    zone: "East Residential Area",
    statusLevel: "high"
  },
  {
    id: "loc-5",
    name: "Girls Hostel Complex",
    code: "GH",
    openComplaints: 6,
    resolvedPercentage: 94,
    mostCommonIssue: "Laundry Machine Maintenance",
    department: "Hostel Admin & Electrical",
    zone: "South Residential Area",
    statusLevel: "low"
  },
  {
    id: "loc-6",
    name: "Campus Cafeteria & Food Court",
    code: "CAF",
    openComplaints: 5,
    resolvedPercentage: 91,
    mostCommonIssue: "Waste Segregation & Water Coolers",
    department: "Sanitation & Housekeeping",
    zone: "Central Plaza",
    statusLevel: "medium"
  },
  {
    id: "loc-7",
    name: "Sports Complex & Gym",
    code: "SPT",
    openComplaints: 3,
    resolvedPercentage: 96,
    mostCommonIssue: "Court Lighting & Equipment",
    department: "Civil & Infrastructure",
    zone: "South-West Fields",
    statusLevel: "low"
  },
  {
    id: "loc-8",
    name: "Main Parking & Gate 1",
    code: "PKG",
    openComplaints: 7,
    resolvedPercentage: 89,
    mostCommonIssue: "Pathway Streetlights & CCTV",
    department: "Security & Electrical",
    zone: "Main Entrance",
    statusLevel: "medium"
  }
];

// Announcements
export const announcementsData = [
  {
    id: "ann-1",
    title: "Scheduled Water Supply Maintenance in Hostel Blocks 1 & 2",
    date: "August 21, 2026",
    category: "Maintenance",
    author: "Sanitation & Plumbing Dept",
    description: "Water supply will be temporarily halted between 2:00 PM and 5:00 PM tomorrow due to main pipeline valve replacement. Residents are requested to store adequate water.",
    tag: "Urgent",
    isPinned: true
  },
  {
    id: "ann-2",
    title: "High-Speed Wi-Fi 6 Upgrade Across Academic Quad",
    date: "August 19, 2026",
    category: "IT Support",
    author: "IT Network Operations",
    description: "New tri-band Wi-Fi 6 access points have been deployed across 2nd & 3rd floors of Main Academic Block. Students can connect with their student credentials for 200Mbps bandwidth.",
    tag: "Update",
    isPinned: false
  },
  {
    id: "ann-3",
    title: "Annual Campus Cleanliness & Green Drive",
    date: "August 18, 2026",
    category: "Campus Life",
    author: "Student Council & Housekeeping",
    description: "Join the voluntary plastic-free initiative this Saturday at 9:00 AM. Certificate of participation will be provided to all student volunteers.",
    tag: "Event",
    isPinned: false
  },
  {
    id: "ann-4",
    title: "Mid-Term Examination Schedule & Extended Library Hours",
    date: "August 15, 2026",
    category: "Academic",
    author: "Controller of Examinations",
    description: "Central Library reading rooms will remain open 24/7 starting next Monday to support students preparing for upcoming mid-semester examinations.",
    tag: "Notice",
    isPinned: true
  },
  {
    id: "ann-5",
    title: "Electrical Sub-Station Annual Safety Inspection",
    date: "August 12, 2026",
    category: "Maintenance",
    author: "Electrical Maintenance",
    description: "DG set backup power will operate seamlessly during the brief 15-minute load transfer this Sunday at 7:00 AM.",
    tag: "Maintenance",
    isPinned: false
  },
  {
    id: "ann-6",
    title: "Lost Items Weekly Claim Counter at Security Office",
    date: "August 10, 2026",
    category: "Security",
    author: "Chief Security Officer",
    description: "Unclaimed ID cards, keys, and water bottles deposited during July are available for verification and pickup at Gate 1 security desk.",
    tag: "Notice",
    isPinned: false
  }
];

// Lost and Found
export const initialLostFound = [
  {
    id: "LF-01",
    type: "Lost",
    name: "Student ID Card & Metro Pass",
    category: "ID Card",
    location: "Central Library 2nd Floor Reading Room",
    date: "2026-08-19",
    description: "Blue lanyard with college identity card (Name: Sneha Patel, Roll: CS23102) and Delhi Metro smart card.",
    contact: "sneha.p@campusfix.edu",
    status: "Open",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LF-02",
    type: "Found",
    name: "Titan Black Leather Men's Wallet",
    category: "Wallet",
    location: "Cafeteria Outdoor Table 14",
    date: "2026-08-18",
    description: "Contains some cash and library checkout slips. Handed over to Cafeteria Manager counter.",
    contact: "cafeteria.mgr@campusfix.edu",
    status: "Open",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LF-03",
    type: "Lost",
    name: "HP Scientific Calculator (fx-991EX)",
    category: "Electronics",
    location: "LH-02 Main Academic Block",
    date: "2026-08-18",
    description: "Left on row 3 desk after Math-II lecture. Has a small Batman sticker on the back casing.",
    contact: "varun.k@campusfix.edu",
    status: "Open",
    image: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LF-04",
    type: "Found",
    name: "Apple AirPods Pro (2nd Gen) in White Case",
    category: "Electronics",
    location: "Computer Lab 301",
    date: "2026-08-17",
    description: "Found on workstation #18 after Evening practicals. Deposited at Computer Center Helpdesk.",
    contact: "lab.admin@campusfix.edu",
    status: "Open",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LF-05",
    type: "Lost",
    name: "Data Structures & Algorithms Hardcover Textbook",
    category: "Books",
    location: "Sports Complex Pavilion Benches",
    date: "2026-08-16",
    description: "Cormen CLRS 3rd Edition book with handwritten annotations on Chapter 4.",
    contact: "tanmay.r@campusfix.edu",
    status: "Resolved",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LF-06",
    type: "Found",
    name: "Set of 3 Keys with Ferrari Red Keychain",
    category: "Keys",
    location: "Hostel Block 1 Badminton Court",
    date: "2026-08-15",
    description: "2 room keys and 1 bicycle padlock key on a red fabric ribbon.",
    contact: "hostel1.warden@campusfix.edu",
    status: "Open",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LF-07",
    type: "Lost",
    name: "Wildcraft Grey Water-Resistant Backpack",
    category: "Bag",
    location: "Seminar Hall 2 Foyer",
    date: "2026-08-14",
    description: "Contains engineering drawing instruments, notebook and a black umbrella.",
    contact: "divya.s@campusfix.edu",
    status: "Resolved",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LF-08",
    type: "Found",
    name: "Samsung Galaxy Buds Live (Bronze)",
    category: "Electronics",
    location: "Gymnasium Changing Room Lockers",
    date: "2026-08-13",
    description: "Left inside locker 22. Can be verified by connecting via Bluetooth with Gym Coach.",
    contact: "sports.office@campusfix.edu",
    status: "Open",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80"
  }
];

// Hall of Improvements (Resolved Success Stories)
export const successStoriesData = [
  {
    id: "story-1",
    title: "Central Library 2nd Floor High-Efficiency LED Lighting Overhaul",
    problem: "Insufficient and dim yellow lighting caused severe eye fatigue during evening study hours in the main reading hall.",
    actionTaken: "Replaced 60 outdated fluorescent tubes with flicker-free 4000K daylight LED panels and added individual table lamps.",
    result: "Illumination increased by 140%, reduced energy consumption by 45%, and created a comfortable study environment.",
    department: "Electrical Maintenance",
    resolutionDate: "August 12, 2026",
    studentsBenefited: "1,200+ Students Daily",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "story-2",
    title: "Automated RO Water Purifiers & Chillers in Hostel Blocks",
    problem: "Frequent water cooler breakdowns and low filtration pressure during extreme summer heatwaves.",
    actionTaken: "Installed dual commercial RO filtration units with real-time TDS digital monitoring and auto-chilling tanks.",
    result: "Continuous 24/7 chilled potable water supply with verified 99.8% purity standards.",
    department: "Sanitation & Plumbing",
    resolutionDate: "August 08, 2026",
    studentsBenefited: "850+ Hostel Residents",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "story-3",
    title: "High-Speed Wi-Fi AP Overhaul in Computer Science Block",
    problem: "Network congestion and packet loss during synchronized online coding assessments and lab practicals.",
    actionTaken: "Upgraded backbone cabling to 10Gbps optical fiber and installed 12 enterprise Wi-Fi 6 access points with load balancing.",
    result: "Zero dropped connections, 180 Mbps average student throughput, and latency dropped to under 15ms.",
    department: "IT Support & Wi-Fi",
    resolutionDate: "July 28, 2026",
    studentsBenefited: "2,000+ CS & IT Students",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "story-4",
    title: "All-Weather Covered Walkway from Academic Block to Cafeteria",
    problem: "Students faced extreme difficulties commuting between classes during heavy monsoon downpours.",
    actionTaken: "Constructed a 120-meter modern tensile polycarbonate canopy with anti-slip granite flooring.",
    result: "Safe, dry, and shaded transit for students and faculty throughout the academic year.",
    department: "Civil & Infrastructure",
    resolutionDate: "July 15, 2026",
    studentsBenefited: "4,500+ Campus Members",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "story-5",
    title: "Smart Solar Pathway Lighting for Campus North Perimeter",
    problem: "Poor nighttime illumination near North Gate parking area raised safety concerns for evening batches.",
    actionTaken: "Erected 18 smart solar-powered LED street poles equipped with motion sensors and automatic dusk-to-dawn switches.",
    result: "100% well-lit secure pathway with zero carbon grid load and enhanced night patrol visibility.",
    department: "Security & Electrical",
    resolutionDate: "July 02, 2026",
    studentsBenefited: "1,500+ Evening Scholars",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80"
  }
];

// Student Testimonials
export const testimonialsData = [
  {
    id: "test-1",
    name: "Aditya Vardhan",
    department: "Computer Science & Engineering",
    year: "3rd Year",
    rating: 5,
    quote: "Reporting a broken projector in our lecture hall took less than a minute on Campus Fix. It was assigned and fixed the very next morning. Super transparent!",
    avatar: "AV"
  },
  {
    id: "test-2",
    name: "Rhea Deshmukh",
    department: "Electronics & Communication",
    year: "2nd Year",
    rating: 5,
    quote: "The live tracking feature is game changing. I knew exactly when the electrician was dispatched to our lab. No more running around administration offices!",
    avatar: "RD"
  },
  {
    id: "test-3",
    name: "Nikhil Bansal",
    department: "Mechanical Engineering",
    year: "4th Year",
    rating: 5,
    quote: "I found my lost calculator through the Lost & Found section within 4 hours. Campus Fix is genuinely the most useful student tool in our college.",
    avatar: "NB"
  },
  {
    id: "test-4",
    name: "Simran Kaur",
    department: "Information Technology",
    year: "2nd Year",
    rating: 5,
    quote: "The upvoting mechanism is great. When 50 students upvoted our Wi-Fi dead zone issue in the hostel, the IT team prioritized it immediately.",
    avatar: "SK"
  },
  {
    id: "test-5",
    name: "Pranav Menon",
    department: "Civil Engineering",
    year: "3rd Year",
    rating: 4,
    quote: "Clean, responsive, and very easy to navigate. Having the department resolution scorecards holds everyone accountable.",
    avatar: "PM"
  }
];

// Community Polls
export const initialPolls = [
  {
    id: "poll-1",
    question: "Should the Central Library reading rooms remain open 24/7 during final exam weeks?",
    options: [
      { id: "opt-1", text: "Yes, definitely needed", votes: 412 },
      { id: "opt-2", text: "No, current hours are fine", votes: 45 },
      { id: "opt-3", text: "Only until 2:00 AM", votes: 88 }
    ],
    totalVotes: 545,
    userVoted: null
  },
  {
    id: "poll-2",
    question: "Which new facility should the college administration prioritize next semester?",
    options: [
      { id: "opt-1", text: "More EV Two-Wheeler Charging Stations", votes: 230 },
      { id: "opt-2", text: "Outdoor Student Co-working Pods", votes: 310 },
      { id: "opt-3", text: "Expanded Indoor Badminton Courts", votes: 145 }
    ],
    totalVotes: 685,
    userVoted: null
  }
];

// Community Suggestions
export const initialSuggestions = [
  {
    id: "sug-1",
    title: "Introduce QR Codes on all classroom desks for instant issue reporting",
    author: "Kunal Sharma (IT 3rd Yr)",
    date: "2026-08-17",
    category: "Feature Request",
    upvotes: 89,
    description: "If every desk and projector had a unique QR code sticker, students could scan and autofill the room number and desk ID instantly on Campus Fix!"
  },
  {
    id: "sug-2",
    title: "Install water level indicators on rooftop hostel tanks to prevent dry taps",
    author: "Priya Sundaram (EE 2nd Yr)",
    date: "2026-08-16",
    category: "Infrastructure",
    upvotes: 67,
    description: "Adding simple ultrasonic IoT level sensors will alert the plumbing team before the tank runs completely dry in the morning."
  },
  {
    id: "sug-3",
    title: "Add quiet study zones with soundproof acoustic partitions in Library 1st floor",
    author: "Zaid Khan (CS 4th Yr)",
    date: "2026-08-14",
    category: "Campus Life",
    upvotes: 112,
    description: "Group discussions often disturb individuals studying for competitive exams. Partitioning the east hall will solve this."
  }
];

// Notifications
export const initialNotifications = [
  {
    id: "notif-1",
    title: "Complaint Status Update",
    message: "Your complaint CF-2026-00125 (AC in Lab 302) is now In Progress by Electrical Maintenance.",
    time: "2 hours ago",
    isRead: false,
    link: "/track?id=CF-2026-00125",
    type: "status"
  },
  {
    id: "notif-2",
    title: "Community Upvote Milestone",
    message: "Your reported issue CF-2026-00127 has crossed 50+ student upvotes!",
    time: "5 hours ago",
    isRead: false,
    link: "/track?id=CF-2026-00127",
    type: "upvote"
  },
  {
    id: "notif-3",
    title: "Complaint Resolved",
    message: "Complaint CF-2026-00128 (Broken Bench in LH-04) has been marked Resolved.",
    time: "1 day ago",
    isRead: true,
    link: "/track?id=CF-2026-00128",
    type: "resolved"
  },
  {
    id: "notif-4",
    title: "New Campus Announcement",
    message: "Scheduled water supply maintenance in Hostel Blocks tomorrow 2 PM - 5 PM.",
    time: "1 day ago",
    isRead: true,
    link: "/announcements",
    type: "announcement"
  }
];

// Demo Users
export const demoUsers = {
  student: {
    name: "Rahul Sharma",
    rollNo: "CS22041",
    email: "student@campusfix.com",
    password: "student123",
    role: "student",
    department: "Computer Science & Engineering",
    semester: "4th Semester",
    year: "2nd Year",
    phone: "+91 98765 12345",
    avatar: "RS"
  },
  admin: {
    name: "Dr. Sandeep Kulkarni",
    staffId: "ADM-904",
    email: "admin@campusfix.com",
    password: "admin123",
    role: "admin",
    department: "Campus Maintenance & Grievance Cell",
    designation: "Chief Maintenance Officer",
    phone: "+91 98765 99999",
    avatar: "SK"
  }
};

// ==========================================
// LOCAL STORAGE HELPER FUNCTIONS
// ==========================================

export function getStoredComplaints() {
  const data = localStorage.getItem("campusfix_complaints");
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse complaints from localStorage", e);
    }
  }
  localStorage.setItem("campusfix_complaints", JSON.stringify(initialComplaints));
  return initialComplaints;
}

export function saveComplaints(complaints) {
  localStorage.setItem("campusfix_complaints", JSON.stringify(complaints));
}

export function getStoredLostFound() {
  const data = localStorage.getItem("campusfix_lostfound");
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse lost & found from localStorage", e);
    }
  }
  localStorage.setItem("campusfix_lostfound", JSON.stringify(initialLostFound));
  return initialLostFound;
}

export function saveLostFound(items) {
  localStorage.setItem("campusfix_lostfound", JSON.stringify(items));
}

export function getCurrentUser() {
  const user = localStorage.getItem("campusfix_user");
  if (user) {
    try {
      return JSON.parse(user);
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
    }
  }
  localStorage.setItem("campusfix_user", JSON.stringify(demoUsers.student));
  return demoUsers.student;
}

export function setCurrentUser(user) {
  localStorage.setItem("campusfix_user", JSON.stringify(user));
}

export function getStoredNotifications() {
  const data = localStorage.getItem("campusfix_notifications");
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse notifications", e);
    }
  }
  localStorage.setItem("campusfix_notifications", JSON.stringify(initialNotifications));
  return initialNotifications;
}

export function saveNotifications(notifs) {
  localStorage.setItem("campusfix_notifications", JSON.stringify(notifs));
}

export function getStoredPolls() {
  const data = localStorage.getItem("campusfix_polls");
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse polls", e);
    }
  }
  localStorage.setItem("campusfix_polls", JSON.stringify(initialPolls));
  return initialPolls;
}

export function savePolls(polls) {
  localStorage.setItem("campusfix_polls", JSON.stringify(polls));
}

export function getStoredSuggestions() {
  const data = localStorage.getItem("campusfix_suggestions");
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse suggestions", e);
    }
  }
  localStorage.setItem("campusfix_suggestions", JSON.stringify(initialSuggestions));
  return initialSuggestions;
}

export function saveSuggestions(sugs) {
  localStorage.setItem("campusfix_suggestions", JSON.stringify(sugs));
}
