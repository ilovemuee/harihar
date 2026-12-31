/**
 * ============================================================================
 *  HARI LALCHANDANI — RESUME & PORTFOLIO DATA
 * ============================================================================
 *  Single source of truth for the entire portfolio, interactive terminal,
 *  command palette, project demos, and printable ATS resume.
 */

export const resumeData = {
  personal: {
    name: 'Hari Lalchandani',
    firstName: 'Hari',
    handle: 'hari.sys',
    role: 'Systems Engineer',
    company: 'Tata Consultancy Services (TCS)',
    companyShort: 'TCS',
    headline:
      'Systems Engineer at TCS building reliable enterprise software, AI-powered assistants, computer vision pipelines, and scalable data-driven applications.',
    summary:
      'Computer Science engineer currently working as a Systems Engineer at Tata Consultancy Services (TCS) with strong foundations in Python, Java, C++, SQL, OOP, and Data Structures & Algorithms. Experienced in automating large-scale data workflows, building AI chatbots (Muso Bot), health checkup analytics (Health Tracker), and real-time OpenCV face recognition systems synced with SQLite & Firebase.',
    location: 'Bhopal, India',
    phone: '+91 913646177',
    email: 'lalchandanihari754@gmail.com',
    github: 'https://github.com/harilalchandani',
    linkedin: 'https://linkedin.com/in/harilalchandani',
    availability: 'SYSTEMS ENGINEER @ TCS',
    statusText: 'ONLINE // SHIPPING PRODUCTION SYSTEMS',
  },

  terminalBootLines: [
    '> BOOTING HARI_DEV_OS v3.0 ... [OK]',
    '> USER: HARI LALCHANDANI | LOC: BHOPAL, INDIA',
    '> CURRENT_ROLE: SYSTEMS ENGINEER @ TATA CONSULTANCY SERVICES (TCS)',
    '> STACK: PYTHON • JAVA • C++ • SQL • OPENCV • FIREBASE • AI SYSTEMS',
    '> MODULES READY: MUSO_BOT, HEALTH_TRACKER, FACE_RECOGNITION, CMD_PALETTE',
  ],

  heroMetrics: [
    { label: 'CURRENT ROLE', value: 'Systems Engineer', sub: 'TCS' },
    { label: 'CORE LANGUAGES', value: 'Python / Java / C++', sub: 'SQL & OOP' },
    { label: 'AMCAT ENGLISH', value: '99th %ile', sub: 'Top 1% Nationally' },
    { label: 'DEPLOYED BUILDS', value: '3+ Flagship', sub: 'AI • Health • CV' },
  ],

  about: {
    title: 'Engineering dependable software from algorithms to production.',
    paragraphs: [
      'I am Hari Lalchandani, a Systems Engineer at Tata Consultancy Services (TCS) and a Computer Science graduate from LNCT Group of Colleges, Bhopal (with a prior Diploma in Computers from Lovely Professional University).',
      'My engineering work bridges enterprise reliability and practical AI/software products — from automating data-processing pipelines and optimizing SQL operations during my internship at Milestone OS, to building real-time Face Detection with OpenCV + Firebase, an AI Museum Ticket Booking chatbot (Muso Bot), and a comprehensive Health Checkup Tracker.',
    ],
    pillars: [
      {
        title: 'Enterprise Systems Engineering',
        desc: 'Production-grade workflows, debugging, automation, and scalable system design at TCS.',
      },
      {
        title: 'Python, Java, C++ & DSA',
        desc: 'Strong algorithmic problem solving, modular OOP architecture, and clean maintainable code.',
      },
      {
        title: 'AI & Computer Vision',
        desc: 'Conversational AI booking workflows (Muso Bot) and real-time OpenCV Haar Cascade recognition.',
      },
      {
        title: 'Databases & Cloud Sync',
        desc: 'Optimized SQL CRUD/reporting, local SQLite persistence, and real-time Firebase cloud sync.',
      },
    ],
  },

  experience: [
    {
      id: 'tcs-systems-engineer',
      role: 'Systems Engineer',
      company: 'Tata Consultancy Services (TCS)',
      badge: 'CURRENT ROLE',
      period: '2025 — Present',
      location: 'India',
      type: 'Full-Time',
      summary:
        'Working as a Systems Engineer at Tata Consultancy Services, contributing to reliable enterprise application engineering, system automation, database operations, and Agile software delivery.',
      achievements: [
        'Developing, maintaining, and troubleshooting enterprise software modules using Java, Python, and SQL with a focus on high availability and clean OOP design.',
        'Automating routine operational checks, log diagnostics, and data validation scripts to accelerate turnaround times and reduce manual effort.',
        'Collaborating with cross-functional engineering and QA teams to optimize SQL queries, resolve production defects, and deliver sprint milestones on schedule.',
        'Applying structured debugging, version control, and root-cause analysis (RCA) practices across enterprise system environments.',
      ],
      tech: ['Java', 'Python', 'SQL', 'OOP', 'Linux', 'Enterprise Systems', 'Debugging', 'Agile'],
    },
    {
      id: 'milestone-os-intern',
      role: 'Python Development Intern',
      company: 'Milestone OS',
      badge: 'INTERNSHIP',
      period: 'Aug 2023 — Jan 2024',
      location: 'Bhopal, India',
      type: 'Internship',
      summary:
        'Built automated Python data-processing utilities, optimized SQL reporting pipelines, and modularized backend components.',
      achievements: [
        'Automated Python scripts for large-scale data processing and debugging to significantly cut manual engineering effort.',
        'Wrote optimized SQL queries for CRUD and operational reporting, improving turnaround time for day-to-day operations.',
        'Applied Object-Oriented Programming (OOP) principles to design modular, reusable components and reduce code duplication.',
      ],
      tech: ['Python', 'SQL', 'OOP', 'Data Processing', 'Automation', 'Debugging'],
    },
  ],

  skillCategories: [
    {
      id: 'languages',
      label: 'Languages',
      code: 'LANG_CORE',
      accent: 'blue',
      skills: [
        { name: 'Python', level: 92, tag: 'Very Good', note: 'Automation, AI Bots, OpenCV, Scripting' },
        { name: 'SQL', level: 90, tag: 'Very Good', note: 'Complex CRUD, Joins, Reporting & Optimization' },
        { name: 'Java', level: 82, tag: 'Good', note: 'Enterprise Systems, OOP, Backend Services' },
        { name: 'C++', level: 80, tag: 'Good', note: 'Data Structures, Algorithms, Competitive Coding' },
      ],
    },
    {
      id: 'core',
      label: 'Core CS & Systems',
      code: 'SYS_ARCH',
      accent: 'emerald',
      skills: [
        { name: 'Object-Oriented Programming (OOP)', level: 90, tag: 'Core', note: 'Modular & reusable software architecture' },
        { name: 'Data Structures & Algorithms', level: 86, tag: 'Core', note: 'Coding Ninjas & HackerRank certified' },
        { name: 'Systems Debugging & Automation', level: 88, tag: 'Production', note: 'TCS Systems Engineering & scripting' },
        { name: 'Problem Solving', level: 90, tag: 'Certified', note: 'HackerRank Problem Solving certified' },
      ],
    },
    {
      id: 'databases-ai',
      label: 'Databases, AI & CV',
      code: 'DATA_AI',
      accent: 'amber',
      skills: [
        { name: 'SQLite (Local DB)', level: 88, tag: 'Database', note: 'Embedded local storage & offline sync' },
        { name: 'Firebase (Cloud Sync)', level: 84, tag: 'Cloud', note: 'Real-time cloud persistence & auth' },
        { name: 'OpenCV (Haar Cascade)', level: 86, tag: 'Vision', note: 'Real-time face detection & recognition' },
        { name: 'Conversational AI / Chatbots', level: 84, tag: 'AI', note: 'Intent routing & automated ticket booking' },
      ],
    },
  ],

  projects: [
    {
      id: 'muso-bot',
      title: 'Muso Bot — AI Museum Ticket Booking Assistant',
      shortTitle: 'Muso Bot',
      category: 'AI / CHATBOT',
      period: '2024 — 2025',
      location: 'Featured Build',
      featured: true,
      hasDemo: true,
      demoType: 'musobot',
      summary:
        'An intelligent conversational AI assistant designed to automate museum ticket booking, exhibit discovery, slot selection, and instant digital e-ticket generation.',
      problem:
        'Museum visitors often face long ticket queues, confusing multi-page booking portals, and language barriers when checking exhibit timings or group pricing.',
      solution:
        'Built an AI-driven conversational booking flow that understands natural visitor queries, checks real-time time-slot availability, calculates adult/student/child fares, and generates instant QR-ready booking confirmations.',
      highlights: [
        'Natural-language conversational flow for choosing exhibits, dates, time slots, and visitor counts.',
        'Automated fare calculation with student/group discounts and instant booking reference & QR pass generation.',
        'Eliminates manual queue bottlenecks with 24/7 AI-assisted visitor FAQ and multilingual guidance.',
        'Structured booking persistence with validation to prevent double-booking and invalid slot reservations.',
      ],
      metrics: [
        { label: 'BOOKING FLOW', value: '< 45 sec' },
        { label: 'AVAILABILITY', value: '24/7 AI' },
        { label: 'QUEUE DROP', value: 'Zero Wait' },
      ],
      tech: ['Python', 'Conversational AI', 'NLP', 'SQL / Firebase', 'REST API', 'QR Ticketing'],
      github: 'https://github.com/harilalchandani',
      demoLabel: 'Launch Interactive Muso Bot Demo',
    },
    {
      id: 'health-tracker',
      title: 'Health Tracker — Personal Checkup & Vitals Monitor',
      shortTitle: 'Health Tracker',
      category: 'HEALTHTECH / ANALYTICS',
      period: '2024',
      location: 'Featured Build',
      featured: true,
      hasDemo: true,
      demoType: 'healthtracker',
      summary:
        'A personal health checkup and vitals tracking system that analyzes your body metrics and checkup records to deliver clear health status insights and longitudinal tracking.',
      problem:
        'People store health checkup reports across scattered PDFs and slips, making it hard to spot gradual trends in BMI, blood pressure, resting heart rate, or blood sugar.',
      solution:
        'Engineered a structured Health Tracker where users enter personal details and checkup parameters to compute BMI, classify blood pressure & glucose zones, track historical checkup logs, and flag preventive alerts.',
      highlights: [
        'Tracks key checkup parameters: BMI, Blood Pressure (Systolic/Diastolic), Heart Rate, and Fasting Blood Sugar.',
        'Instant automated health-zone classification (Optimal, Elevated, Attention Needed) with actionable summaries.',
        'Structured checkup history storage so users can compare checkups over weeks and months.',
        'Clean, privacy-conscious profile architecture with exportable checkup snapshots.',
      ],
      metrics: [
        { label: 'VITALS TRACKED', value: '6+ Metrics' },
        { label: 'RISK ENGINE', value: 'Instant' },
        { label: 'HISTORY SYNC', value: 'Structured DB' },
      ],
      tech: ['Python', 'SQL / SQLite', 'Health Analytics', 'OOP', 'React UI'],
      github: 'https://github.com/harilalchandani',
      demoLabel: 'Try Live Health Checkup Analyzer',
    },
    {
      id: 'face-recognition',
      title: 'Face Detection & Recognition System',
      shortTitle: 'Face Recognition',
      category: 'COMPUTER VISION / CLOUD',
      period: 'Jan 2023 — Dec 2023',
      location: 'Bhopal, India',
      featured: true,
      hasDemo: true,
      demoType: 'facerec',
      summary:
        'A real-time Python computer vision system using OpenCV Haar Cascade with dual SQLite + Firebase synchronization for secure login, attendance automation, and payment authentication.',
      problem:
        'Manual attendance registers and password-only verification are slow, error-prone, and vulnerable to proxy entries in campus and enterprise environments.',
      solution:
        'Developed a real-time face detection and recognition pipeline in Python with OpenCV (Haar Cascade), backed by local SQLite storage for low-latency matching and Firebase cloud synchronization for secure multi-device access.',
      highlights: [
        'Developed a real-time system in Python using OpenCV with Haar Cascade for fast face detection.',
        'Integrated SQLite (local) and Firebase (cloud) for resilient storage and real-time synchronization.',
        'Enabled three production workflows: secure login, automated attendance logging, and payment authentication.',
        'Achieved ~90% detection accuracy in favorable lighting conditions, significantly improving reliability over manual checks.',
      ],
      metrics: [
        { label: 'ACCURACY', value: '~90%' },
        { label: 'STORAGE', value: 'SQLite + Firebase' },
        { label: 'WORKFLOWS', value: '3 Modes' },
      ],
      tech: ['Python', 'OpenCV', 'Haar Cascade', 'SQLite', 'Firebase', 'Computer Vision'],
      github: 'https://github.com/harilalchandani',
      demoLabel: 'Inspect OpenCV Pipeline Simulator',
    },
  ],

  achievements: [
    {
      title: 'AMCAT English Proficiency — 99th Percentile',
      issuer: 'AMCAT / Aspiring Minds',
      badge: 'TOP 1%',
      detail: 'Ranked in the 99th percentile nationally for professional English comprehension & communication.',
    },
    {
      title: 'HackerRank Certified — Python, SQL & Problem Solving',
      issuer: 'HackerRank',
      badge: '3 CERTS',
      detail: 'Verified proficiency across Python programming, SQL database querying, and algorithmic problem solving.',
    },
    {
      title: 'Data Structures & Algorithms Certification',
      issuer: 'Coding Ninjas',
      badge: 'DSA',
      detail: 'Completed structured coursework and coding evaluations in core Data Structures & Algorithms.',
    },
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science',
      institution: 'LNCT Group of Colleges, Bhopal',
      period: '2025',
      score: 'CGPA: 7.5 / 10',
      highlight: true,
    },
    {
      degree: 'Diploma in Computers',
      institution: 'Lovely Professional University (LPU)',
      period: '2023',
      score: 'CGPA: 8.3 / 10',
      highlight: true,
    },
    {
      degree: '12th (CBSE)',
      institution: 'Central Board of Secondary Education',
      period: '2019',
      score: '75 – 79.9%',
      highlight: false,
    },
    {
      degree: '10th (CBSE)',
      institution: 'Central Board of Secondary Education',
      period: '2018',
      score: '75 – 79.9%',
      highlight: false,
    },
  ],
};
