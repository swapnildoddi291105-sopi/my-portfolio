export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  previewType: "codepilot" | "gatepass" | "jobpilot" | "chatterbox";
  telemetryTag: string;
}

export interface SecondaryProject {
  name: string;
  stack: string;
  note: string;
  repoUrl: string;
}

export interface TimelineBeat {
  index: string;
  period: string;
  role: string;
  org: string;
  location: string;
  type: "education" | "experience" | "research";
  description: string;
  metricBadge: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface SkillGroup {
  category: string;
  index: string;
  summary: string;
  items: string[];
}

export const PROFILE = {
  name: "Swapnil Omprakash Doddi",
  shortName: "Swapnil Doddi",
  monogram: "SD",
  location: "Pune, Maharashtra, India",
  preferredLocations: "Pune · Bangalore · Hyderabad · Mumbai · Remote",
  email: "swapnildoddi@gmail.com",
  graduation: "June 2027",
  degree: "B.E. in Computer Engineering",
  college: "D.Y. Patil Technical Campus, Pune",
  cgpa: "9.10",
  cgpaNote: "Previous Semester CGPA",
  diploma: "Diploma in Information Technology · K. K. Wagh Polytechnic, Nashik (85%)",
  targetRoles: "Software Developer & Full-Stack Developer",
  links: {
    github: "https://github.com/swapnildoddi291105-sopi",
    linkedin: "https://www.linkedin.com/in/swapnil-doddi-651948343/",
    leetcode: "https://leetcode.com/u/QRz5QXKLv6/",
    ijarsctPaper: "https://ijarsct.co.in/Paper18855.pdf",
  },
  leetcode: {
    solved: 114,
    easy: 56,
    medium: 54,
    hard: 4,
    language: "Java",
    badge: "50 Days Badge 2026",
    maxStreak: "38-day max streak",
  },
} as const;

export const TIMELINE_BEATS: TimelineBeat[] = [
  {
    index: "01",
    period: "Aug 2021 – May 2024",
    role: "Diploma in Information Technology",
    org: "K. K. Wagh Polytechnic",
    location: "Nashik, India",
    type: "education",
    description:
      "Built core programming, OOP, and database fundamentals while leading academic Android builds and collaborating in team engineering sprints.",
    metricBadge: "85% Aggregate",
  },
  {
    index: "02",
    period: "Jun – Aug 2023",
    role: "Android App Development Intern",
    org: "Innovation Hub Pvt Limited",
    location: "Nashik, India",
    type: "experience",
    description:
      "Developed Java Android applications with Material Design components, integrated REST APIs, and diagnosed lifecycle bottlenecks in the app stack.",
    metricBadge: "Java · Android",
  },
  {
    index: "03",
    period: "June 2024",
    role: 'Co-Author — "EduGram" An Android Application',
    org: "IJARSCT (Vol. 4, Issue 2, pp. 488–491)",
    location: "DOI: 10.48175/IJARSCT-18855",
    type: "research",
    description:
      "Published peer-reviewed paper designing a collaborative social-learning Android platform with note sharing, user profiles, real-time chat, and content moderation workflows.",
    metricBadge: "Impact Factor 7.53",
    linkUrl: "https://ijarsct.co.in/Paper18855.pdf",
    linkLabel: "Read Published PDF",
  },
  {
    index: "04",
    period: "Sep 2024 – Jun 2027",
    role: "B.E. in Computer Engineering",
    org: "D.Y. Patil Technical Campus",
    location: "Pune, India",
    type: "education",
    description:
      "Owning software end-to-end across Java/Spring Boot, Python/FastAPI, React/Next.js, Flutter, and PostgreSQL schema design with Row-Level Security.",
    metricBadge: "9.10 Prev. Sem CGPA",
  },
  {
    index: "05",
    period: "Jul – Sep 2026",
    role: "AI/ML Intern",
    org: "3SkillTraining",
    location: "Remote",
    type: "experience",
    description:
      "Completed a project-based AI/ML internship applying model-building workflows, data preprocessing, and engineering problem-solving under real-world constraints.",
    metricBadge: "AI/ML Workflows",
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "codepilot",
    index: "01",
    name: "CodePilot",
    subtitle: "Autonomous AI Coding Agent & Docker Sandbox",
    summary:
      "Full-stack coding agent that executes LLM-driven engineering tasks inside isolated Docker containers while streaming live execution over Server-Sent Events.",
    highlights: [
      "FastAPI lifespan orchestrator managing SQLite run state & container cleanup",
      "Hardened Docker runner (network_disabled, read_only, cap_drop=ALL) + path-traversal guards",
      "Bearer auth (timing-safe comparison), per-IP rate limiting & pytest API/tool test suite",
    ],
    stack: ["Python", "FastAPI", "Docker SDK", "Google GenAI", "SQLite", "React 19", "Pytest"],
    repoUrl: "https://github.com/swapnildoddi291105-sopi/coding-agent-CodePilot",
    previewType: "codepilot",
    telemetryTag: "SSE STREAM · SANDBOXED",
  },
  {
    id: "gatepass",
    index: "02",
    name: "Society GatePass",
    subtitle: "QR Visitor & Parking Management Platform",
    summary:
      "Cross-platform Flutter & Supabase/PostgreSQL application streamlining residential visitor approvals, QR verification, and automated parking waitlists.",
    highlights: [
      "8-table PostgreSQL schema with custom enums, PL/pgSQL entry triggers & 6-month archival",
      "Row-Level Security (RLS) policies powered by SECURITY DEFINER role helpers",
      "QR pass generation/scanning, RBAC (Admin/Guard/Resident), and pg_cron auto-expiry",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "GoRouter", "Supabase", "PostgreSQL", "FCM"],
    repoUrl: "https://github.com/swapnildoddi291105-sopi/society-gatepass",
    previewType: "gatepass",
    telemetryTag: "8 TABLES · RLS + TRIGGERS",
  },
  {
    id: "jobpilot",
    index: "03",
    name: "jobPilot",
    subtitle: "AI Job Search, ATS Scoring & Workflow Engine",
    summary:
      "End-to-end job search workspace combining React & TanStack Query with an Express API, Supabase RLS persistence, Gemini ATS parsing, and n8n automation.",
    highlights: [
      "10-table Supabase PostgreSQL schema covering resumes, ATS scores, jobs & applications",
      "Express 4 REST layer secured with Helmet, CORS, rate-limiting & Multer upload handling",
      "PDF/DOCX resume extraction + Gemini ATS evaluation paired with n8n workflow orchestration",
    ],
    stack: ["React 19", "Vite", "Tailwind CSS", "TanStack Query", "Express", "Supabase", "n8n"],
    repoUrl: "https://github.com/swapnildoddi291105-sopi/jobPilot",
    previewType: "jobpilot",
    telemetryTag: "24 COMMITS · 10-TABLE RLS",
  },
  {
    id: "chatterbox",
    index: "04",
    name: "ChatterBox",
    subtitle: "Real-Time Spring Boot & WebSocket Messaging",
    summary:
      "Multi-user real-time chat server engineered with Java 21, Spring Boot STOMP WebSockets, SockJS fallback, and persistent MySQL history via Spring Data JPA.",
    highlights: [
      "Bidirectional STOMP broker (/ws endpoint, /app prefix, /topic/messages broadcast)",
      "Persistent message storage and REST history retrieval backed by MySQL & Spring Data JPA",
      "Clean MVC separation across WebSocket config, controllers, service layer & repositories",
    ],
    stack: ["Java 21", "Spring Boot", "WebSocket / STOMP", "Spring Data JPA", "MySQL", "Maven"],
    repoUrl: "https://github.com/swapnildoddi291105-sopi/chatterBox",
    previewType: "chatterbox",
    telemetryTag: "JAVA 21 · STOMP / WS",
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    name: "Roamly",
    stack: "React · Leaflet · FastAPI · Gemini",
    note: "Contract-driven city exploration app with SPEC.md, API.md & TTL-cached Overpass/Nominatim/weather APIs.",
    repoUrl: "https://github.com/swapnildoddi291105-sopi/Roamly-app",
  },
  {
    name: "JavaFX Chat Application",
    stack: "Java 21 · JavaFX · TCP Sockets · MySQL",
    note: "Multi-threaded ServerSocket real-time desktop chat with FXML UI and JDBC PreparedStatement auth.",
    repoUrl: "https://github.com/swapnildoddi291105-sopi/javafx-chat-app",
  },
  {
    name: "Face Folder Lock",
    stack: "Python · DeepFace · OpenCV · CustomTkinter",
    note: "Biometric directory locker pairing 128-d FaceNet facial recognition with Windows icacls permissions.",
    repoUrl: "https://github.com/swapnildoddi291105-sopi/face-folder-lock",
  },
  {
    name: "Binance Trading Bot",
    stack: "Python · Binance API · Pydantic · Loguru",
    note: "CLI Futures Testnet order bot with Pydantic validation, portfolio balance logging & trade confirmation.",
    repoUrl: "https://github.com/swapnildoddi291105-sopi/binance-trading-bot",
  },
  {
    name: "Crypto Sentiment Pipeline",
    stack: "Python · Pandas · Seaborn · Matplotlib",
    note: "Correlated 211k+ trader logs across 479 days against Fear & Greed Index data.",
    repoUrl: "https://github.com/swapnildoddi291105-sopi/crypto-sentiment-project",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    category: "Languages",
    summary: "Core languages used across systems, DSA, and full-stack builds",
    items: ["Java", "Python", "JavaScript", "TypeScript", "Dart", "SQL", "C / C++"],
  },
  {
    index: "02",
    category: "Backend & APIs",
    summary: "RESTful services, real-time brokers, concurrency, and security guards",
    items: [
      "FastAPI",
      "Node.js / Express",
      "Spring Boot",
      "WebSocket / STOMP",
      "Server-Sent Events",
      "REST APIs",
      "TCP Socket Programming",
    ],
  },
  {
    index: "03",
    category: "Frontend & Mobile",
    summary: "Responsive web interfaces and cross-platform native/mobile apps",
    items: ["React 19", "Next.js", "Tailwind CSS", "TanStack Query", "Flutter", "Android (Java)", "JavaFX"],
  },
  {
    index: "04",
    category: "Databases",
    summary: "Schema design, triggers, Row-Level Security, and relational modeling",
    items: ["PostgreSQL", "Supabase (PL/pgSQL & RLS)", "MySQL", "Firebase", "SQLite"],
  },
  {
    index: "05",
    category: "AI & Tooling",
    summary: "Container isolation, applied LLM workflows, testing, and developer tools",
    items: ["Docker SDK", "Google Gemini API", "Pytest", "DeepFace / OpenCV", "Pandas", "Maven", "Git & GitHub", "Linux"],
  },
];

export const CREDENTIALS = {
  certifications: [
    {
      title: "Oracle Cloud Infrastructure (OCI) 2025 AI Foundations Associate",
      issuer: "Oracle Cloud Infrastructure",
    },
    {
      title: "Claude 101",
      issuer: "Anthropic Academy",
    },
  ],
  achievements: [
    {
      title: "2nd Place — Coding Challenge",
      detail: "Respawn Arena Club (2026)",
    },
    {
      title: "2nd Place — Hacksphere",
      detail: "TECHNOFIESTA 2K25",
    },
    {
      title: "Participant — Techathon 3.0 & Startathon Magnate 2025",
      detail: "Competitive Engineering Hackathons",
    },
  ],
} as const;
